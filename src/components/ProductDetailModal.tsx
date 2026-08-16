import React from 'react';
import { ProductHighlight } from '../types';
import { X, Box, Ruler, Sparkles, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AkandLogo } from './AkandLogo';

interface ProductDetailModalProps {
  highlight: ProductHighlight | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  highlight,
  onClose,
}) => {
  if (!highlight) return null;

  return (
    <div
      id="product-spec-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        id="product-spec-dialog"
        className="w-full max-w-lg bg-[#FAF8F5] text-[#1A1A1A] rounded-2xl shadow-2xl border border-[#D1CEC8] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#D1CEC8] bg-[#F5F2ED]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E67E22]" />
            <span className="text-xs uppercase tracking-widest font-bold text-[#E67E22]">
              {highlight.category} · Specification
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-black/5 text-[#4A3F35] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5">
          <div>
            <span className="font-mono text-xs text-[#4A3F35]/70 font-semibold block mb-1">
              ITEM SKU: {highlight.sku}
            </span>
            <h3 className="font-display text-2xl font-bold text-[#4A3F35] leading-tight mb-2">
              {highlight.name}
            </h3>
            <p className="text-xs text-[#4A3F35]/80 leading-relaxed">
              {highlight.description}
            </p>
          </div>

          {/* Key Specs Table */}
          <div className="p-4 rounded-xl bg-white border border-[#D1CEC8] space-y-3">
            <div className="flex items-start justify-between text-xs">
              <div className="flex items-center gap-2 text-[#4A3F35]/70">
                <Ruler className="w-4 h-4 text-[#E67E22]" />
                <span className="font-medium">Dimensions</span>
              </div>
              <span className="font-mono font-bold text-[#4A3F35] text-right">
                {highlight.dimensions}
              </span>
            </div>

            <div className="flex items-start justify-between text-xs border-t border-[#D1CEC8]/50 pt-2.5">
              <div className="flex items-center gap-2 text-[#4A3F35]/70">
                <Box className="w-4 h-4 text-[#E67E22]" />
                <span className="font-medium">Wood & Craft</span>
              </div>
              <span className="font-semibold text-[#4A3F35] text-right">
                {highlight.woodType}
              </span>
            </div>

            <div className="flex items-start justify-between text-xs border-t border-[#D1CEC8]/50 pt-2.5">
              <div className="flex items-center gap-2 text-[#4A3F35]/70">
                <Sparkles className="w-4 h-4 text-[#E67E22]" />
                <span className="font-medium">Finish Treatment</span>
              </div>
              <span className="font-semibold text-[#4A3F35] text-right">
                {highlight.finish}
              </span>
            </div>

            {highlight.priceEstimate && (
              <div className="flex items-center justify-between text-xs border-t border-[#D1CEC8]/50 pt-2.5">
                <span className="font-medium text-[#4A3F35]/70">Estimate Guideline</span>
                <span className="font-mono text-base font-bold text-[#E67E22]">
                  {highlight.priceEstimate}
                </span>
              </div>
            )}
          </div>

          {/* Atelier Credentials */}
          <div className="flex items-center justify-between text-xs text-[#4A3F35]/80 px-1">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>FSC Certified Timber</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E67E22]" />
              <span>25-Year Atelier Guarantee</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <a
              href={`mailto:bespoke@akandfurniture.com?subject=Inquiry%20for%20${encodeURIComponent(
                highlight.name
              )}%20(${highlight.sku})`}
              className="flex-1 py-3 px-5 rounded-full bg-[#4A3F35] hover:bg-[#382F28] text-white font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Request Architectural Quote</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 rounded-full bg-white border border-[#D1CEC8] hover:bg-[#F5F2ED] text-[#4A3F35] font-semibold uppercase tracking-wider text-xs transition-colors cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
