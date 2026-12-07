import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const TOKEN_FILE = path.join(process.cwd(), ".data", "spotify-refresh.json");
const PKCE_FILE = path.join(process.cwd(), ".data", "spotify-pkce.json");
const PKCE_TTL_MS = 30 * 60 * 1000;

type PkceChallenge = {
  verifier: string;
  redirectUri: string;
  createdAt: number;
};

declare global {
  // eslint-disable-next-line no-var
  var __nwaSpotifyPkce: Map<string, PkceChallenge> | undefined;
}

export const SPOTIFY_SCOPES = [
  "user-read-currently-playing",
  "user-read-playback-state",
  "user-read-recently-played",
].join(" ");

type TokenResponse = {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
};

type SpotifyTrack = {
  id: string;
  name: string;
  duration_ms: number;
  artists: Array<{ name: string }>;
  external_urls?: { spotify?: string };
};

export type NowPlayingTrack = {
  id: string;
  title: string;
  artist: string;
  url: string;
  durationMs: number;
};

let cachedAccess: { token: string; expiresAt: number } | undefined;

function clientId() {
  return process.env.SPOTIFY_CLIENT_ID ?? "";
}

export function spotifyRedirectUri() {
  return (
    process.env.SPOTIFY_REDIRECT_URI ??
    "http://127.0.0.1:3002/api/spotify/callback"
  );
}

export function spotifyConfigured() {
  return Boolean(clientId());
}

function pkceMemory() {
  if (!globalThis.__nwaSpotifyPkce) {
    globalThis.__nwaSpotifyPkce = new Map();
  }
  return globalThis.__nwaSpotifyPkce;
}

async function readPkceFile() {
  try {
    const raw = await readFile(PKCE_FILE, "utf8");
    return JSON.parse(raw) as Record<string, PkceChallenge>;
  } catch {
    return {};
  }
}

async function writePkceFile(store: Record<string, PkceChallenge>) {
  await mkdir(path.dirname(PKCE_FILE), { recursive: true });
  await writeFile(PKCE_FILE, JSON.stringify(store, null, 2), "utf8");
}

export async function savePkceChallenge(
  state: string,
  verifier: string,
  redirectUri: string,
) {
  const entry: PkceChallenge = {
    verifier,
    redirectUri,
    createdAt: Date.now(),
  };

  pkceMemory().clear();
  pkceMemory().set(state, entry);
  await writePkceFile({ [state]: entry });
}

export async function takePkceChallenge(state: string) {
  const memory = pkceMemory();
  const fromMemory = memory.get(state);
  if (fromMemory) {
    memory.delete(state);
    if (Date.now() - fromMemory.createdAt <= PKCE_TTL_MS) {
      await writePkceFile({});
      return {
        verifier: fromMemory.verifier,
        redirectUri: fromMemory.redirectUri,
      };
    }
  }

  const store = await readPkceFile();
  const fromFile = store[state];
  if (!fromFile) {
    return null;
  }

  delete store[state];
  await writePkceFile(store);

  if (Date.now() - fromFile.createdAt > PKCE_TTL_MS) {
    return null;
  }

  return {
    verifier: fromFile.verifier,
    redirectUri: fromFile.redirectUri,
  };
}

async function readRefreshToken() {
  if (process.env.SPOTIFY_REFRESH_TOKEN) {
    return process.env.SPOTIFY_REFRESH_TOKEN;
  }

  try {
    const raw = await readFile(TOKEN_FILE, "utf8");
    const parsed = JSON.parse(raw) as { refreshToken?: string };
    return parsed.refreshToken ?? "";
  } catch {
    return "";
  }
}

export async function saveRefreshToken(refreshToken: string) {
  await mkdir(path.dirname(TOKEN_FILE), { recursive: true });
  await writeFile(
    TOKEN_FILE,
    JSON.stringify({ refreshToken }, null, 2),
    "utf8",
  );
}

async function requestToken(body: URLSearchParams) {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Spotify token request failed: ${detail || response.status}`);
  }

  return (await response.json()) as TokenResponse;
}

export async function exchangeSpotifyCode(
  code: string,
  verifier: string,
  redirectUri: string,
) {
  const token = await requestToken(
    new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: clientId(),
      code_verifier: verifier,
    }),
  );

  if (!token.refresh_token) {
    throw new Error("Spotify did not return a refresh token");
  }

  await saveRefreshToken(token.refresh_token);
  cachedAccess = {
    token: token.access_token,
    expiresAt: Date.now() + token.expires_in * 1000,
  };
}

async function getAccessToken() {
  if (cachedAccess && cachedAccess.expiresAt > Date.now() + 30_000) {
    return cachedAccess.token;
  }

  const refreshToken = await readRefreshToken();
  if (!refreshToken || !clientId()) {
    return "";
  }

  const token = await requestToken(
    new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: clientId(),
    }),
  );

  if (token.refresh_token) {
    await saveRefreshToken(token.refresh_token);
  }

  cachedAccess = {
    token: token.access_token,
    expiresAt: Date.now() + token.expires_in * 1000,
  };

  return token.access_token;
}

async function spotifyGet<T>(pathname: string) {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    return { status: 401, data: null as T | null };
  }

  const response = await fetch(`https://api.spotify.com/v1${pathname}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (response.status === 204) {
    return { status: 204, data: null as T | null };
  }

  if (!response.ok) {
    return { status: response.status, data: null as T | null };
  }

  return { status: response.status, data: (await response.json()) as T };
}

function toTrack(track: SpotifyTrack): NowPlayingTrack {
  return {
    id: track.id,
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    url: track.external_urls?.spotify ?? `https://open.spotify.com/track/${track.id}`,
    durationMs: track.duration_ms,
  };
}

export async function getSpotifyNowPlaying() {
  const connected = Boolean(await readRefreshToken());
  if (!connected) {
    return {
      connected: false,
      isPlaying: false,
      progressMs: 0,
      track: null as NowPlayingTrack | null,
    };
  }

  const [current, recent] = await Promise.all([
    spotifyGet<{
      is_playing: boolean;
      progress_ms: number | null;
      item: SpotifyTrack | null;
    }>("/me/player/currently-playing"),
    spotifyGet<{ items: Array<{ track: SpotifyTrack }> }>(
      "/me/player/recently-played?limit=1",
    ),
  ]);

  const live = current.data?.item ? toTrack(current.data.item) : null;
  const last = recent.data?.items[0]?.track
    ? toTrack(recent.data.items[0].track)
    : null;

  return {
    connected: true,
    isPlaying: Boolean(current.data?.is_playing && live),
    progressMs: current.data?.progress_ms ?? 0,
    track: live ?? last,
  };
}
