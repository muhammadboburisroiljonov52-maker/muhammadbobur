import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Download,
  Calendar,
  CheckCircle2,
  Sparkles,
  Printer,
  FileSpreadsheet,
  FileCode,
} from 'lucide-react';

export const FamilyReportGenerator: React.FC = () => {
  const { activeChild, addAuditLog, addNotification } = useApp();
  const [reportType, setReportType] = useState<'DAILY' | 'WEEKLY' | 'MONTHLY'>('WEEKLY');
  const [isExporting, setIsExporting] = useState(false);
  const [exportedFormat, setExportedFormat] = useState<string | null>(null);

  const handleExport = (format: 'PDF' | 'CSV' | 'JSON') => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportedFormat(format);
      addAuditLog('REPORT_EXPORTED', `${activeChild.name} uchun ${reportType} hisoboti ${format} formatida eksport qilindi.`);
      addNotification('Hisobot tayyor', `${reportType} hisoboti ${format} formatida muvaffaqiyatli yuklab olindi.`, 'SUCCESS');
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">Family Activity Report Generator</h1>
              <p className="text-xs text-slate-400 mt-1">
                {activeChild.name} uchun rasmiy hisobotlarni tayyorlash va PDF, CSV, JSON formatlarida eksport qilish.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/60 p-1.5 rounded-2xl border border-slate-700">
          {(['DAILY', 'WEEKLY', 'MONTHLY'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setReportType(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                reportType === type
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type === 'DAILY' ? 'Kunlik' : type === 'WEEKLY' ? 'Haftalik' : 'Oylik'}
            </button>
          ))}
        </div>
      </div>

      {/* Report Preview Card */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">RASMIY OILAVIY HISOBOT</span>
            <h3 className="text-lg font-black text-white mt-0.5">
              {activeChild.name} — {reportType === 'DAILY' ? 'Bugungi' : reportType === 'WEEKLY' ? 'Bu haftadagi' : 'Bu oylik'} Raqamli Salomatlik Hisoboti
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Generatsiya vaqti: Hozirgina</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-bold">O'rtacha Ekran Vaqti</span>
            <div className="text-xl font-black text-white">3 soat 12 daqiqa</div>
            <div className="text-[11px] text-emerald-400">O'tgan haftaga nisbatan -15%</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-bold">Ta'lim Faoliyati</span>
            <div className="text-xl font-black text-white">1 soat 45 daqiqa</div>
            <div className="text-[11px] text-blue-400">+24% o'sish</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-bold">O'rnatilgan Ilovalar</span>
            <div className="text-xl font-black text-white">2 ta yangi</div>
            <div className="text-[11px] text-indigo-400">100% Xavfsiz/Ta'lim</div>
          </div>
        </div>

        {/* Export Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
          <span className="text-xs font-bold text-slate-300 mr-2">Eksport qilish:</span>
          <button
            onClick={() => handleExport('PDF')}
            disabled={isExporting}
            className="px-4 py-2.5 rounded-2xl bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/30 font-bold text-xs flex items-center gap-2 transition"
          >
            <Printer className="w-4 h-4" />
            <span>PDF Hujjat sifatida</span>
          </button>

          <button
            onClick={() => handleExport('CSV')}
            disabled={isExporting}
            className="px-4 py-2.5 rounded-2xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 font-bold text-xs flex items-center gap-2 transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>CSV Jadval</span>
          </button>

          <button
            onClick={() => handleExport('JSON')}
            disabled={isExporting}
            className="px-4 py-2.5 rounded-2xl bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30 font-bold text-xs flex items-center gap-2 transition"
          >
            <FileCode className="w-4 h-4" />
            <span>JSON Ma'lumot</span>
          </button>
        </div>

        {exportedFormat && (
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Hisobot muvaffaqiyatli <strong>{exportedFormat}</strong> formatida yuklab olindi.</span>
          </div>
        )}
      </div>
    </div>
  );
};
