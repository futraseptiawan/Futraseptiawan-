import { DESIGN_PROCESS, SOFTWARE_TOOLS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ToolsAndProcessSection() {
  const primaryTool = SOFTWARE_TOOLS.find((tool) => tool.tier === 'primary');
  const supportingTools = SOFTWARE_TOOLS.filter(
    (tool) => tool.tier === 'supporting'
  );

  return (
    <>
      {/* 05 · Tools & Software */}
      <section
        id="tools"
        className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
        aria-labelledby="tools-heading"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <Reveal className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
                05 · Tools & Software
              </p>
              <h2
                id="tools-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]"
              >
                Software Stack
              </h2>
            </div>
            <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#555555] lg:col-span-5 lg:col-start-8">
              Organized honestly around daily production tools. CorelDRAW leads
              all primary graphic design output.
            </p>
          </Reveal>
          <Reveal variant="line" className="h-px w-full bg-[#111111]" />

          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Primary Design Software: CorelDRAW receives strongest visual emphasis */}
            {primaryTool && (
              <Reveal
                index={0}
                className="flex flex-col justify-between border-b border-[#e8e8e8] bg-[#111111] p-8 text-white md:p-12 lg:col-span-7 lg:border-b-0 lg:border-r lg:border-[#e8e8e8]"
              >
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#e8e8e8]">
                  {primaryTool.scope}
                </p>

                <div className="my-12 lg:my-16">
                  <h3 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-white">
                    {primaryTool.name}
                  </h3>
                </div>

                <p className="max-w-[50ch] text-[15px] leading-[1.65] text-[#e8e8e8]">
                  {primaryTool.description}
                </p>
              </Reveal>
            )}

            {/* Supporting Software */}
            <div className="flex flex-col justify-between divide-y divide-[#e8e8e8] border-b border-[#e8e8e8] lg:col-span-5 lg:border-b-0">
              {supportingTools.map((tool, index) => (
                <Reveal
                  key={tool.name}
                  index={index + 1}
                  className="flex flex-col justify-between gap-4 py-8 lg:px-10"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[24px] leading-[1.1] font-bold tracking-[-0.025em] text-[#111111]">
                      {tool.name}
                    </h3>
                    <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555] swiss-tabular">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]">
                    {tool.scope}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#555555]">
                    {tool.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Design Process */}
      <section
        id="process"
        className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
        aria-labelledby="process-heading"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <Reveal className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
                06 · Design Process
              </p>
              <h2
                id="process-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]"
              >
                Workflow
              </h2>
            </div>
            <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#555555] lg:col-span-5 lg:col-start-8">
              A straightforward four-stage process built for practical clarity
              and dependable execution.
            </p>
          </Reveal>

          <Reveal variant="line" className="h-px w-full bg-[#111111]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {DESIGN_PROCESS.map((step, index) => (
              <Reveal
                key={step.index}
                index={index}
                stepMs={75}
                className={`flex flex-col justify-between border-b border-[#e8e8e8] py-10 sm:pr-8 lg:border-b-0 ${
                  index > 0 ? 'lg:border-l lg:border-[#e8e8e8] lg:pl-8' : ''
                }`}
              >
                <span className="font-display text-[clamp(2.75rem,4vw,4rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#111111] swiss-tabular">
                  {step.index}
                </span>
                <div className="mt-10">
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#555555]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
