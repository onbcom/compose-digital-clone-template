"use client";

import { ArrowRightIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

export default function HeroSection() {
  return (
    <section className="w-full flex flex-col items-center px-10 pt-[50px] pb-[100px] overflow-hidden max-md:px-5 max-md:pt-8 max-md:pb-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[50px]">
        {/* Headline */}
        <AnimateOnScroll>
          <h1 className="text-[72px] font-medium leading-[1.05] tracking-[-0.04em] text-[#101010] max-w-[800px] md:max-lg:text-[56px] max-md:text-[36px]">
            Paid Ads That Book Jobs for HVAC, Plumbing &amp; Electrical Companies
          </h1>
        </AnimateOnScroll>

        {/* Two-column row */}
        <AnimateOnScroll delay={100}>
          <div className="flex flex-row justify-between items-start w-full max-md:flex-col max-md:gap-10">
            {/* Left: qualification note */}
            <div className="flex flex-col gap-4 max-w-[480px]">
              <p className="text-base text-[#595959] leading-[1.5]">
                Stronger ad creatives. Cleaner campaign setup. Ongoing management
                and optimization. More qualified calls, form submissions, and
                booked jobs from paid ads — without hiring a full in-house
                marketing team.
              </p>
              <p className="text-[13px] text-[#595959] leading-[1.5] border-l-2 border-[#b3ff00] pl-3">
                For established operators with the revenue, team, and service-area
                footprint to support consistent ad spend.
              </p>
            </div>

            {/* Right: CTAs */}
            <div className="flex flex-col gap-6 max-w-[400px] max-md:max-w-full">
              <div className="flex items-center gap-4 flex-wrap">
                <a
                  href="#contact"
                  className="bg-[#101010] text-white px-6 py-3 rounded-full text-[13px] font-medium uppercase tracking-[0.03em] flex items-center gap-2 hover:bg-[#2a2a2a] transition-colors"
                >
                  Book a Strategy Call
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                <a
                  href="#plans"
                  className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010] hover:underline flex items-center gap-2"
                >
                  See Plans
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>

      {/* Scrolling trade labels */}
      <AnimateOnScroll delay={200}>
        <div className="w-full overflow-hidden mt-[50px] border-y border-[#e5e5e5] py-6">
          <div className="flex gap-12 animate-marquee-left whitespace-nowrap">
            {[
              "HVAC Companies",
              "Plumbing Companies",
              "Electrical Contractors",
              "HVAC Companies",
              "Plumbing Companies",
              "Electrical Contractors",
              "HVAC Companies",
              "Plumbing Companies",
              "Electrical Contractors",
            ].map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="text-[24px] font-medium text-[#101010]/15 flex items-center gap-12"
              >
                {label}
                <span className="w-2 h-2 rounded-full bg-[#b3ff00]" />
              </span>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
