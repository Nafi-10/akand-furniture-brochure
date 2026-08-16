import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="akand-app-footer"
      className="relative z-40 w-full py-1.5 px-4 bg-[#2E2721] text-[#B8AEA3] border-t border-black/30 flex items-center justify-center text-xs tracking-wide select-none shrink-0"
    >
      <p className="text-center text-[11px] md:text-xs">
        Design and developed by{' '}
        <a
          id="author-portfolio-link"
          href="https://kazi-jawad-portfolio.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E67E22] hover:text-[#F39C12] font-semibold underline underline-offset-2 transition-colors cursor-pointer"
        >
          Kazi Jawadul Islam
        </a>
        , BA at Akand.
      </p>
    </footer>
  );
};
