import Button from "@/src/components/button";
import { CAL_CHAT_URL, RESUME_PDF_URL } from "@/src/constants";
import {
  RESUME_CERTIFICATES,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_HERO,
  RESUME_SELECTED_WORK,
  RESUME_SKILLS,
  RESUME_TOOLS,
  RESUME_UPDATED,
  type ResumeCredential,
  type ResumeRole,
  type ResumeWork,
} from "./constants";

const kickerClassName =
  "font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]";

const titleClassName =
  "font-[family-name:var(--font-schibsted)] text-[22px] font-bold leading-[1.2] tracking-[-0.22px] text-[#1a1714] sm:text-[24px] sm:tracking-[-0.24px]";

const dateClassName = "mt-1.5 text-[15px] font-normal leading-[1.5] text-[#e5484d]";

const bodyClassName = "text-[17px] font-normal leading-[1.55] text-[#5f5a55]";

function Rule() {
  return <div className="h-px w-full bg-[#d9d4cc]" />;
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className={`${kickerClassName} w-full shrink-0 lg:w-[300px]`}>
      {children}
    </p>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className={`mt-3 flex flex-col gap-2 ${bodyClassName}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className="shrink-0">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function RoleBlock({ role }: { role: ResumeRole }) {
  return (
    <article>
      <h3 className={titleClassName}>{role.title}</h3>
      <p className={dateClassName}>{role.dates}</p>
      <BulletList items={role.bullets} />
    </article>
  );
}

function WorkBlock({ work }: { work: ResumeWork }) {
  return (
    <article>
      <h3 className={titleClassName}>{work.title}</h3>
      <p className={dateClassName}>
        {work.metaHref ? (
          <>
            {work.meta.replace(/ · [^·]+$/, "")} ·{" "}
            <a
              href={work.metaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-solid [text-underline-position:from-font] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c]"
            >
              {work.metaHref.replace(/^https?:\/\//, "")}
            </a>
          </>
        ) : (
          work.meta
        )}
      </p>
      <BulletList items={work.bullets} />
    </article>
  );
}

function CredentialBlock({ item }: { item: ResumeCredential }) {
  return (
    <article>
      <h3 className={titleClassName}>{item.title}</h3>
      <p className={dateClassName}>{item.dates}</p>
    </article>
  );
}

const Resume = () => {
  const [firstRole, ...otherRoles] = RESUME_EXPERIENCE;
  const [firstWork, ...otherWorks] = RESUME_SELECTED_WORK;
  const [firstCertificate, ...otherCertificates] = RESUME_CERTIFICATES;

  return (
    <>
      <section className="bg-[#f6f2ec] px-6 pt-12 lg:px-20 lg:pt-[87px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className={kickerClassName}>{RESUME_HERO.kicker}</p>
          <h1 className="mt-4 max-w-[960px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
            {RESUME_HERO.title}
          </h1>
          <p className="mt-6 max-w-[700px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:mt-6 lg:text-[20px]">
            {RESUME_HERO.lede}
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                href={RESUME_PDF_URL}
                download
                className="px-[22px] py-[13px]"
              >
                Download résumé (PDF)
              </Button>
              <Button
                href={CAL_CHAT_URL}
                style="secondary"
                className="border-[#1a1714] px-[22px] py-[13px]"
                target="_self"
              >
                Book a chat
              </Button>
            </div>
            <p className="text-[15px] font-normal leading-[1.5] text-[#5f5a55] sm:pl-2">
              {RESUME_UPDATED}
            </p>
          </div>
          <div className="mt-16 lg:mt-[117px]">
            <Rule />
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pt-10 lg:px-20 lg:pt-[39px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
            <SectionLabel>Experience</SectionLabel>
            <div className="flex w-full max-w-[940px] flex-col gap-11">
              {firstRole ? <RoleBlock role={firstRole} /> : null}
              {otherRoles.map((role) => (
                <RoleBlock key={role.title} role={role} />
              ))}
            </div>
          </div>
          <div className="mt-16 lg:mt-[68px]">
            <Rule />
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pt-10 lg:px-20 lg:pt-[39px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
            <SectionLabel>Selected work</SectionLabel>
            <div className="flex w-full max-w-[940px] flex-col gap-11">
              {firstWork ? <WorkBlock work={firstWork} /> : null}
              {otherWorks.map((work) => (
                <WorkBlock key={work.title} work={work} />
              ))}
            </div>
          </div>
          <div className="mt-16 lg:mt-[68px]">
            <Rule />
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pt-10 lg:px-20 lg:pt-[39px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
            <SectionLabel>Education</SectionLabel>
            <div className="w-full max-w-[940px]">
              <CredentialBlock item={RESUME_EDUCATION} />
            </div>
          </div>
          <div className="mt-9 lg:mt-9">
            <Rule />
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pt-10 lg:px-20 lg:pt-[39px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
            <SectionLabel>Certificates</SectionLabel>
            <div className="flex w-full max-w-[940px] flex-col gap-12">
              {firstCertificate ? (
                <CredentialBlock item={firstCertificate} />
              ) : null}
              {otherCertificates.map((item) => (
                <CredentialBlock key={item.title} item={item} />
              ))}
            </div>
          </div>
          <div className="mt-9 lg:mt-9">
            <Rule />
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pb-8 pt-10 lg:px-20 lg:pb-0 lg:pt-[39px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
            <SectionLabel>Skills and tools</SectionLabel>
            <div className="flex w-full max-w-[940px] flex-col gap-5">
              <div>
                <p className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
                  Skills
                </p>
                <p className={`mt-1.5 ${bodyClassName}`}>{RESUME_SKILLS}</p>
              </div>
              <div>
                <p className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
                  Tools
                </p>
                <p className={`mt-1.5 ${bodyClassName}`}>{RESUME_TOOLS}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resume;
