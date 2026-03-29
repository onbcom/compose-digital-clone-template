"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { PlusIcon, MinusIcon } from "./icons";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const faqs = [
  {
    question: "How do I know which plan is right — Starter or Growth?",
    answer:
      "Starter is for businesses that need a clean foundation: new ad creatives, proper campaign setup, launch support, and an initial optimization window. Growth is for operators ready to advertise consistently with ongoing management, regular optimization, fresh creative cycles, and strategic reviews. Most businesses that have never run structured ads start with Starter and move to Growth once the foundation is proven.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Paid ads can generate leads within the first week of launch. However, meaningful optimization — where we've refined targeting, eliminated waste, and stabilized cost per lead — typically takes 30 to 60 days. We set clear expectations during onboarding and report on progress throughout.",
  },
  {
    question: "What's included in the monthly management fee?",
    answer:
      "Campaign management, bid optimization, keyword refinement, negative keyword expansion, ad creative updates, performance monitoring, monthly reporting, and strategy calls. Your ad spend with the platform (Google, Bing, etc.) is separate and billed directly by the ad platform.",
  },
  {
    question: "What's NOT included?",
    answer:
      "We don't do SEO, social media management, website redesigns, branding, email marketing, or general business consulting. We also don't build landing pages by default — though we can advise on landing page structure and recommend partners if needed. We focus on paid ad execution.",
  },
  {
    question: "Do I need a landing page?",
    answer:
      "A well-built landing page improves conversion rates significantly. If you don't have one, we'll assess whether your current website can serve as an adequate destination and recommend whether a dedicated page is worth building. Landing page development is optional and scoped separately.",
  },
  {
    question: "How do performance reviews work?",
    answer:
      "Growth plan clients receive monthly performance reviews covering spend, lead volume, cost per lead, conversion rates, and campaign-level insights. We walk through what's working, what we're changing, and what we recommend next. Starter clients receive a launch performance report with clear next-step recommendations.",
  },
  {
    question: "What if I'm already running ads but they're not working?",
    answer:
      "We start with an account review. We'll audit your current campaigns, identify structural issues, wasted spend, and missed opportunities. From there, we either restructure your existing account or recommend a clean rebuild — depending on what makes more operational sense.",
  },
  {
    question: "Who should NOT sign up for this?",
    answer:
      "Solo operators with no office support, businesses spending under $1,500/mo on ads, companies outside HVAC, plumbing, and electrical, anyone looking for a full-service marketing agency, and businesses that expect guaranteed results. We're direct about fit — if this isn't the right service for your situation, we'll tell you.",
  },
] as const;

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>(isOpen ? "none" : "0px");

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isOpen) {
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
  }, [isOpen]);

  return (
    <div className="border-t border-[#e5e5e5] cursor-pointer">
      <div
        className="flex justify-between items-center py-5"
        onClick={onToggle}
      >
        <h3 className="text-[18px] font-medium text-[#101010] pr-4 max-md:text-[16px]">
          {faq.question}
        </h3>
        {isOpen ? (
          <MinusIcon className="w-5 h-5 text-[#101010] shrink-0" />
        ) : (
          <PlusIcon className="w-5 h-5 text-[#101010] shrink-0" />
        )}
      </div>
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight }}
      >
        <p className="text-base leading-[1.6] text-[#595959] pb-5">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section id="faq" className="w-full flex justify-center items-center px-10 py-[100px] max-md:px-5 max-md:py-16">
      <div className="max-w-[1360px] w-full flex flex-col md:flex-row gap-10 md:gap-[100px]">
        {/* Left: Header */}
        <AnimateOnScroll className="w-full md:w-[400px] flex flex-col gap-4 shrink-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.03em] text-[#101010]">
            FAQ
          </p>
          <h2 className="text-[42px] font-medium leading-[1.2] text-[#101010] max-md:text-[28px]">
            Common Questions
          </h2>
          <p className="text-base leading-[1.5] text-[#595959]">
            Straight answers about scope, fit, timelines, and what to expect.
          </p>
        </AnimateOnScroll>

        {/* Right: Accordion */}
        <AnimateOnScroll delay={100} className="flex-1">
          <div className="flex flex-col border-b border-[#e5e5e5]">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
