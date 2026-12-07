"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  applyWorksFilter,
  onIntroComplete,
  playWorksCardsReveal,
  playWorksIntroReveal,
  prefersReducedMotion,
  prepareWorksReveal,
  worksCards,
  worksCardsForFilter,
} from "@/src/animations";
import { WORK_FILTERS } from "@/src/constants";
import type { WorkFilterId } from "@/src/types";

type WorksCounts = Record<WorkFilterId, number>;

const WorksFilterContext = createContext<{
  active: WorkFilterId;
  counts: WorksCounts;
  setActive: (filter: WorkFilterId) => void;
} | null>(null);

const INITIAL_COUNTS = Object.fromEntries(
  WORK_FILTERS.map((filter) => [filter.id, filter.count]),
) as WorksCounts;

function countWorks(root: HTMLElement): WorksCounts {
  const cards = worksCards(root);

  return {
    all: cards.length,
    product: cards.filter((card) => card.dataset.workCategory === "product")
      .length,
    web: cards.filter((card) => card.dataset.workCategory === "web").length,
    email: cards.filter((card) => card.dataset.workCategory === "email").length,
  };
}

export function useWorksFilter() {
  const value = useContext(WorksFilterContext);

  if (!value) {
    throw new Error("useWorksFilter must be used within WorksMotion");
  }

  return value;
}

export default function WorksMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<WorkFilterId>("all");
  const introDoneRef = useRef(false);
  const playedCardsRef = useRef(new Set<HTMLElement>());
  const [active, setActive] = useState<WorkFilterId>("all");
  const [counts, setCounts] = useState<WorksCounts>(INITIAL_COUNTS);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    setCounts(countWorks(root));

    const contexts: Array<ReturnType<typeof playWorksIntroReveal>> = [];
    const playedCards = playedCardsRef.current;
    const waitingCards = new Set<HTMLElement>();
    let introPlayed = false;

    playedCards.clear();
    introDoneRef.current = false;

    const revealCards = (cards: HTMLElement[]) => {
      const fresh = cards.filter(
        (card) =>
          !playedCards.has(card) &&
          worksCardsForFilter(root, filterRef.current).includes(card),
      );

      fresh.forEach((card) => {
        playedCards.add(card);
        waitingCards.delete(card);
      });

      if (fresh.length > 0) {
        contexts.push(playWorksCardsReveal(fresh));
      }
    };

    if (prefersReducedMotion()) {
      introDoneRef.current = true;
      playWorksIntroReveal(root);
      worksCardsForFilter(root, filterRef.current).forEach((card) => {
        playedCards.add(card);
      });
      playWorksCardsReveal(worksCardsForFilter(root, filterRef.current));
      return;
    }

    prepareWorksReveal(root);

    const tryIntro = () => {
      if (!introDoneRef.current || introPlayed) {
        return;
      }

      introPlayed = true;
      contexts.push(playWorksIntroReveal(root));

      if (filterRef.current === "all") {
        revealCards([...waitingCards]);
        return;
      }

      const matching = worksCardsForFilter(root, filterRef.current);
      matching.forEach((card) => playedCards.add(card));
      contexts.push(playWorksCardsReveal(matching));
    };

    const unsubscribe = onIntroComplete(() => {
      introDoneRef.current = true;
      tryIntro();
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

          if (!introDoneRef.current) {
            waitingCards.add(card);
            return;
          }

          incoming.push(card);
        });

        if (incoming.length > 0) {
          revealCards(incoming);
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
    );

    worksCards(root).forEach((card) => {
      observer.observe(card);
    });

    return () => {
      unsubscribe();
      observer.disconnect();
      contexts.forEach((ctx) => ctx?.revert());
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || (active === "all" && playedCardsRef.current.size === 0)) {
      return;
    }

    filterRef.current = active;
    const matching = worksCardsForFilter(root, active);
    matching.forEach((card) => playedCardsRef.current.add(card));
    applyWorksFilter(root, active, introDoneRef.current);
  }, [active]);

  return (
    <WorksFilterContext.Provider
      value={{
        active,
        counts,
        setActive: (filter) => {
          filterRef.current = filter;
          setActive(filter);
        },
      }}
    >
      <div ref={rootRef} data-works-shell data-packed={active === "all" ? "false" : "true"}>
        {children}
      </div>
    </WorksFilterContext.Provider>
  );
}
