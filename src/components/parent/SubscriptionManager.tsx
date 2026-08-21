import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { Check, Lock, Zap, Star, AlertTriangle, ShieldCheck, Crown, Shield, Infinity } from 'lucide-react';

export const SubscriptionManager: React.FC = () => {
  const { parentProfile } = useApp();
  const sub = parentProfile?.subscription;
  const currentPlan = sub?.plan || 'FREE';
  
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  
  const handleUpgrade = async (plan: string) => {
    setIsProcessing(plan);
    try {
      const res = await fetch('/api/subscription/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan })
      });
      const data = await res.json();
      if (data.success) {
        window.location.reload();
      } else {
        alert("Xatolik yuz berdi");
      }
    } catch {
      alert("Tarmoq xatosi");
    } finally {
      setIsProcessing(null);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mt-8">
        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">Choose your plan</h1>
        <p className="text-lg text-slate-400">Oilaviy raqamli xavfsizlik uchun o‘zingizga mos tarifni tanlang.</p>
      </div>
      
      {/* Current Plan & Usage Dashboard */}
      {sub && (
      <div className="p-8 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-8 border-b border-slate-800/80 gap-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Mening Obunam (My Subscription)</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">Status: <strong className="text-emerald-400 font-bold uppercase tracking-wider">{sub.status}</strong></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
              <span className="text-sm text-slate-400">Keyingi to'lov: <strong>{new Date(sub.expiresAt).toLocaleDateString()}</strong></span>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
            <div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Joriy Tarif</div>
              <div className="text-2xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                {currentPlan.replace('_', ' ')}
              </div>
            </div>
            {currentPlan === 'STANDARD' && <div className="text-lg text-slate-400 font-bold">$4.99/oy</div>}
            {currentPlan === 'PRO' && <div className="text-lg text-slate-400 font-bold">$9.99/oy</div>}
            {currentPlan === 'PRO_MAX' && <div className="text-lg text-slate-400 font-bold">$29.99/oy</div>}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-6">Sizning resurslaringiz (Your Usage)</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <UsageCard label="Farzandlar" used={sub.usage.children} total={sub.limits.children} />
          <UsageCard label="Qurilmalar" used={sub.usage.devices} total={sub.limits.devices} />
          <UsageCard label="AI Insights" used={sub.usage.aiInsights} total={sub.limits.aiInsights} />
          <UsageCard label="Automations" used={sub.usage.automations} total={sub.limits.automations} />
          <UsageCard label="Custom Rules" used={sub.usage.customRules} total={sub.limits.customRules} />
          <UsageCard label="Reports" used={sub.usage.familyReports} total={sub.limits.familyReports} />
        </div>
      </div>
      )}

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        
        {/* STANDARD */}
        <div className={`p-8 rounded-3xl border transition flex flex-col ${currentPlan === 'STANDARD' ? 'bg-blue-900/10 border-blue-500 shadow-[0_0_40px_-15px_rgba(59,130,246,0.3)]' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}>
          <div className="mb-6">
            <h3 className="text-2xl font-black text-white mb-2">STANDARD</h3>
            <p className="text-sm text-slate-400 h-10">Boshlang‘ich premium himoya</p>
            <div className="text-4xl font-black text-white mt-4 flex items-end gap-1">
              $4.99 <span className="text-lg text-slate-500 font-medium pb-1">/ month</span>
            </div>
          </div>
          
          <button 
            onClick={() => handleUpgrade('STANDARD')}
            disabled={currentPlan === 'STANDARD' || isProcessing !== null}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition mb-8 ${currentPlan === 'STANDARD' ? 'bg-blue-500/10 text-blue-400 cursor-not-allowed border border-blue-500/20' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
          >
            {isProcessing === 'STANDARD' ? 'Kuting...' : currentPlan === 'STANDARD' ? 'JORIY TARIF' : 'STANDARDNI SOTIB OLISH'}
          </button>

          <div className="space-y-4 flex-1">
            <FeatureItem text="2 ta farzand" />
            <FeatureItem text="3 ta qurilma" />
            <FeatureItem text="5 ta custom rule" />
            <FeatureItem text="3 ta automation" />
            <FeatureItem text="10 ta AI Insight / oy" />
            <FeatureItem text="10 ta Family Report / oy" />
            <FeatureItem text="Basic Screen Time" />
            <FeatureItem text="Basic App Control" />
            <FeatureItem text="Weekly Reports" />
            <FeatureItem text="Basic Alerts" />
            <FeatureItem text="PIN Device Pairing" />
          </div>
        </div>

        {/* PRO */}
        <div className={`p-8 rounded-3xl border-2 transition flex flex-col relative ${currentPlan === 'PRO' ? 'bg-cyan-900/10 border-cyan-400 shadow-[0_0_50px_-15px_rgba(34,211,238,0.4)]' : 'bg-slate-900/80 border-cyan-500/40 shadow-2xl'}`}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-black uppercase tracking-widest shadow-lg whitespace-nowrap">
            MOST POPULAR
          </div>
          <div className="mb-6 pt-2">
            <h3 className="text-2xl font-black text-cyan-400 flex items-center gap-2">PRO <Star className="w-6 h-6 fill-cyan-400" /></h3>
            <p className="text-sm text-slate-400 h-10">Eng mashhur tarif</p>
            <div className="text-4xl font-black text-white mt-4 flex items-end gap-1">
              $9.99 <span className="text-lg text-slate-500 font-medium pb-1">/ month</span>
            </div>
          </div>

          <button 
            onClick={() => handleUpgrade('PRO')}
            disabled={currentPlan === 'PRO' || isProcessing !== null}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition mb-8 shadow-xl ${currentPlan === 'PRO' ? 'bg-cyan-500/10 text-cyan-400 cursor-not-allowed border border-cyan-500/20' : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white'}`}
          >
            {isProcessing === 'PRO' ? 'Kuting...' : currentPlan === 'PRO' ? 'JORIY TARIF' : 'PRO NI SOTIB OLISH'}
          </button>

          <div className="space-y-4 flex-1">
            <FeatureItem text="5 ta farzand" />
            <FeatureItem text="10 ta qurilma" />
            <FeatureItem text="25 ta custom rule" />
            <FeatureItem text="15 ta automation" />
            <FeatureItem text="100 ta AI Insight / oy" />
            <FeatureItem text="20 ta Advanced Report / oy" />
            <FeatureItem text="50 ta Family Report / oy" />
            <FeatureItem text="Advanced Screen Time" />
            <FeatureItem text="Advanced App Control" />
            <FeatureItem text="Smart Alerts" />
            <FeatureItem text="AI Family Insights" highlighted />
            <FeatureItem text="Smart Usage Analysis" highlighted />
            <FeatureItem text="Priority Support" />
          </div>
        </div>

        {/* PRO MAX */}
        <div className={`p-8 rounded-3xl border transition flex flex-col relative ${currentPlan === 'PRO_MAX' ? 'bg-purple-900/10 border-purple-500 shadow-[0_0_50px_-15px_rgba(168,85,247,0.4)]' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-slate-800 text-purple-400 border border-purple-500/30 text-[11px] font-black uppercase tracking-widest shadow-lg">
            ULTIMATE
          </div>
          <div className="mb-6 pt-2">
            <h3 className="text-2xl font-black text-purple-400 flex items-center gap-2">PRO MAX <Crown className="w-6 h-6 fill-purple-400/20" /></h3>
            <p className="text-sm text-slate-400 h-10">Eng kuchli premium tajriba</p>
            <div className="text-4xl font-black text-white mt-4 flex items-end gap-1">
              $29.99 <span className="text-lg text-slate-500 font-medium pb-1">/ month</span>
            </div>
          </div>

          <button 
            onClick={() => handleUpgrade('PRO_MAX')}
            disabled={currentPlan === 'PRO_MAX' || isProcessing !== null}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition mb-8 ${currentPlan === 'PRO_MAX' ? 'bg-purple-500/10 text-purple-400 cursor-not-allowed border border-purple-500/20' : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'}`}
          >
            {isProcessing === 'PRO_MAX' ? 'Kuting...' : currentPlan === 'PRO_MAX' ? 'JORIY TARIF' : 'PRO MAX NI SOTIB OLISH'}
          </button>

          <div className="space-y-4 flex-1">
            <FeatureItem text="15 ta farzand" />
            <FeatureItem text="30 ta qurilma" />
            <FeatureItem text="100 ta custom rule" />
            <FeatureItem text="50 ta automation" />
            <FeatureItem text="500 ta AI Insight / oy" />
            <FeatureItem text="100 ta Advanced Report / oy" />
            <FeatureItem text="Unlimited Family Reports" />
            <FeatureItem text="AI Guardian" highlighted color="purple" />
            <FeatureItem text="Premium Analytics" highlighted color="purple" />
            <FeatureItem text="Advanced Security Alerts" />
            <FeatureItem text="Multi-Parent Management" />
            <FeatureItem text="Smart Automation" />
            <FeatureItem text="Early Access & Beta Features" />
            <FeatureItem text="VIP Support" />
          </div>
        </div>
      </div>
      
      {/* Comparison Table */}
      <div className="mt-20">
        <h2 className="text-3xl font-black text-white text-center mb-10">Tariflar Solishtirmasi</h2>
        <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80">
                <th className="p-6 text-sm font-bold text-slate-400 w-1/4">Imkoniyatlar</th>
                <th className="p-6 text-base font-bold text-white text-center">Free</th>
                <th className="p-6 text-base font-bold text-white text-center">Standard</th>
                <th className="p-6 text-base font-bold text-cyan-400 text-center">Pro</th>
                <th className="p-6 text-base font-bold text-purple-400 text-center">Pro Max</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <ComparisonRow label="Narxi (oyiga)" free="$0" std="$4.99" pro="$9.99" max="$29.99" />
              <ComparisonRow label="Farzandlar" free="1" std="2" pro="5" max="15" />
              <ComparisonRow label="Qurilmalar" free="1" std="3" pro="10" max="30" />
              <ComparisonRow label="AI Insights / oy" free="3" std="10" pro="100" max="500" />
              <ComparisonRow label="Custom Rules" free="2" std="5" pro="25" max="100" />
              <ComparisonRow label="Automations" free="1" std="3" pro="15" max="50" />
              <ComparisonRow label="Family Reports" free="2" std="10" pro="50" max="Unlimited" />
              <ComparisonRow label="Advanced Reports" free="—" std="—" pro="20" max="100" />
              <ComparisonRow label="AI Family Insights" free="—" std="—" pro="✓" max="✓" />
              <ComparisonRow label="Smart Alerts" free="—" std="—" pro="✓" max="✓" />
              <ComparisonRow label="AI Guardian" free="—" std="—" pro="—" max="✓" />
              <ComparisonRow label="Premium Analytics" free="—" std="—" pro="—" max="✓" />
              <ComparisonRow label="Multi-Parent" free="—" std="—" pro="—" max="✓" />
              <ComparisonRow label="VIP Support" free="—" std="—" pro="—" max="✓" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const UsageCard: React.FC<{ label: string, used: number, total: number | 'UNLIMITED' }> = ({ label, used, total }) => {
  const isUnlimited = total === 'UNLIMITED';
  const pct = isUnlimited ? 0 : Math.min(100, Math.round((used / (total as number)) * 100));
  return (
    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between h-28 hover:border-slate-700 transition">
      <div className="text-xs font-semibold text-slate-400 mb-1">{label}</div>
      <div className="flex items-end gap-2 mb-3">
        <span className="text-2xl font-black text-white">{used}</span>
        <span className="text-sm font-bold text-slate-500 mb-1">
          / {isUnlimited ? <Infinity className="w-4 h-4 inline" /> : total}
        </span>
      </div>
      {!isUnlimited && (
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-auto">
          <div className={`h-full rounded-full ${pct > 90 ? 'bg-rose-500' : 'bg-cyan-500'}`} style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
};

const FeatureItem: React.FC<{ text: string, highlighted?: boolean, color?: 'cyan' | 'purple' }> = ({ text, highlighted, color = 'cyan' }) => (
  <div className="flex items-start gap-3">
    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${highlighted ? (color === 'purple' ? 'text-purple-400' : 'text-cyan-400') : 'text-emerald-500'}`} />
    <span className={`text-sm ${highlighted ? 'font-bold text-white' : 'font-medium text-slate-300'}`}>{text}</span>
  </div>
);

const ComparisonRow: React.FC<{ label: string, free: string, std: string, pro: string, max: string }> = ({ label, free, std, pro, max }) => {
  const renderCell = (val: string, color?: string) => {
    if (val === '✓') return <Check className={`w-5 h-5 mx-auto ${color || 'text-emerald-500'}`} />;
    if (val === '—') return <span className="text-slate-600">—</span>;
    return <span className={`font-medium ${color || 'text-slate-300'}`}>{val}</span>;
  };

  return (
    <tr className="hover:bg-slate-800/30 transition">
      <td className="p-4 pl-6 text-sm font-medium text-slate-300">{label}</td>
      <td className="p-4 text-center">{renderCell(free)}</td>
      <td className="p-4 text-center">{renderCell(std)}</td>
      <td className="p-4 text-center bg-cyan-950/10">{renderCell(pro, 'text-cyan-400')}</td>
      <td className="p-4 text-center bg-purple-950/10">{renderCell(max, 'text-purple-400')}</td>
    </tr>
  );
};
