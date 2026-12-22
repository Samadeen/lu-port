import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function SecondPostReadingSection({
  kicker,
  title,
  paragraphs,
}: {
  kicker: string;
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{kicker}</p>
        <h2 className={caseTitleClassName}>{title}</h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>
    </CaseSection>
  );
}
