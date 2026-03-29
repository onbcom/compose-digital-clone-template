import { CheckIcon, XCircleIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const idealClients = [
  "Established HVAC, plumbing, or electrical companies with meaningful revenue",
  "Office staff and/or multiple technicians in the field",
  "A defined service area you want to dominate",
  "Unit economics that support recurring monthly ad spend",
  "Interest in more booked jobs from paid ads, not just brand awareness",
  "Willingness to review performance data and collaborate on strategy",
] as const;

const notFor = [
  "Solo operators or side-hustle businesses still finding product-market fit",
  "Startups with no revenue or tiny budgets under $1,500/mo in ad spend",
  "Companies looking for a full-service agency (SEO, social, branding, web)",
  "Generic SMBs outside HVAC, plumbing, and electrical",
  "Businesses that want to set-and-forget with no performance dialogue",
  "Anyone expecting guaranteed results — we're honest about what ads can do",
] as const;

export default function WhoItsForSection() {
  return (
    <section id="fit" className="w-full flex justify-center items-center px-10 py-[100px] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[60px]">
        {/* Header */}
        <AnimateOnScroll>
          <div className="flex flex-col gap-4 max-w-[700px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
              Who It&apos;s For
            </p>
            <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
              We&apos;re Selective About Who We Work With
            </h2>
            <p className="text-base leading-[1.5] text-[#595959]">
              This service works best for established operators who already have
              the infrastructure to handle more work. If you&apos;re ready to
              invest in ads that drive real jobs, we should talk. If not,
              we&apos;ll tell you directly.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Good Fit */}
          <AnimateOnScroll>
            <div className="flex flex-col gap-6 p-8 bg-[#f8f8f8] rounded-[10px] h-full">
              <h3 className="text-[20px] font-medium text-[#101010]">
                Good Fit
              </h3>
              <div className="flex flex-col gap-4">
                {idealClients.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckIcon className="w-4 h-4 text-[#b3ff00] mt-0.5 shrink-0" />
                    <span className="text-[14px] leading-[1.5] text-[#454545]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          {/* Not For */}
          <AnimateOnScroll delay={100}>
            <div className="flex flex-col gap-6 p-8 bg-[#f8f8f8] rounded-[10px] h-full">
              <h3 className="text-[20px] font-medium text-[#101010]">
                Not the Right Fit
              </h3>
              <div className="flex flex-col gap-4">
                {notFor.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <XCircleIcon className="w-4 h-4 text-[#bfbfbf] mt-0.5 shrink-0" />
                    <span className="text-[14px] leading-[1.5] text-[#454545]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
