"use client";

import { useState } from "react";
import { ChartBarIcon, ArrowRightIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

export default function ROICalculatorSection() {
  const [adSpend, setAdSpend] = useState(3000);
  const [costPerLead, setCostPerLead] = useState(75);
  const [bookingRate, setBookingRate] = useState(40);
  const [avgJobValue, setAvgJobValue] = useState(850);

  const monthlyLeads = costPerLead > 0 ? Math.floor(adSpend / costPerLead) : 0;
  const bookedJobs = Math.floor(monthlyLeads * (bookingRate / 100));
  const monthlyRevenue = bookedJobs * avgJobValue;
  const roiMultiple = adSpend > 0 ? (monthlyRevenue / adSpend).toFixed(1) : "0.0";

  return (
    <section id="roi" className="w-full flex justify-center items-center px-10 py-[100px] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col gap-[60px]">
        {/* Header */}
        <AnimateOnScroll>
          <div className="flex flex-col gap-4 max-w-[700px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
              ROI Calculator
            </p>
            <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
              Estimate Your Ad Return Before You Spend a Dollar
            </h2>
            <p className="text-base leading-[1.5] text-[#595959]">
              Use this as a planning tool — not a guarantee. Adjust the inputs
              to reflect your market, your average job size, and your team&apos;s
              capacity to close leads. Conservative inputs yield realistic
              expectations.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Calculator */}
        <AnimateOnScroll delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
                  Monthly Ad Spend
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-[#595959]">$</span>
                  <input
                    type="range"
                    min={500}
                    max={15000}
                    step={250}
                    value={adSpend}
                    onChange={(e) => setAdSpend(Number(e.target.value))}
                    className="flex-1 accent-[#b3ff00] h-2"
                  />
                  <span className="text-[16px] font-medium text-[#101010] w-[80px] text-right">
                    ${adSpend.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
                  Est. Cost Per Lead
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-[#595959]">$</span>
                  <input
                    type="range"
                    min={25}
                    max={250}
                    step={5}
                    value={costPerLead}
                    onChange={(e) => setCostPerLead(Number(e.target.value))}
                    className="flex-1 accent-[#b3ff00] h-2"
                  />
                  <span className="text-[16px] font-medium text-[#101010] w-[80px] text-right">
                    ${costPerLead}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
                  Lead-to-Booking Rate
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-[#595959]">%</span>
                  <input
                    type="range"
                    min={10}
                    max={80}
                    step={5}
                    value={bookingRate}
                    onChange={(e) => setBookingRate(Number(e.target.value))}
                    className="flex-1 accent-[#b3ff00] h-2"
                  />
                  <span className="text-[16px] font-medium text-[#101010] w-[80px] text-right">
                    {bookingRate}%
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
                  Average Job Value
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-[#595959]">$</span>
                  <input
                    type="range"
                    min={150}
                    max={5000}
                    step={50}
                    value={avgJobValue}
                    onChange={(e) => setAvgJobValue(Number(e.target.value))}
                    className="flex-1 accent-[#b3ff00] h-2"
                  />
                  <span className="text-[16px] font-medium text-[#101010] w-[80px] text-right">
                    ${avgJobValue.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-6 p-8 bg-[#101010] rounded-[10px]">
              <div className="flex items-center gap-3">
                <ChartBarIcon className="w-5 h-5 text-[#b3ff00]" />
                <span className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#fcfcfc]/50">
                  Monthly Estimate
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-baseline border-b border-[#fcfcfc]/10 pb-4">
                  <span className="text-[14px] text-[#fcfcfc]/60">Leads Generated</span>
                  <span className="text-[28px] font-medium text-[#fcfcfc]">{monthlyLeads}</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-[#fcfcfc]/10 pb-4">
                  <span className="text-[14px] text-[#fcfcfc]/60">Booked Jobs</span>
                  <span className="text-[28px] font-medium text-[#fcfcfc]">{bookedJobs}</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-[#fcfcfc]/10 pb-4">
                  <span className="text-[14px] text-[#fcfcfc]/60">Est. Revenue</span>
                  <span className="text-[28px] font-medium text-[#b3ff00]">
                    ${monthlyRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[14px] text-[#fcfcfc]/60">Return Multiple</span>
                  <span className="text-[28px] font-medium text-[#fcfcfc]">{roiMultiple}x</span>
                </div>
              </div>

              <p className="text-[12px] text-[#fcfcfc]/30 leading-[1.5] mt-auto">
                This is a planning estimate only. Actual results depend on market
                conditions, competition, ad quality, and your team&apos;s ability to
                convert leads into booked work.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* CTA */}
        <AnimateOnScroll delay={200}>
          <div className="flex items-center gap-6 max-md:flex-col max-md:items-start">
            <p className="text-base text-[#595959]">
              Want us to run these numbers against your actual market and service area?
            </p>
            <a
              href="#contact"
              className="bg-[#101010] text-white px-6 py-3 rounded-full text-[13px] font-medium uppercase tracking-[0.03em] inline-flex items-center gap-2 hover:bg-[#2a2a2a] transition-colors whitespace-nowrap shrink-0"
            >
              Request an Account Review
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
