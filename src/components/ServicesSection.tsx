"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { PlusIcon, MinusIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const services = [
  {
    title: "Ad Creative Development",
    description:
      "We build ad creative specific to HVAC, plumbing, and electrical — headlines, descriptions, image assets, and extensions designed to attract homeowners actively searching for your services. No generic templates. Every ad speaks to the job types and service areas that matter to your business.",
  },
  {
    title: "Campaign Setup & Structure",
    description:
      "Clean campaign architecture from the start: proper account structure, keyword strategy, negative keyword lists, geo-targeting by service area, ad group segmentation by service type, conversion tracking setup, and call tracking configuration. Built to generate qualified leads, not inflate click counts.",
  },
  {
    title: "Launch Support",
    description:
      "We don't set it and forget it. During the initial launch window, we monitor performance daily — adjusting bids, pausing underperformers, refining targeting, and making sure your budget is working from day one. You get a clear launch report and know exactly where things stand.",
  },
  {
    title: "Ongoing Ad Management",
    description:
      "Continuous campaign management including bid adjustments, budget pacing, keyword refinement, negative keyword expansion, ad rotation, and seasonal adjustments for HVAC demand cycles. Your campaigns stay aligned with your capacity and your market.",
  },
  {
    title: "Optimization & Performance Reviews",
    description:
      "Regular optimization cycles focused on reducing cost per lead, improving lead quality, and scaling what works. Monthly performance reviews cover spend, lead volume, cost per lead, conversion rates, and recommendations. No vanity metrics — just the numbers that connect to booked jobs.",
  },
  {
    title: "Strategic Recommendations",
    description:
      "Beyond day-to-day management, we provide strategic guidance on budget allocation, new service-line campaigns, seasonal ramp planning, and competitive positioning. You get a thinking partner for your ad strategy, not just a campaign operator.",
  },
];

function AccordionContent({
  isExpanded,
  description,
}: {
  isExpanded: boolean;
  description: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>(isExpanded ? "none" : "0px");

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isExpanded) {
      setMaxHeight(`${el.scrollHeight}px`);
      const timer = setTimeout(() => setMaxHeight("none"), 300);
      return () => clearTimeout(timer);
    } else {
      setMaxHeight(`${el.scrollHeight}px`);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setMaxHeight("0px");
        });
      });
    }
  }, [isExpanded]);

  return (
    <div
      ref={contentRef}
      className="overflow-hidden transition-all duration-300"
      style={{ maxHeight }}
    >
      <div className="pb-5 flex flex-col gap-4">
        <p className="text-base leading-[1.5] text-[#595959]">{description}</p>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section id="services" className="w-full flex justify-center items-center px-10 py-[100px] overflow-hidden max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col md:flex-row gap-10 md:gap-[100px]">
        {/* Left Column: Content */}
        <AnimateOnScroll className="w-full md:w-[530px] flex flex-col gap-[30px] shrink-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
            What We Do
          </p>
          <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
            Focused Ad Execution for Trades That Book Jobs
          </h2>
          <p className="text-base leading-[1.5] text-[#595959]">
            We run paid advertising for HVAC, plumbing, and electrical companies.
            Not SEO. Not social media management. Not website redesigns. Paid ads
            — built, launched, managed, and optimized to generate the qualified
            calls and form submissions that turn into booked work.
          </p>
          <div className="flex flex-col gap-2 mt-4">
            <p className="text-base text-[#101010] font-medium">
              This is not broad marketing outsourcing.
            </p>
            <p className="text-[14px] text-[#595959] leading-[1.5]">
              It&apos;s a productized, specialist ad service for three trades that
              we know inside out.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Right Column: Accordion */}
        <AnimateOnScroll delay={150} className="flex-1 flex flex-col">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`border-t border-[#e5e5e5] cursor-pointer${
                index === services.length - 1 ? " border-b" : ""
              }`}
            >
              <div
                className="flex justify-between items-center py-5"
                onClick={() => toggle(index)}
              >
                <h3 className="text-[20px] font-medium text-[#101010] max-md:text-[18px]">
                  {service.title}
                </h3>
                {openIndex === index ? (
                  <MinusIcon className="w-5 h-5 text-[#101010] shrink-0 ml-4" />
                ) : (
                  <PlusIcon className="w-5 h-5 text-[#101010] shrink-0 ml-4" />
                )}
              </div>
              <AccordionContent
                isExpanded={openIndex === index}
                description={service.description}
              />
            </div>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
