import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const steps = [
  {
    number: "01",
    title: "Account Review",
    description:
      "We review your current ad accounts (if they exist), your service area, your service lines, and your business goals. If you've never run ads, we assess your market and competitive landscape.",
  },
  {
    number: "02",
    title: "Plan Selection",
    description:
      "Based on the review, we recommend Starter or Growth. You pick the plan that fits your current situation. No pressure to over-commit — you can upgrade later.",
  },
  {
    number: "03",
    title: "Account Setup or Cleanup",
    description:
      "We build your campaigns from scratch or restructure an existing account: proper keyword groups, geo-targeting, negative keywords, conversion tracking, and call tracking.",
  },
  {
    number: "04",
    title: "Creative Build",
    description:
      "We write ad copy, headlines, descriptions, and configure extensions tailored to your specific trades and service area. Every ad is built to attract homeowners looking for HVAC, plumbing, or electrical work.",
  },
  {
    number: "05",
    title: "Launch & Monitor",
    description:
      "Campaigns go live with close daily monitoring during the initial window. We adjust bids, pause underperformers, and refine targeting based on real data — not assumptions.",
  },
  {
    number: "06",
    title: "Optimize & Report",
    description:
      "Ongoing optimization cycles, performance reviews, and clear reporting. You always know what's working, what we're changing, and why. No surprises, no black boxes.",
  },
] as const;

export default function ProcessSection() {
  return (
    <section id="process" className="w-full flex justify-center items-center px-10 py-[100px] bg-[#101010] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[60px]">
        {/* Header */}
        <AnimateOnScroll>
          <div className="flex flex-col gap-4 max-w-[700px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#fcfcfc]/50">
              How It Works
            </p>
            <h2 className="text-[42px] font-medium leading-[1.2] text-[#fcfcfc] max-md:text-[28px]">
              A Practical Delivery Sequence, Not a Sales Funnel
            </h2>
            <p className="text-base leading-[1.5] text-[#fcfcfc]/60">
              Every engagement follows the same operational sequence. You
              know what happens, when it happens, and what you get at each step.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <AnimateOnScroll key={step.number} delay={i * 80}>
              <div className="flex flex-col gap-4 border-t border-[#fcfcfc]/10 pt-6">
                <span className="text-[13px] font-medium text-[#b3ff00]">
                  {step.number}
                </span>
                <h3 className="text-[20px] font-medium text-[#fcfcfc]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#fcfcfc]/50">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
