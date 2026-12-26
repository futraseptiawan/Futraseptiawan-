import { EXPERTISE_AREAS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
      aria-labelledby="expertise-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Section Header */}
        <Reveal className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
              02 · Areas of Expertise
            </p>
            <h2
              id="expertise-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]"
            >
              Disciplines
            </h2>
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#555555] lg:col-span-5 lg:col-start-8">
            Core work centers on graphic design and social media management,
            supported by practical content production.
          </p>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-[#111111]" />

        {/* Structured Editorial Rows with Oversized Lettering — zero skill bars or fabricated percentages */}
        <div className="divide-y divide-[#e8e8e8] border-b border-[#e8e8e8]">
          {EXPERTISE_AREAS.map((area, areaIdx) => (
            <Reveal
              as="article"
              key={area.letter}
              index={areaIdx}
              className="grid grid-cols-1 gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-10"
            >
              {/* Oversized Editorial Letter + Number */}
              <div className="flex items-baseline justify-between lg:col-span-2 lg:flex-col lg:justify-start">
                <span className="font-display text-[clamp(3.75rem,6vw,5.5rem)] leading-[0.82] font-bold tracking-[-0.05em] text-[#111111]">
                  {area.letter}
                </span>
                <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular lg:mt-4">
                  {area.index} / 03
                </span>
              </div>

              {/* Category Title & Scope Summary */}
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                  {area.emphasis}
                </p>
                <h3 className="mt-2 font-display text-[26px] leading-[1.1] font-bold tracking-[-0.025em] text-[#111111] md:text-[30px]">
                  {area.title}
                </h3>
                <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.65] text-[#555555]">
                  {area.summary}
                </p>
              </div>

              {/* Capabilities List */}
              <div className="lg:col-span-6 lg:border-l lg:border-[#e8e8e8] lg:pl-10">
                <ul className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
                  {area.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 border-b border-[#e8e8e8] py-3.5 text-[14px] text-[#111111]"
                    >
                      <span className="font-mono text-[11px] text-[#555555] swiss-tabular">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
