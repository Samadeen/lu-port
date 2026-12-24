import Image from 'next/image';
import { ROUTES, workDetailPath } from '@/src/constants';
import CardTapes from './card-tapes';
import PreviewStage from './preview-stage';
import {
  CountersignPreview,
  GrazaPreview,
  ReDuePreview,
} from './selected-work-previews';
import WorkCard from './work-card';

export default function ProjectGrid() {
  return (
    <div className="relative mt-10 flex flex-col gap-10 lg:mt-[-47px] lg:gap-[96px]">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-[56px]">
        <WorkCard
          href={workDetailPath('second-post')}
          rotate="lg:rotate-[1.5deg]"
          height="lg:h-[572.362px]"
          radius="rounded-[28.966px]"
          pad="p-5"
          tag="Ecommerce"
          meta="Self-initiated concept · Live prototype"
          title="Second Post"
          description="A returns portal where a wrong size becomes a swap, not a lost sale."
          action="Read the case study →"
          preview={
            <PreviewStage width={560} height={350}>
              <div className="relative h-[350px] w-[560px] overflow-hidden rounded-[17.5px] bg-[#fbe3d3]">
                <Image
                  src="/images/selected-work/row1/7b9af.png"
                  alt="Second Post returns portal preview"
                  width={1120}
                  height={700}
                  className="h-full w-full object-cover"
                />
              </div>
            </PreviewStage>
          }
        />
        <WorkCard
          href={workDetailPath('redue')}
          rotate="lg:-rotate-[1.5deg]"
          height="lg:h-[574.5px]"
          radius="rounded-[28px]"
          pad="p-5"
          tag="Freelance finance"
          meta="Self-initiated concept · Survey-informed"
          title="Re:Due"
          description="Invoice follow-ups for freelancers, shaped by a survey of 23."
          action="Read the case study →"
          preview={
            <PreviewStage width={560} height={350}>
              <ReDuePreview />
            </PreviewStage>
          }
        />
      </div>

      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-[56px]">
        <WorkCard
          href={workDetailPath('countersign')}
          rotate="lg:-rotate-[1.5deg]"
          height="lg:min-h-[560px]"
          radius="rounded-[26.25px]"
          pad="px-[16.667px] pt-[16.667px] pb-[16.667px]"
          tag="AI workflows"
          meta="Self-initiated concept · Prototype"
          title="Countersign"
          description="AI agents handle routine support. A person signs off anything that costs money or trust."
          action="Read the case study →"
          preview={
            <PreviewStage width={566.667} height={354.167}>
              <div className="relative h-[354.167px] w-[566.667px] overflow-hidden rounded-[17.708px] bg-[#e9e1f7]">
                <CountersignPreview />
              </div>
            </PreviewStage>
          }
        />
        <WorkCard
          href={workDetailPath('graza')}
          rotate="lg:rotate-[5.47deg]"
          height="lg:h-[574.5px]"
          radius="rounded-[28px]"
          pad="p-5"
          tag="Email"
          meta="Self-initiated concept · Test-sent"
          title="Graza"
          description="Six emails, each built on one thing the reader does, from a staff badge to a scratch ticket."
          action="See the emails →"
          preview={
            <PreviewStage width={560} height={350}>
              <div className="relative h-[350px] w-[560px] overflow-hidden rounded-[17.5px] bg-[#e4edbe]">
                <GrazaPreview />
              </div>
            </PreviewStage>
          }
        />
      </div>

      <CardTapes />
    </div>
  );
}
