import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const trustPoints = [
  {
    label: "HVAC, Plumbing & Electrical Only",
    detail: "No generic SMB work. No broad home-services marketing.",
  },
  {
    label: "Productized Scope",
    detail: "Two clear plans. You know what you get before you sign.",
  },
  {
    label: "Monthly Reviews & Reporting",
    detail: "Regular performance reviews. No black-box ad management.",
  },
  {
    label: "No Bloated Retainer",
    detail: "Focused ad execution. Not a full-service agency upsell.",
  },
] as const;

export default function TrustStripSection() {
  return (
    <section className="w-full flex justify-center items-center px-10 py-[80px] max-md:px-5 max-md:py-12">
      <div className="max-w-[1360px] w-full">
        <div className="grid grid-cols-4 gap-8 max-lg:grid-cols-2 max-md:grid-cols-1">
          {trustPoints.map((point, i) => (
            <AnimateOnScroll key={point.label} delay={i * 100}>
              <div className="flex flex-col gap-3 border-t-2 border-[#b3ff00] pt-6">
                <h3 className="text-[15px] font-semibold text-[#101010] uppercase tracking-[0.02em]">
                  {point.label}
                </h3>
                <p className="text-[14px] leading-[1.5] text-[#595959]">
                  {point.detail}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
