import gsap from "gsap";
import { INTRO_EVENT } from "@/src/constants";
import type { IntroElements, WorkFilterId } from "@/src/types";

declare global {
  interface Window {
    __nwaIntroDone?: boolean;
  }
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function finishIntro() {
  window.__nwaIntroDone = true;
  document.documentElement.dataset.intro = "done";
  document.documentElement.style.overflow = "";
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function onIntroComplete(callback: () => void) {
  if (window.__nwaIntroDone) {
    callback();
    return () => undefined;
  }

  window.addEventListener(INTRO_EVENT, callback);
  return () => window.removeEventListener(INTRO_EVENT, callback);
}

export function playIntroAnimation(
  { overlay, logoWrap, underline, headerLogo }: IntroElements,
  onComplete: () => void,
) {
  return gsap.context(() => {
    gsap.set(logoWrap, {
      clipPath: "inset(0 100% 0 0)",
      scale: 3.15,
      transformOrigin: "center center",
      autoAlpha: 1,
    });
    gsap.set(underline, { scaleX: 0, transformOrigin: "left center" });

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete,
    });

    timeline
      .to(logoWrap, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.95,
        ease: "power3.inOut",
      })
      .to(underline, { scaleX: 1, duration: 0.45, ease: "power2.out" }, "-=0.2")
      .to(logoWrap, {
        y: -10,
        duration: 0.28,
        yoyo: true,
        repeat: 1,
        ease: "power1.inOut",
      })
      .to(logoWrap, { scale: 3.35, duration: 0.28, ease: "power2.out" }, "-=0.2")
      .to(logoWrap, { scale: 3.15, duration: 0.28, ease: "power2.inOut" });

    if (headerLogo) {
      timeline.to(logoWrap, {
        duration: 0.85,
        ease: "power3.inOut",
        x: () => {
          const from = logoWrap.getBoundingClientRect();
          const to = headerLogo.getBoundingClientRect();
          return to.left + to.width / 2 - (from.left + from.width / 2);
        },
        y: () => {
          const from = logoWrap.getBoundingClientRect();
          const to = headerLogo.getBoundingClientRect();
          return to.top + to.height / 2 - (from.top + from.height / 2);
        },
        scale: () => {
          const from = logoWrap.getBoundingClientRect();
          const to = headerLogo.getBoundingClientRect();
          return (to.width / from.width) * 3.15;
        },
      });
    }

    timeline
      .to(underline, { autoAlpha: 0, duration: 0.25 }, "-=0.7")
      .to(overlay, { autoAlpha: 0, duration: 0.45, ease: "power2.out" }, "-=0.35");
  }, overlay);
}

export function playHeroReveal(root: HTMLElement) {
  if (prefersReducedMotion()) {
    gsap.set(root.querySelectorAll("[data-hero-animate]"), {
      autoAlpha: 1,
      y: 0,
    });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { ease: "power3.out", duration: 0.7 },
    });

    timeline
      .fromTo(
        "[data-hero-portrait]",
        { autoAlpha: 0, y: 28, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1 },
      )
      .fromTo(
        "[data-hero-kicker]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
        "-=0.35",
      )
      .fromTo(
        "[data-hero-headline]",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0 },
        "-=0.2",
      )
      .fromTo(
        "[data-hero-underline]",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power2.inOut" },
        "-=0.25",
      )
      .fromTo(
        "[data-hero-copy]",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.5 },
        "-=0.3",
      )
      .fromTo(
        "[data-hero-actions]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
        "-=0.25",
      )
      .fromTo(
        "[data-hero-sticker]",
        { autoAlpha: 0, scale: 0.86, rotate: -12 },
        { autoAlpha: 1, scale: 1, rotate: 0, stagger: 0.12, duration: 0.55 },
        "-=0.4",
      )
      .fromTo(
        "[data-hero-note]",
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        "-=0.35",
      );
  }, root);
}

export function prepareSelectedWorkHeaderReveal(root: HTMLElement) {
  if (prefersReducedMotion()) {
    return;
  }

  gsap.set(root.querySelectorAll("[data-work-header-animate]"), {
    autoAlpha: 0,
  });
}

