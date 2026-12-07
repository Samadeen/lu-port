import type { Metadata } from "next";
import {
  Anton,
  Archivo,
  Archivo_Narrow,
  Arimo,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  Courier_Prime,
  DM_Mono,
  Figtree,
  Fraunces,
  Geist_Mono,
  Gelasio,
  Hanken_Grotesk,
  Instrument_Sans,
  Instrument_Serif,
  Inter,
  Manrope,
  Momo_Trust_Display,
  Newsreader,
  Onest,
  Plus_Jakarta_Sans,
  Passions_Conflict,
  Schibsted_Grotesk,
  Ubuntu,
  Unbounded,
} from "next/font/google";
import Footer from "@/src/components/footer";
import Header from "@/src/components/header";
import IntroLoader from "@/src/components/intro-loader";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-schibsted",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-figtree",
  preload: false,
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  preload: false,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  preload: false,
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-ubuntu",
  preload: false,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK"],
  variable: "--font-fraunces",
  preload: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  preload: false,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  preload: false,
});

const momo = Momo_Trust_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-momo",
  preload: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  preload: false,
});

const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-gelasio",
});

const passions = Passions_Conflict({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-passions",
});

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
  preload: false,
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-bricolage",
  preload: false,
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
  preload: false,
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  preload: false,
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  preload: false,
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  preload: false,
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  preload: false,
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-archivo",
  preload: false,
});

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo-narrow",
  preload: false,
});

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-arimo",
  preload: false,
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-unbounded",
  preload: false,
});

export const metadata: Metadata = {
  title: "nwa",
  description: "nwa portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-intro="pending"
      className={`${manrope.variable} ${schibsted.variable} ${gelasio.variable} ${figtree.variable} ${anton.variable} ${cormorant.variable} ${ubuntu.variable} ${fraunces.variable} ${geistMono.variable} ${inter.variable} ${plusJakarta.variable} ${momo.variable} ${newsreader.variable} ${passions.variable} ${onest.variable} ${bricolage.variable} ${hanken.variable} ${dmMono.variable} ${courier.variable} ${instrument.variable} ${instrumentSans.variable} ${archivo.variable} ${archivoNarrow.variable} ${arimo.variable} ${unbounded.variable} h-full antialiased`}
    >
      <body
        className={`${manrope.className} flex min-h-full flex-col bg-[#f6f2ec]`}
      >
        <noscript>
          <style>{`[data-intro-loader]{display:none!important}[data-hero-animate]{opacity:1!important}`}</style>
        </noscript>
        <IntroLoader />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
