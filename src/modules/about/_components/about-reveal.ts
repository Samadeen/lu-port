"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { onIntroComplete, prefersReducedMotion } from "@/src/animations";

type RevealContext = ReturnType<typeof gsap.context> | undefined;

export function useAboutReveal<T extends HTMLElement>(
  prepare: (root: HTMLElement) => void,
  play: (root: HTMLElement) => RevealContext,
  waitForView = false,
) {
  const rootRef = useRef<T>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let ctx: RevealContext;
    let played = false;
    let introDone = false;
    let inView = !waitForView;

    const tryPlay = () => {
      if (played || !introDone || !inView) {
        return;
      }

      played = true;
      ctx = play(root);
    };

    if (prefersReducedMotion()) {
      introDone = true;
      inView = true;
      tryPlay();
      return;
    }

    prepare(root);

    const unsubscribe = onIntroComplete(() => {
      introDone = true;
      tryPlay();
    });

    let observer: IntersectionObserver | undefined;
    if (waitForView) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) {
            return;
          }

          inView = true;
          tryPlay();
          observer?.disconnect();
        },
        { threshold: 0.2 },
      );
      observer.observe(root);
    }

    return () => {
      unsubscribe();
      observer?.disconnect();
      ctx?.revert();
    };
  }, [play, prepare, waitForView]);

  return rootRef;
}

export function prepareAboutHero(root: HTMLElement) {
  gsap.set(root.querySelectorAll("[data-about-hero]"), { autoAlpha: 0 });
  gsap.set(root.querySelector("[data-about-hero='title']"), { y: 28 });
  gsap.set(root.querySelector("[data-about-hero='polaroid']"), { y: 36 });
}

export function playAboutHero(root: HTMLElement) {
  const nodes = root.querySelectorAll("[data-about-hero]");

  if (prefersReducedMotion()) {
    gsap.set(nodes, { autoAlpha: 1, y: 0, clearProps: "transform" });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline
      .fromTo(
        "[data-about-hero='kicker']",
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.38 },
      )
      .fromTo(
        "[data-about-hero='title']",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.62 },
        "-=0.16",
      )
      .fromTo(
        "[data-about-hero='lede']",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.08 },
        "-=0.28",
      )
      .fromTo(
        "[data-about-hero='polaroid']",
        { autoAlpha: 0, y: 36 },
        { autoAlpha: 1, y: 0, duration: 0.7, clearProps: "transform" },
        "-=0.42",
      )
      .fromTo(
        "[data-about-hero='sticker']",
        { autoAlpha: 0, scale: 0.72 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.42,
          stagger: 0.08,
          clearProps: "transform",
        },
        "-=0.28",
      )
      .fromTo(
        "[data-about-hero='chip']",
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.05,
          clearProps: "transform",
        },
        "-=0.2",
      );
  }, root);
}

export function prepareAboutExperience(root: HTMLElement) {
  gsap.set(root.querySelectorAll("[data-about-experience]"), { autoAlpha: 0 });
  gsap.set(root.querySelector("[data-about-experience='figure']"), {
    clipPath: "inset(0 0 100% 0)",
  });
  gsap.set(root.querySelectorAll("[data-about-experience='divider']"), {
    scaleX: 0,
    transformOrigin: "left center",
  });
}

export function playAboutExperience(root: HTMLElement) {
  if (prefersReducedMotion()) {
    gsap.set(root.querySelectorAll("[data-about-experience]"), {
      autoAlpha: 1,
      clearProps: "transform,clipPath",
    });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline
      .fromTo(
        "[data-about-experience='kicker']",
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.36 },
      )
      .fromTo(
        "[data-about-experience='title']",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.55 },
        "-=0.14",
      )
      .fromTo(
        "[data-about-experience='summary']",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        "-=0.24",
      )
      .fromTo(
        "[data-about-experience='figure']",
        { autoAlpha: 1, clipPath: "inset(0 0 100% 0)", y: 18 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: 0.62,
          ease: "power3.inOut",
        },
        "-=0.18",
      )
      .fromTo(
        "[data-about-experience='entry']",
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.08 },
        "-=0.4",
      )
      .fromTo(
        "[data-about-experience='divider']",
        { autoAlpha: 1, scaleX: 0 },
        { scaleX: 1, duration: 0.4, stagger: 0.08, clearProps: "transform" },
        "<",
      );
  }, root);
}

export function prepareAboutTools(root: HTMLElement) {
  gsap.set(root.querySelectorAll("[data-about-tools]"), { autoAlpha: 0 });
}

export function playAboutTools(root: HTMLElement) {
  if (prefersReducedMotion()) {
    gsap.set(root.querySelectorAll("[data-about-tools]"), {
      autoAlpha: 1,
      clearProps: "transform",
    });
    return undefined;
  }

  return gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline
      .fromTo(
        "[data-about-tools='kicker']",
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.36 },
      )
      .fromTo(
        "[data-about-tools='title']",
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.58 },
        "-=0.14",
      )
      .fromTo(
        "[data-about-tools='row']",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          clearProps: "transform",
        },
        "-=0.22",
      );
  }, root);
}
