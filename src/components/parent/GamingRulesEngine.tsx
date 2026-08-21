import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GamingRules } from '../../types';
import {
  ShieldAlert,
  Clock,
  Save,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Moon,
  Sparkles,
  Lock,
} from 'lucide-react';

export const GamingRulesEngine: React.FC = () => {
  const { gamingRules, updateGamingRules, activeChild } = useApp();

  const [formRules, setFormRules] = useState<GamingRules>({ ...gamingRules });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    updateGamingRules(formRules);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleResetDefaults = () => {
    const defaults: GamingRules = {
      id: gamingRules.id || 'rules_default',
      childId: activeChild.id,
      dailyGamingLimitMinutes: 60,
      weeklyGamingLimitMinutes: 360,
      warningThresholdMinutes: 45,
      finalWarningThresholdMinutes: 55,
      restrictedAfterMinutes: 60,
      allowStudyBonusTime: true,
      bonusMinutesPerStudyHour: 15,
      bedtimeLockStart: '22:00',
      bedtimeLockEnd: '07:00',
      blockedCategories: ['Gambling', 'Excessive Violence', 'Adult Content'],
      appSpecificLimits: {
        'PUBG Mobile': 30,
        'Brawl Stars': 30,
        'Roblox': 40,
        'TikTok': 20,
      },
    };
    setFormRules(defaults);
    updateGamingRules(defaults);
    setSavedSuccess(true);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 p-0.5 shadow-lg shadow-rose-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-black text-white">O‘yin Qoidalari & Cheklov Dvigateli</h1>
            <p className="text-xs text-slate-400">
              {activeChild.name} uchun avtomatik ogohlantirish va bloklash parametrlari
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetDefaults}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Standart (45m/55m/60m)</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
          >
            <Save className="w-4 h-4" />
            <span>Saqlash</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Yangi o‘yin qoidalari muvaffaqiyatli saqlandi va barcha ulangan qurilmalarga sinxronlandi!</span>
        </div>
      )}

      {/* 3-Tier Threshold Sliders */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <h3 className="font-extrabold text-white text-base flex items-center gap-2">
          <Sliders className="w-5 h-5 text-blue-400" />
          <span>3 Bosqichli Ogohlantirish va Cheklov Zanjiri</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Tier 1: Initial Warning */}
          <div className="p-5 rounded-2xl bg-yellow-950/20 border border-yellow-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-yellow-300">1-BOSQICH (Ogohlantirish)</span>
              <span className="font-black text-lg text-yellow-400">{formRules.warningThresholdMinutes} daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Ushbu vaqtga yetganda ekranda muloyim xabarnoma paydo bo‘ladi va darsga o‘tish taklif qilinadi.
            </p>
            <input
              type="range"
              min={20}
              max={60}
              step={5}
              value={formRules.warningThresholdMinutes ?? 45}
              onChange={(e) =>
                setFormRules({ ...formRules, warningThresholdMinutes: Number(e.target.value) })
              }
              className="w-full accent-yellow-400 cursor-pointer"
            />
          </div>

          {/* Tier 2: Final Warning */}
          <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300">2-BOSQICH (Oxirgi Ogohlantirish)</span>
              <span className="font-black text-lg text-amber-400">{formRules.finalWarningThresholdMinutes} daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-400">
              O‘yin vaqti tugashiga 5-10 daqiqa qolganda qat’iy ogohlantirish beriladi.
            </p>
            <input
              type="range"
              min={(formRules.warningThresholdMinutes ?? 45) + 5}
              max={(formRules.dailyGamingLimitMinutes ?? 60) - 1}
              step={1}
              value={formRules.finalWarningThresholdMinutes ?? 55}
              onChange={(e) =>
                setFormRules({ ...formRules, finalWarningThresholdMinutes: Number(e.target.value) })
              }
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Tier 3: Strict Limit */}
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-300">3-BOSQICH (To‘liq Cheklov)</span>
              <span className="font-black text-lg text-rose-400">{formRules.dailyGamingLimitMinutes} daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Kunlik o‘yin vaqti to‘lganda o‘yin ilovalari vaqtincha bloklanadi.
            </p>
            <input
              type="range"
              min={30}
              max={120}
              step={5}
              value={formRules.dailyGamingLimitMinutes ?? 60}
              onChange={(e) =>
                setFormRules({ ...formRules, dailyGamingLimitMinutes: Number(e.target.value) })
              }
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Per-App Limits */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-white text-base">Alohida Ilovalar bo‘yicha Cheklovlar (daqiqa)</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(formRules.appSpecificLimits).map(([appName, limit]) => (
            <div key={appName} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">{appName}</span>
                <span className="text-xs font-black text-amber-400">{limit}m</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={limit}
                onChange={(e) =>
                  setFormRules({
                    ...formRules,
                    appSpecificLimits: {
                      ...formRules.appSpecificLimits,
                      [appName]: Number(e.target.value),
                    },
                  })
                }
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bedtime Lock & Study Bonus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bedtime Lock */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Moon className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-white text-base">Tungi Uyqu Rejimi (Bedtime)</h3>
          </div>

          <p className="text-xs text-slate-400">
            Belgilangan soatlarda qurilma avtomatik ravishda barcha o‘yin va ko‘ngilochar ilovalarni yopadi.
          </p>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex-1 space-y-1">
              <label className="text-slate-400 font-bold">Boshlanish vaqti:</label>
              <input
                type="time"
                value={formRules.bedtimeLockStart ?? '22:00'}
                onChange={(e) => setFormRules({ ...formRules, bedtimeLockStart: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-white font-bold"
              />
            </div>

            <div className="flex-1 space-y-1">
              <label className="text-slate-400 font-bold">Tugash vaqti:</label>
              <input
                type="time"
                value={formRules.bedtimeLockEnd ?? '07:00'}
                onChange={(e) => setFormRules({ ...formRules, bedtimeLockEnd: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-white font-bold"
              />
            </div>
          </div>
        </div>

        {/* Study Incentive Bonus */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-white text-base">Ta’lim Rag‘bati (Bonus Vaqt)</h3>
          </div>

          <p className="text-xs text-slate-400">
            Bola 1 soat foydali ta’lim (Python, Matematika, Ingliz tili) bilan shug‘ullanganda, qo‘shimcha o‘yin daqiqasi qo‘shilsinmi?
          </p>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-850 border border-slate-800">
            <span className="text-xs font-bold text-slate-200">Rag‘batlantirishni yoqish</span>
            <input
              type="checkbox"
              checked={formRules.allowStudyBonusTime}
              onChange={(e) => setFormRules({ ...formRules, allowStudyBonusTime: e.target.checked })}
              className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
            />
          </div>

          {formRules.allowStudyBonusTime && (
            <div className="text-xs space-y-1">
              <label className="text-slate-400 font-bold">1 soat ta’lim uchun bonus o‘yin vaqti:</label>
              <select
                value={formRules.bonusMinutesPerStudyHour}
                onChange={(e) =>
                  setFormRules({ ...formRules, bonusMinutesPerStudyHour: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-white font-bold"
              >
                <option value={10}>+10 daqiqa</option>
                <option value={15}>+15 daqiqa (Tavsiya)</option>
                <option value={20}>+20 daqiqa</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Unlimited Custom Automation Rules Builder */}
      <CustomAutomationRulesBuilder />
    </div>
  );
};

// Component for creating infinite custom rules
const CustomAutomationRulesBuilder: React.FC = () => {
  const { addNotification, addAuditLog } = useApp();
  const [customRules, setCustomRules] = useState([
    { id: 'cr1', name: 'A’lo baxolar bonusi', condition: 'Dars bahosi 90% dan yuqori bo‘lsa', action: '+30 daqiqa o‘yin vaqti qo‘shilsin', active: true },
    { id: 'cr2', name: 'Maktab rejimida bloklash', condition: 'Soat 08:00 - 13:00 oralig‘ida bo‘lsa', action: 'Barcha o‘yin va ijtimoiy tarmoqlar qulflansin', active: true },
    { id: 'cr3', name: 'Shubhali SMS blokatori', condition: 'Notanish SMS yoki kiber-xavf aniqlansa', action: 'Ota-onaga SOS yuborilsin va kontakt bloklansin', active: true },
  ]);

  const [newRuleName, setNewRuleName] = useState('');
  const [newCondition, setNewCondition] = useState('');
  const [newAction, setNewAction] = useState('');

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim() || !newCondition.trim() || !newAction.trim()) return;

    const newRule = {
      id: `rule_${Date.now()}`,
      name: newRuleName.trim(),
      condition: newCondition.trim(),
      action: newAction.trim(),
      active: true,
    };

    setCustomRules([...customRules, newRule]);
    setNewRuleName('');
    setNewCondition('');
    setNewAction('');
    addNotification('Yangi Qoida Yaratildi', `Qoida "${newRule.name}" muvaffaqiyatli saqlandi.`, 'SUCCESS');
    addAuditLog('AUTOMATION_RULE_CREATED', `Yangi avtomatik qoida: ${newRule.name}`);
  };

  const toggleRuleActive = (id: string) => {
    setCustomRules(customRules.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const deleteRule = (id: string) => {
    setCustomRules(customRules.filter(r => r.id !== id));
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-black text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Cheksiz Avtomatik Qoidalar Dvigateli (Custom IF-THEN Rules Engine)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            O‘zingiz xohlagan soniyalik shartlar va harakatlar zanjirini yarating.
          </p>
        </div>
      </div>

      {/* New Rule Form */}
      <form onSubmit={handleAddRule} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <input
          type="text"
          placeholder="Qoida nomi (masalan: Yakshanba bonusi)"
          value={newRuleName}
          onChange={(e) => setNewRuleName(e.target.value)}
          className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
        />
        <input
          type="text"
          placeholder="SHART (IF: masalan: Soat 20:00 bo'lsa)"
          value={newCondition}
          onChange={(e) => setNewCondition(e.target.value)}
          className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="HARAKAT (THEN: Ekran qulflansin)"
            value={newAction}
            onChange={(e) => setNewAction(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            className="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shrink-0 transition"
          >
            + Qo‘shish
          </button>
        </div>
      </form>

      {/* Existing Rules List */}
      <div className="space-y-2 pt-2">
        {customRules.map((rule) => (
          <div key={rule.id} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white">{rule.name}</span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${rule.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'}`}>
                  {rule.active ? 'FAOL' : 'O‘CHIRILGAN'}
                </span>
              </div>
              <p className="text-slate-400">
                <strong>SHART:</strong> {rule.condition} ➔ <strong>HARAKAT:</strong> {rule.action}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                type="checkbox"
                checked={rule.active}
                onChange={() => toggleRuleActive(rule.id)}
                className="w-4 h-4 accent-amber-500 cursor-pointer"
              />
              <button
                onClick={() => deleteRule(rule.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
