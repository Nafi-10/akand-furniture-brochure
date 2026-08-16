import React from 'react';
import { CHAPTERS } from '../data/catalogueData';
import { X, BookOpen, ChevronRight } from 'lucide-react';
import { AkandLogo } from './AkandLogo';

interface TableOfContentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPage: (pageNumber: number) => void;
  currentPage: number;
}

export const TableOfContentsModal: React.FC<TableOfContentsModalProps> = ({
  isOpen,
  onClose,
  onSelectPage,
  currentPage,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="toc-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        id="toc-modal-dialog"
        className="w-full max-w-2xl bg-[#FAF8F5] text-[#1A1A1A] rounded-2xl shadow-2xl border border-[#D1CEC8] overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D1CEC8] bg-[#F5F2ED]">
          <div className="flex items-center gap-3">
            <AkandLogo compact={true} />
            <div>
              <h3 className="font-display text-lg font-bold text-[#4A3F35]">
                Catalogue Directory & Index
              </h3>
              <p className="text-xs text-[#4A3F35]/70">
                169 Pages across 9 Bespoke Architecture Chapters
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#4A3F35] transition-colors cursor-pointer"
            aria-label="Close Index"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chapters List */}
        <div className="p-6 overflow-y-auto custom-scrollbar divide-y divide-[#D1CEC8]/50 space-y-2">
          {CHAPTERS.map((ch, idx) => {
            const isCurrentChapter =
              currentPage >= ch.startPage && currentPage <= ch.endPage;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  onSelectPage(ch.startPage);
                  onClose();
                }}
                className={`w-full pt-3 pb-3 flex items-center justify-between text-left group rounded-xl px-4 transition-all duration-150 cursor-pointer ${
                  isCurrentChapter
                    ? 'bg-white border border-[#E67E22]/40 shadow-xs'
                    : 'hover:bg-[#F5F2ED]'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Chapter number pill */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                      isCurrentChapter
                        ? 'bg-[#E67E22] text-white shadow-sm'
                        : 'bg-[#4A3F35]/10 text-[#4A3F35] group-hover:bg-[#4A3F35] group-hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </div>

                  {/* Chapter Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-sm font-bold text-[#4A3F35] group-hover:text-[#E67E22] transition-colors">
                        {ch.name}
                      </h4>
                      {isCurrentChapter && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E67E22]/15 text-[#E67E22] text-[10px] font-bold uppercase tracking-wider">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#4A3F35]/70 mt-0.5 max-w-md">
                      {ch.description}
                    </p>
                  </div>
                </div>

                {/* Page range and Arrow */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-semibold text-[#4A3F35] px-3 py-1 rounded-full bg-white border border-[#D1CEC8]">
                    P. {ch.startPage}–{ch.endPage}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#4A3F35]/50 group-hover:text-[#E67E22] group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
