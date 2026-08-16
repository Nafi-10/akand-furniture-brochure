import React from 'react';
import { Armchair, Bed, Lamp, Sofa, Table, Sparkles } from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  return (
    <div
      id="akand-about-us-page"
      className="relative w-full h-full flex flex-col justify-between p-4 md:p-8 bg-[#FAF8F5] overflow-hidden select-text"
    >
      {/* ========================================================= */}
      {/* Architectural Background Furniture Watermarks            */}
      {/* ========================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        {/* Subtle Brand Logo Watermark centered */}
        <img
          src="/image/LOGO.png"
          alt=""
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] opacity-[0.035] filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />

        {/* Large Decorative Furniture Line-Art Watermarks */}
        <Sofa className="absolute -top-6 -right-8 w-64 h-64 text-[#3D352E]/[0.04] stroke-[1] rotate-12" />
        <Armchair className="absolute -bottom-10 -left-8 w-72 h-72 text-[#E0592A]/[0.04] stroke-[1] -rotate-12" />
        <Table className="absolute top-1/3 -left-12 w-52 h-52 text-[#3D352E]/[0.03] stroke-[1] rotate-45" />
        <Bed className="absolute -bottom-8 right-16 w-60 h-60 text-[#3D352E]/[0.03] stroke-[1] rotate-6" />
        <Lamp className="absolute top-8 left-1/3 w-40 h-40 text-[#E0592A]/[0.03] stroke-[1] -rotate-6" />
      </div>

      {/* Decorative Subtle Background Corner Frame */}
      <div className="absolute inset-3 border border-[#E5DFD5]/70 rounded-xl pointer-events-none z-0" />
      <div className="absolute inset-4 border border-[#ECE5DA]/50 rounded-lg pointer-events-none z-0" />

      {/* ========================================================= */}
      {/* Foreground Content with Exact Text in Full Justify       */}
      {/* ========================================================= */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-between h-full py-1">
        {/* Header with LOGO.png */}
        <div className="flex flex-col items-center text-center pt-1 pb-3 border-b border-[#E5DFD5]">
          <img
            src="/image/LOGO.png"
            alt="AKAND Furniture"
            className="h-12 md:h-14 w-auto object-contain drop-shadow-xs mb-2"
            referrerPolicy="no-referrer"
          />
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-[#E0592A]/40" />
            <span className="text-[11px] md:text-xs font-bold text-[#E0592A] uppercase tracking-[0.25em]">
              About Us
            </span>
            <span className="h-px w-8 bg-[#E0592A]/40" />
          </div>
        </div>

        {/* Exact Requested Content in Full Justification */}
        <div className="my-auto py-3 px-2 md:px-6 space-y-3.5 text-[#3D352E]">
          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            At Akand Furniture, we believe that your home should work for you, not against you.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            We go beyond mere aesthetics to create smart, stylish furniture designed to solve your everyday living challenges.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            Whether you are struggling with cramped spaces, endless clutter, or uncomfortable seating, our pieces provide an immediate solution.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            Our mission is to seamlessly blend beautiful design with practical utility to make your daily routine easier.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            Every item we craft is built with high-quality materials to ensure it stands the test of time and serves a real purpose.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-normal text-[#38312B]">
            Ultimately, Akand Furniture isn’t just about filling rooms; we are about creating perfectly functional, stress-free sanctuaries.
          </p>

          <p className="text-justify text-[13.5px] md:text-[15px] leading-relaxed font-semibold text-[#2B231D] pt-1">
            Discover a smarter way to live with furniture that is designed to fix your problems and elevate your home
          </p>
        </div>

        {/* Footer Seal */}
        <div className="pt-2 border-t border-[#E5DFD5] flex items-center justify-between text-[11px] text-[#8C7E70] font-mono uppercase tracking-wider">
          <span className="flex items-center gap-1.5 text-[#E0592A] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Akand Furniture
          </span>
          <span className="hidden sm:inline">Durability · Smart Design · Innovation</span>
          <span>Page 02</span>
        </div>
      </div>
    </div>
  );
};
