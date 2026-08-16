import React from 'react';
import { X, Keyboard, ArrowLeft, ArrowRight, CornerDownLeft, Maximize, Grid, List, ZoomIn, Play } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '← / →', desc: 'Turn to previous / next page', icon: <ArrowRight className="w-4 h-4" /> },
    { key: 'Drag Corner', desc: 'Real-time 3D page curl & flip', icon: <CornerDownLeft className="w-4 h-4" /> },
    { key: 'Spacebar', desc: 'Play / pause autoplay presentation', icon: <Play className="w-4 h-4" /> },
    { key: 'T', desc: 'Toggle 169-page thumbnail gallery', icon: <Grid className="w-4 h-4" /> },
    { key: 'I', desc: 'Open collection table of contents (index)', icon: <List className="w-4 h-4" /> },
    { key: 'Z', desc: 'Open high-resolution zoom & pan inspector', icon: <ZoomIn className="w-4 h-4" /> },
    { key: 'F', desc: 'Toggle full screen mode', icon: <Maximize className="w-4 h-4" /> },
    { key: 'Home / End', desc: 'Jump to front cover / back cover', icon: <Keyboard className="w-4 h-4" /> },
    { key: 'Esc', desc: 'Close open dialogs or drawers', icon: <X className="w-4 h-4" /> },
  ];

  return (
    <div
      id="shortcuts-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        id="shortcuts-modal-dialog"
        className="w-full max-w-md bg-[#FAF8F5] text-[#1A1A1A] rounded-2xl shadow-2xl border border-[#D1CEC8] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#D1CEC8] bg-[#F5F2ED]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#4A3F35] text-white flex items-center justify-center">
              <Keyboard className="w-4 h-4 text-[#E67E22]" />
            </div>
            <h3 className="font-display text-base font-bold text-[#4A3F35]">
              Keyboard Navigation Shortcuts
            </h3>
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

        <div className="p-6 divide-y divide-[#D1CEC8]/50 space-y-2">
          {shortcuts.map((sc, idx) => (
            <div key={idx} className="pt-2.5 pb-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5 text-[#4A3F35]/80">
                <span className="text-[#E67E22]">{sc.icon}</span>
                <span>{sc.desc}</span>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white text-[#4A3F35] border border-[#D1CEC8]">
                {sc.key}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
