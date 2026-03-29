import { TargetIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const qualitySignals = [
  {
    title: "Intent Match",
    description:
      "The lead is actively looking for HVAC, plumbing, or electrical work — not browsing, not comparing random vendors. They have a problem and want it solved.",
  },
  {
    title: "Service Area Fit",
    description:
      "The lead is located within your defined service area. No wasted time on calls from zip codes you don't serve or can't reach profitably.",
  },
  {
    title: "Job-Value Fit",
    description:
      "The job type matches the services you want to book — not $50 nuisance calls, but the work that moves your revenue.",
  },
  {
    title: "Booking Readiness",
    description:
      "The lead is ready to schedule, not just gathering quotes for a project six months out. Timing matters, and we optimize for people ready to act.",
  },
  {
    title: "Tracking & Attribution Clarity",
    description:
      "Every lead source is tracked. You know which campaigns, keywords, and ads generated each call or form submission. No guessing, no shared credit.",
  },
] as const;

export default function LeadQualitySection() {
  return (
    <section className="w-full flex justify-center items-center px-10 py-[100px] bg-[#f8f8f8] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[60px]">
        {/* Header */}
        <AnimateOnScroll>
          <div className="flex flex-col md:flex-row gap-10 md:gap-[100px]">
            <div className="flex flex-col gap-4 md:w-1/2">
              <div className="flex items-center gap-3">
                <TargetIcon className="w-5 h-5 text-[#b3ff00]" />
                <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
                  Lead Quality
                </p>
              </div>
              <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
                What &ldquo;Qualified&rdquo; Actually Means in HVAC, Plumbing &amp; Electrical
              </h2>
            </div>
            <div className="md:w-1/2 flex items-end">
              <p className="text-base leading-[1.5] text-[#595959]">
                Not all leads are equal. A click is not a lead. A form fill is
                not a booked job. We define lead quality around five signals that
                matter to operators who care about revenue, not vanity metrics.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Quality Signals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {qualitySignals.map((signal, i) => (
            <AnimateOnScroll key={signal.title} delay={i * 80}>
              <div className={`flex flex-col gap-3 p-8 border-t border-[#e5e5e5] ${
                i < 3 ? "lg:border-r" : i === 3 ? "lg:border-r" : ""
              } ${i % 2 === 0 ? "md:border-r" : ""}`}>
                <span className="text-[13px] font-medium text-[#b3ff00]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-medium text-[#101010]">
                  {signal.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#595959]">
                  {signal.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
