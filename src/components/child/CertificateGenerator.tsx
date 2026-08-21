import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  Download,
  Printer,
  CheckCircle2,
  Sparkles,
  QrCode,
  ShieldCheck,
  Share2,
} from 'lucide-react';

const CERTIFICATE_COURSES = [
  { id: 'python', name: 'Python Dasturlash Asoslari & Algoritmlar', code: 'CERT-PY-2026-99' },
  { id: 'ai', name: 'Generativ Sun’iy Intellekt va Prompt Injenering', code: 'CERT-AI-2026-88' },
  { id: 'finance', name: 'Moliyaviy Savodxonlik va Biznes Asoslari', code: 'CERT-FIN-2026-77' },
];

export const CertificateGenerator: React.FC = () => {
  const { activeChild } = useApp();
  const [selectedCourse, setSelectedCourse] = useState(CERTIFICATE_COURSES[0]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Selector */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-500 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-black text-white">Rasmiy Sertifikat Yaratgich</h2>
            <p className="text-xs text-slate-400">
              O‘zbekiston va xalqaro namuna shaklidagi QR-kodli rasmiy muvaffaqiyat sertifikatlari
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {CERTIFICATE_COURSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCourse(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCourse.id === c.id
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {c.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Printable Certificate Frame */}
      <div id="printable-certificate" className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 border-4 border-amber-500/40 shadow-2xl space-y-8 text-center relative overflow-hidden">
        {/* Decorative Golden Corner Seals */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-400/60" />
        <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-400/60" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-amber-400/60" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-400/60" />

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-extrabold tracking-widest uppercase">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> Rasmiy Ta’lim Sertifikati
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-amber-400 tracking-wide pt-2">
            MUVAFFAQIYAT SERTIFIKATI
          </h1>
          <p className="text-xs text-slate-400">YOSH AVLOD DIGITAL EDUCATION ECOSYSTEM</p>
        </div>

        <div className="space-y-3 py-4">
          <p className="text-xs text-slate-300 italic">Ushbu hujjat mamnuniyat bilan topshiriladi:</p>
          <p className="text-2xl sm:text-3xl font-black text-white underline decoration-amber-500 underline-offset-8">
            {activeChild.name}
          </p>
          <p className="text-xs text-slate-300 max-w-lg mx-auto pt-2 leading-relaxed">
            "{selectedCourse.name}" o‘quv kursini a’lo baholar bilan tamomlagani hamda amaliy topshiriqlarni muvaffaqiyatli bajargani uchun taqdirlanadi.
          </p>
        </div>

        {/* Footnote & QR Code */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 p-2 rounded-xl bg-white flex items-center justify-center">
              <QrCode className="w-full h-full text-slate-950" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 block">SERIYA RAQAMI:</span>
              <span className="text-xs font-mono font-black text-amber-400">{selectedCourse.code}</span>
              <span className="text-[10px] text-emerald-400 block font-bold">✓ AI Verification Passed</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-black text-white block">YOSH AVLOD EKOTIZIMI</span>
            <span className="text-[10px] text-slate-400 block">Raqamli Ta’lim va Raqamli Salomatlik Markazi</span>
            <span className="text-[10px] text-amber-400 font-bold block mt-1">Sana: {new Date().toLocaleDateString('uz-UZ')}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handlePrint}
          className="flex-1 py-3 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xs hover:bg-amber-400 transition flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Chop Etish / PDF Yuklash
        </button>
      </div>
    </div>
  );
};
