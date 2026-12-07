"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { onIntroComplete, prefersReducedMotion } from "@/src/animations";

function explorationCards(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("[data-exploration-card]")].sort(
    (left, right) =>
      Number(left.dataset.explorationOrder) - Number(right.dataset.explorationOrder),
  );
}

function showExploration(root: HTMLElement) {
  gsap.set(root.querySelectorAll("[data-exploration-reveal]"), {
    autoAlpha: 1,
    y: 0,
    yPercent: 0,
    clearProps: "transform",
  });
  explorationCards(root).forEach((card) => {
    card.dataset.revealed = "true";
  });
  gsap.set(explorationCards(root), {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    clipPath: "none",
    clearProps: "transform,clipPath",
  });
}

export default function ExplorationMotion({
  children,
}: {
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const cards = explorationCards(root);
    const contexts: Array<ReturnType<typeof gsap.context>> = [];
    const played = new Set<HTMLElement>();
    const waiting = new Set<HTMLElement>();
    let introDone = false;
    let introPlayed = false;
    let cardTimer = 0;

    const revealCards = (incoming: HTMLElement[]) => {
      const fresh = incoming
        .filter((card) => !played.has(card))
        .sort(
          (left, right) =>
            Number(left.dataset.explorationOrder) -
            Number(right.dataset.explorationOrder),
        );

      fresh.forEach((card) => {
        played.add(card);
        waiting.delete(card);
      });

      if (fresh.length === 0) {
        return;
      }

      contexts.push(
        gsap.context(() => {
          gsap.fromTo(
            fresh,
            {
              autoAlpha: 0,
              y: 46,
              scale: 0.96,
              clipPath: "inset(10% 0% 0% 0%)",
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.78,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,clipPath",
              onComplete: () => {
                fresh.forEach((card) => {
                  card.dataset.revealed = "true";
                });
              },
            },
          );
        }),
      );
    };

    if (prefersReducedMotion()) {
      showExploration(root);
      return;
    }

    gsap.set(root.querySelector("[data-exploration-title]"), {
      autoAlpha: 1,
      yPercent: 110,
    });
    gsap.set(root.querySelector("[data-exploration-lede]"), {
      autoAlpha: 0,
      y: 16,
    });
    gsap.set(cards, {
      autoAlpha: 0,
      y: 46,
      scale: 0.96,
      clipPath: "inset(10% 0% 0% 0%)",
    });

    const playIntro = () => {
      if (introPlayed) {
        return;
      }

      introPlayed = true;
      contexts.push(
        gsap.context(() => {
          const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

          timeline
            .fromTo(
              "[data-exploration-title]",
              { autoAlpha: 1, yPercent: 110 },
              { yPercent: 0, duration: 0.7 },
            )
            .fromTo(
              "[data-exploration-lede]",
              { autoAlpha: 0, y: 16 },
              { autoAlpha: 1, y: 0, duration: 0.46 },
              "-=0.34",
            );
        }, root),
      );

      cardTimer = window.setTimeout(() => {
        revealCards([...waiting]);
      }, 280);
    };

    const tryPlay = () => {
      if (!introDone) {
        return;
      }

      playIntro();
    };

    const unsubscribe = onIntroComplete(() => {
      introDone = true;
      tryPlay();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const incoming: HTMLElement[] = [];

        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const card = entry.target as HTMLElement;
          observer.unobserve(card);

          if (!introPlayed) {
            waiting.add(card);
            return;
          }

          incoming.push(card);
        });

        if (incoming.length > 0) {
          revealCards(incoming);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    cards.forEach((card) => observer.observe(card));

    return () => {
      unsubscribe();
      observer.disconnect();
      window.clearTimeout(cardTimer);
      contexts.forEach((context) => context.revert());
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
