import { ArrowRightIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

export default function FinalCTASection() {
  return (
    <section id="contact" className="w-full flex justify-center items-center px-10 py-[100px] bg-[#101010] max-md:px-5 max-md:py-16">
      <AnimateOnScroll>
        <div className="max-w-[800px] w-full flex flex-col items-center text-center gap-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#fcfcfc]/50">
            Ready to Talk?
          </p>
          <h2 className="text-[42px] font-medium leading-[1.2] text-[#fcfcfc] max-md:text-[28px]">
            More Booked Jobs. Fewer Wasted Clicks. Cleaner Ad Execution.
          </h2>
          <p className="text-base leading-[1.5] text-[#fcfcfc]/60 max-w-[600px]">
            If you run an established HVAC, plumbing, or electrical company and
            you&apos;re ready for paid ads that actually connect to revenue — book
            a strategy call. We&apos;ll review your situation, tell you honestly
            whether we&apos;re a fit, and outline what a plan looks like.
          </p>
          <div className="flex items-center gap-4 mt-4 flex-wrap justify-center">
            <a
              href="#"
              className="bg-[#b3ff00] text-[#101010] px-8 py-3.5 rounded-full text-[13px] font-semibold uppercase tracking-[0.03em] hover:bg-[#a3e600] transition-colors inline-flex items-center gap-2"
            >
              Book a Strategy Call
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-[#fcfcfc] border border-[#fcfcfc]/20 px-8 py-3.5 rounded-full text-[13px] font-medium uppercase tracking-[0.03em] hover:border-[#fcfcfc]/40 transition-colors"
            >
              Request an Account Review
            </a>
          </div>
          <p className="text-[12px] text-[#fcfcfc]/30 mt-4">
            No commitment required. If we&apos;re not the right fit, we&apos;ll tell you.
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
