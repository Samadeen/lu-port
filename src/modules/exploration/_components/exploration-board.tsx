import BoardingCard from "./boarding-card";
import CardStage from "./card-stage";
import ChoiceCard from "./choice-card";
import CountedCard from "./counted-card";
import ExpiresCard from "./expires-card";
import LockCard from "./lock-card";
import OwedCard from "./owed-card";
import ParcelCard from "./parcel-card";
import PeachCard from "./peach-card";
import PopcornCard from "./popcorn-card";
import SeatsCard from "./seats-card";
import StampCard from "./stamp-card";
import StickersCard from "./stickers-card";
import WomenCard from "./women-card";

const columns = [
  [
    { height: 488, order: "order-1", Card: PeachCard },
    { height: 408, order: "order-6", Card: OwedCard },
    { height: 448, order: "order-7", Card: LockCard },
    { height: 378, order: "order-11", Card: StampCard },
  ],
  [
    { height: 448, order: "order-2", Card: ExpiresCard },
    { height: 568, order: "order-5", Card: SeatsCard },
    { height: 348, order: "order-9", Card: PopcornCard },
    { height: 378, order: "order-12", Card: BoardingCard },
  ],
  [
    { height: 428, order: "order-3", Card: StickersCard },
    { height: 468, order: "order-4", Card: ChoiceCard },
    { height: 428, order: "order-8", Card: CountedCard },
    { height: 378, order: "order-10", Card: ParcelCard },
    { height: 336, order: "order-[13]", Card: WomenCard },
  ],
] as const;

export default function ExplorationBoard() {
  return (
    <section className="bg-[#f6f2ec] px-5 pb-6 pt-6 lg:px-20 lg:pb-[75px] lg:pt-[75px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-start lg:gap-5">
        {columns.map((column, index) => (
          <div
            key={index}
            className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-5"
          >
            {column.map(({ height, order, Card }) => (
              <div
                key={order}
                data-exploration-card
                data-exploration-order={order.replace(/\D/g, "")}
                className={`${order} lg:order-none motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:data-[revealed=true]:hover:-translate-y-2`}
              >
                <CardStage height={height}>
                  <Card />
                </CardStage>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
