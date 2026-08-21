import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { Shield, Check, Lock, Zap, Star, X, ChevronRight, Crown } from 'lucide-react';

export const UpgradeModal: React.FC = () => {
  const { isUpgradeModalOpen, closeUpgradeModal, upgradeModalFeature, parentProfile } = useApp();

  if (!isUpgradeModalOpen) return null;
  
  const currentPlan = parentProfile?.subscription?.plan || 'FREE';
  const limits = parentProfile?.subscription?.limits;
  const usage = parentProfile?.subscription?.usage;
  
  // Parse feature logic
  const feature = upgradeModalFeature || '';
  const isChildrenLimit = feature.toLowerCase().includes('farzand');
  const isDeviceLimit = feature.toLowerCase().includes('qurilma');
  const isAILimit = feature.toLowerCase().includes('ai');
  const isLimit = isChildrenLimit || isDeviceLimit || isAILimit;

  const renderLimitDetails = () => {
    if (!limits || !usage) return null;
    
    if (isChildrenLimit) {
      return (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-700/50">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Farzandlar ({currentPlan}):</span>
            <span className="font-bold text-white">{usage.children} / {limits.children}</span>
          </div>
          <p className="text-xs text-rose-400 mb-4">Siz joriy tarifizdagi maksimal farzandlar soniga yetdingiz.</p>
          <div className="bg-cyan-950/30 p-3 rounded-lg border border-cyan-500/20">
            <p className="text-xs text-cyan-300 font-medium">PRO'ga o'tsangiz <strong>5 tagacha</strong>, PRO MAX'da esa <strong>15 tagacha</strong> farzand qo'shishingiz mumkin.</p>
          </div>
        </div>
      );
    }
    
    if (isDeviceLimit) {
      return (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-700/50">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Qurilmalar ({currentPlan}):</span>
            <span className="font-bold text-white">{usage.devices} / {limits.devices}</span>
          </div>
          <p className="text-xs text-rose-400 mb-4">Siz joriy tarifizdagi maksimal qurilmalar soniga yetdingiz.</p>
          <div className="bg-cyan-950/30 p-3 rounded-lg border border-cyan-500/20">
            <p className="text-xs text-cyan-300 font-medium">PRO'ga o'tsangiz <strong>10 tagacha</strong>, PRO MAX'da esa <strong>30 tagacha</strong> qurilma ulashingiz mumkin.</p>
          </div>
        </div>
      );
    }

    // Default for feature locked
    let reqPlan = 'PRO';
    if (feature.toLowerCase().includes('guardian') || feature.toLowerCase().includes('future') || feature.toLowerCase().includes('max')) {
      reqPlan = 'PRO MAX';
    }

    return (
      <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-700/50">
        <p className="text-sm text-slate-300 mb-3">
          Ushbu imkoniyat <strong>{reqPlan}</strong> va undan yuqori tariflarda mavjud.
        </p>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/20">
            <Zap className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-xs text-slate-400 flex-1">Tarifingizni yangilang va oilangiz uchun eng kuchli texnologiyalarni oching.</p>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
      >
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-md bg-[#0A0F1C] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Header Image/Icon Area */}
          <div className="p-6 border-b border-slate-800/60 text-center relative overflow-hidden bg-gradient-to-b from-slate-900 to-[#0A0F1C]">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" />
            <button 
              onClick={closeUpgradeModal}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 text-slate-400 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg ${isLimit ? 'bg-rose-500/20 shadow-rose-500/20' : 'bg-gradient-to-br from-blue-600 to-cyan-600 shadow-cyan-500/20'}`}>
              <Lock className={`w-8 h-8 ${isLimit ? 'text-rose-400' : 'text-white'}`} />
            </div>
            <h2 className="text-xl font-black text-white mb-2">
              {isLimit ? `🔒 ${isChildrenLimit ? 'Farzandlar' : 'Qurilmalar'} limiti tugadi` : `🔒 Premium Funksiya`}
            </h2>
            <p className="text-sm text-slate-400">
              <span className="text-white font-semibold">"{feature}"</span> {isLimit ? 'uchun limitga yetdingiz.' : 'yopiq.'}
            </p>
          </div>

          {/* Body */}
          <div className="p-6">
            {renderLimitDetails()}

            {/* Upgrade CTAs */}
            <div className="space-y-3 mt-6">
              <button 
                onClick={() => {
                  closeUpgradeModal();
                  // Trigger navigation hack via custom event or global variable 
                  // In a real app we would use Context navigation, but since we are inside a portal/modal globally:
                  const el = document.getElementById('btn-nav-subscription');
                  if (el) el.click();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition shadow-lg shadow-cyan-500/20"
              >
                <span>PRO'GA O'TISH</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => {
                  closeUpgradeModal();
                  const el = document.getElementById('btn-nav-subscription');
                  if (el) el.click();
                }}
                className="w-full py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-purple-500/50 hover:bg-purple-500/10 text-slate-300 font-bold flex items-center justify-center gap-2 transition"
              >
                <Crown className="w-4 h-4 text-purple-400" />
                <span>PRO MAX'NI KO'RISH</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