export function playSelectedWorkHeaderReveal(root: HTMLElement) {
  const nodes = root.querySelectorAll("[data-work-header-animate]");

  if (prefersReducedMotion()) {
    gsap.set(nodes, { autoAlpha: 1 });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    timeline
      .fromTo(
        "[data-work-header-title]",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.65 },
      )
      .fromTo(
        "[data-work-header-script]",
        { autoAlpha: 0, y: 16, rotate: -5 },
        { autoAlpha: 1, y: 0, rotate: 0, duration: 0.55 },
        "-=0.35",
      )
      .fromTo(
        "[data-work-header-figure]",
        { autoAlpha: 0, y: 42, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.78,
          ease: "back.out(1.35)",
        },
        "-=0.4",
      )
      .fromTo(
        "[data-work-header-arrow]",
        { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" },
        {
          autoAlpha: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 0.5,
          ease: "power2.inOut",
        },
        "-=0.35",
      )
      .fromTo(
        "[data-work-header-note]",
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        "-=0.22",
      );
  }, root);
}

export function prepareWorksReveal(root: HTMLElement) {
  if (prefersReducedMotion()) {
    return;
  }

  gsap.set(root.querySelectorAll("[data-works-reveal]"), { autoAlpha: 0 });
  gsap.set(root.querySelector("[data-works-title]"), { yPercent: 110 });
  gsap.set(root.querySelectorAll("[data-works-filters] button"), {
    autoAlpha: 0,
  });
  gsap.set(root.querySelectorAll("[data-works-card]"), { autoAlpha: 0 });
}

export function playWorksIntroReveal(root: HTMLElement) {
  const nodes = root.querySelectorAll(
    "[data-works-reveal], [data-works-filters] button",
  );

  if (prefersReducedMotion()) {
    gsap.set(nodes, { autoAlpha: 1 });
    gsap.set(root.querySelector("[data-works-title]"), { yPercent: 0 });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    timeline
      .fromTo(
        "[data-works-kicker]",
        { autoAlpha: 0, y: 12, letterSpacing: "0.22em" },
        { autoAlpha: 1, y: 0, letterSpacing: "0.96px", duration: 0.42 },
      )
      .fromTo(
        "[data-works-title]",
        { autoAlpha: 1, yPercent: 110 },
        { yPercent: 0, duration: 0.62, ease: "power3.out" },
        "-=0.22",
      )
      .fromTo(
        "[data-works-lede]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.42 },
        "-=0.32",
      )
      .fromTo(
        "[data-works-filters] button",
        { autoAlpha: 0, y: 14, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.38,
          stagger: 0.05,
          clearProps: "transform",
        },
        "-=0.18",
      );
  }, root);
}

export function worksCards(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("[data-works-card]")];
}

export function worksCardsForFilter(root: HTMLElement, filter: WorkFilterId) {
  return worksCards(root).filter(
    (card) => filter === "all" || card.dataset.workCategory === filter,
  );
}

export function playWorksCardsReveal(cards: HTMLElement[]) {
  if (cards.length === 0) {
    return undefined;
  }

  const thumbs = cards.flatMap((card) => [
    ...card.querySelectorAll<HTMLElement>("[data-works-thumb]"),
  ]);
  const copy = cards.flatMap((card) => [
    ...card.querySelectorAll<HTMLElement>("[data-works-copy]"),
  ]);

  if (prefersReducedMotion()) {
    gsap.set(cards, {
      autoAlpha: 1,
      y: 0,
      display: "flex",
      clearProps: "transform",
    });
    gsap.set(thumbs, { clipPath: "none", scale: 1, clearProps: "transform" });
    gsap.set(copy, { autoAlpha: 1, y: 0, clearProps: "transform" });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        gsap.set(cards, { clearProps: "transform" });
        gsap.set(thumbs, { clearProps: "transform" });
        gsap.set(copy, { clearProps: "transform" });
      },
    });

    timeline
      .fromTo(
        cards,
        { autoAlpha: 0, y: 32, display: "flex" },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          overwrite: "auto",
        },
      )
      .fromTo(
        thumbs,
        { clipPath: "inset(0 0 100% 0)", scale: 1.05 },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 0.62,
          stagger: 0.06,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        copy,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.02,
        },
        0.14,
      );
  });
}

export function applyWorksFilter(
  root: HTMLElement,
  filter: WorkFilterId,
  reveal: boolean,
) {
  const cards = worksCards(root);
  const matching = worksCardsForFilter(root, filter);

  cards.forEach((card) => {
    gsap.killTweensOf(card);

    if (!matching.includes(card)) {
      gsap.set(card, {
        autoAlpha: 0,
        display: "none",
        clearProps: "transform",
      });
    }
  });

  if (!reveal) {
    gsap.set(matching, {
      autoAlpha: prefersReducedMotion() ? 1 : 0,
      display: "flex",
    });
    return undefined;
  }

  return playWorksCardsReveal(matching);
}
