"use client";

export default function FooterSection() {
  return (
    <footer className="w-full flex flex-col">
      {/* Main Footer */}
      <div className="w-full bg-[#d9d9d9] flex justify-center">
        <div className="max-w-[1360px] w-full px-10 py-[80px] flex flex-col gap-[60px] max-md:px-5 max-md:py-[50px] max-md:gap-10">
          {/* CTA Area */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-[20px] font-medium uppercase tracking-[-0.02em] text-[#101010]">
                PAID ADS FOR THE TRADES THAT MATTER
              </h2>
              <div className="w-3 h-3 rounded-full bg-[#b3ff00]" />
            </div>
            <p className="text-base text-black/70">
              HVAC. Plumbing. Electrical. More booked jobs from better ads.
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-black/10" />

          {/* Footer Links Grid */}
          <div className="grid grid-cols-4 gap-8 max-md:grid-cols-2">
            {/* Column 1: Logo */}
            <div className="flex flex-col gap-4">
              <a href="/" className="flex items-center gap-0">
                <span className="text-[20px] font-bold tracking-[-0.02em] text-[#101010]">
                  Advertiser
                </span>
                <span className="text-[20px] font-bold tracking-[-0.02em] text-[#b3ff00]">
                  .com
                </span>
              </a>
            </div>

            {/* Column 2: Navigate */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-medium text-[#101010] mb-2">
                Navigate
              </h4>
              <a href="#services" className="text-base text-[#101010] hover:underline">
                Services
              </a>
              <a href="#plans" className="text-base text-[#101010] hover:underline">
                Plans
              </a>
              <a href="#process" className="text-base text-[#101010] hover:underline">
                Process
              </a>
              <a href="#fit" className="text-base text-[#101010] hover:underline">
                Who It&apos;s For
              </a>
            </div>

            {/* Column 3: Resources */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-medium text-[#101010] mb-2">
                Resources
              </h4>
              <a href="#roi" className="text-base text-[#101010] hover:underline">
                ROI Calculator
              </a>
              <a href="#faq" className="text-base text-[#101010] hover:underline">
                FAQ
              </a>
              <a href="#contact" className="text-base text-[#101010] hover:underline">
                Book a Strategy Call
              </a>
            </div>

            {/* Column 4: Trades Served */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-medium text-[#101010] mb-2">
                Trades We Serve
              </h4>
              <span className="text-base text-[#101010]">HVAC Companies</span>
              <span className="text-base text-[#101010]">Plumbing Companies</span>
              <span className="text-base text-[#101010]">Electrical Contractors</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-black/10" />

          {/* Bottom Info */}
          <div className="flex justify-between items-start max-md:flex-col max-md:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#101010]">&copy;</span>
              <span className="text-sm text-[#222]">2026</span>
              <span className="text-sm text-[#101010]">
                Advertiser.com — All rights reserved.
              </span>
            </div>
            <div className="flex flex-col items-end gap-1 text-sm text-[#101010] max-md:items-start">
              <a href="mailto:hello@advertiser.com" className="hover:underline">
                hello@advertiser.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
