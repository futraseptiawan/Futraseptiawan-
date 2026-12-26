import { ABOUT_PARAGRAPHS, PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Index Column */}
          <Reveal index={0} className="lg:col-span-4">
            <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
              01 · About Me
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[#111111] text-balance"
            >
              Clarity before decoration.
            </h2>
            <p className="mt-6 text-[13px] leading-relaxed text-[#555555]">
              {PORTFOLIO_IDENTITY.fullName}
              <br />
              Graphic Designer & Social Media Specialist
            </p>
          </Reveal>

          {/* Right Editorial Reading Column */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal index={1} className="max-w-[65ch] space-y-6">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'text-[19px] leading-[1.6] font-normal text-[#111111] md:text-[21px]'
                      : 'text-[16px] leading-[1.7] font-normal text-[#555555]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal
              index={2}
              className="mt-12 grid grid-cols-1 gap-6 border-t border-[#e8e8e8] pt-8 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                  Primary Focus
                </p>
                <p className="mt-2 font-sans text-[14px] font-medium text-[#111111]">
                  Graphic Design & Social Media Specialist
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                  Production Support
                </p>
                <p className="mt-2 text-[14px] font-medium text-[#111111]">
                  Photo, Video & Basic Editing
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                  Approach
                </p>
                <p className="mt-2 text-[14px] font-medium text-[#111111]">
                  Purposeful visual communication
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
