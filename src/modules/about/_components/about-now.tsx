import { ABOUT_NOW_CARDS } from "../constants";

const AboutNow = () => {
  return (
    <section className="bg-[#f6f2ec] px-6 pt-8 lg:px-20 lg:pt-[23px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]">
          Right now
        </p>
        <div className="mt-5 flex flex-col gap-6 lg:flex-row">
          {ABOUT_NOW_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[157px] w-full flex-col rounded-[20px] px-6 py-8 lg:w-[628px] lg:px-8"
              style={{ backgroundColor: card.background }}
            >
              <h2 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
                {card.title}
              </h2>
              <p className="mt-3 max-w-[564px] text-[17px] font-normal leading-[1.55] text-[#3a3632]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-16 max-w-[980px] font-[family-name:var(--font-schibsted)] text-[22px] font-bold leading-[1.3] tracking-[-0.22px] text-[#1a1714] lg:mt-[113px] lg:text-[28px] lg:tracking-[-0.28px]">
          Planning, design, email, project work: it all comes back to what the
          person on the other side actually needs.
        </p>
      </div>
    </section>
  );
};

export default AboutNow;
