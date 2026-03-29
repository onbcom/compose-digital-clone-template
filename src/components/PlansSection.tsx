import { CheckIcon, ArrowRightIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const starterFeatures = [
  "Ad creative development (headlines, descriptions, extensions)",
  "Campaign structure and setup from scratch or cleanup of existing account",
  "Keyword strategy and negative keyword lists",
  "Geo-targeting by your service area",
  "Conversion tracking and call tracking setup",
  "Launch monitoring and initial optimization window",
  "Launch performance report with clear next-step recommendations",
] as const;

const growthFeatures = [
  "Everything in Starter",
  "Ongoing campaign management and bid optimization",
  "Fresh ad creative development on a regular cycle",
  "Monthly performance reviews with reporting",
  "Negative keyword expansion and search term management",
  "Seasonal campaign adjustments (HVAC demand cycles, etc.)",
  "Budget pacing and spend recommendations",
  "Strategic recommendations on service-line expansion and competitive positioning",
] as const;

export default function PlansSection() {
  return (
    <section id="plans" className="w-full flex justify-center items-center px-10 py-[100px] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[60px]">
        {/* Header */}
        <AnimateOnScroll>
          <div className="flex flex-col gap-4 max-w-[700px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
              Plans
            </p>
            <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
              Two Plans. Clear Scope. Pick What Fits.
            </h2>
            <p className="text-base leading-[1.5] text-[#595959]">
              Every engagement starts with understanding your business, your
              service area, and your goals. From there, you choose the plan that
              matches where you are today.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Starter Plan */}
          <AnimateOnScroll>
            <div className="flex flex-col gap-6 p-8 border border-[#e5e5e5] rounded-[10px] h-full">
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#595959]">
                  Starter
                </p>
                <h3 className="text-[28px] font-medium text-[#101010]">
                  Build &amp; Launch
                </h3>
                <p className="text-base leading-[1.5] text-[#595959]">
                  For businesses that need better ad creatives, a cleaner campaign
                  setup, hands-on launch support, and an initial optimization
                  window to get results moving in the right direction.
                </p>
              </div>
              <div className="w-full h-px bg-[#e5e5e5]" />
              <div className="flex flex-col gap-3">
                {starterFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckIcon className="w-4 h-4 text-[#b3ff00] mt-0.5 shrink-0" />
                    <span className="text-[14px] leading-[1.5] text-[#595959]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <a
                  href="#contact"
                  className="bg-[#101010] text-white px-6 py-3 rounded-full text-[13px] font-medium uppercase tracking-[0.03em] inline-flex items-center gap-2 hover:bg-[#2a2a2a] transition-colors"
                >
                  Get Started
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Growth Plan */}
          <AnimateOnScroll delay={100}>
            <div className="flex flex-col gap-6 p-8 border-2 border-[#b3ff00] rounded-[10px] h-full relative">
              <div className="absolute top-4 right-4 bg-[#b3ff00] text-[#101010] text-[11px] font-semibold uppercase tracking-[0.05em] px-3 py-1 rounded-full">
                Most Popular
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#595959]">
                  Growth
                </p>
                <h3 className="text-[28px] font-medium text-[#101010]">
                  Manage &amp; Optimize
                </h3>
                <p className="text-base leading-[1.5] text-[#595959]">
                  For operators already advertising or ready to advertise
                  consistently — with ongoing management, fresh creative, regular
                  optimization, performance reviews, and strategic recommendations.
                </p>
              </div>
              <div className="w-full h-px bg-[#e5e5e5]" />
              <div className="flex flex-col gap-3">
                {growthFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckIcon className="w-4 h-4 text-[#b3ff00] mt-0.5 shrink-0" />
                    <span className="text-[14px] leading-[1.5] text-[#595959]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <a
                  href="#contact"
                  className="bg-[#101010] text-white px-6 py-3 rounded-full text-[13px] font-medium uppercase tracking-[0.03em] inline-flex items-center gap-2 hover:bg-[#2a2a2a] transition-colors"
                >
                  Book a Strategy Call
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Enterprise Note */}
        <AnimateOnScroll delay={200}>
          <div className="flex items-center justify-between gap-6 py-6 px-8 border-y-2 border-[#b3ff00] rounded-[10px] max-md:flex-col max-md:items-start">
            <div className="flex flex-col gap-1">
              <p className="text-[15px] font-medium text-[#101010]">
                Running multiple locations or managing complex rollouts?
              </p>
              <p className="text-[14px] leading-[1.5] text-[#595959]">
                Enterprise engagements are scoped individually. If you&apos;re a
                multi-location operator or franchise group, we should talk.
              </p>
            </div>
            <a
              href="#contact"
              className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010] border border-[#e5e5e5] px-6 py-3 rounded-full hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Discuss
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
