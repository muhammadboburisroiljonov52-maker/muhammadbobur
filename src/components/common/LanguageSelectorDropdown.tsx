import React, { useEffect, useRef } from 'react';
import { useLanguage, LANGUAGES } from '../../contexts/LanguageContext';
import type { Language } from '../../contexts/LanguageContext';
import { Globe, Check, X } from 'lucide-react';

interface LanguageSelectorDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (lang: Language) => void;
}

export const LanguageSelectorDropdown: React.FC<LanguageSelectorDropdownProps> = ({
  isOpen,
  onClose,
  onSelect,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on Outside Click and Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 mt-2 w-72 rounded-3xl bg-[#0D1428]/95 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_10px_40px_rgba(0,0,0,0.6)] p-3 z-50 animate-fade-in"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 mb-2">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-black text-white uppercase tracking-wider">
            {t('settings.language', 'Tilni tanlang / Select Language')}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
        {LANGUAGES.map((lang) => {
          const isSelected = lang.code === language;
          return (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                if (onSelect) onSelect(lang.code);
                onClose();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600/30 to-cyan-600/30 border border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(0,217,255,0.2)]'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{lang.flag}</span>
                <div className="text-left">
                  <span className="block text-white font-black">{lang.nativeName}</span>
                  <span className="text-[10px] text-slate-400">{lang.name}</span>
                </div>
              </div>
              {isSelected && (
                <Check className="w-4 h-4 text-cyan-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
