import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, Award, CheckCircle2, Sparkles, Star } from 'lucide-react';

const SHOP_ITEMS = [
  { id: 'av_1', name: 'Kiber Ritsar Avatar', cost: 100, icon: '🛡️', type: 'AVATAR' },
  { id: 'av_2', name: 'Kosmonavt O‘quvchi Avatar', cost: 150, icon: '👨‍🚀', type: 'AVATAR' },
  { id: 'av_3', name: 'Sehrgar Dasturchi Avatar', cost: 200, icon: '🧙‍♂️', type: 'AVATAR' },
  { id: 'badge_1', name: 'Oltin Mantiq Unvoni', cost: 80, icon: '🎖️', type: 'BADGE' },
  { id: 'theme_1', name: 'Kiberpunk Neon Mavzu', cost: 250, icon: '🌌', type: 'THEME' },
];

export const AvatarShopHub: React.FC = () => {
  const { activeChild, addNotification, setActiveChild } = useApp();
  const [unlocked, setUnlocked] = useState<string[]>(['av_1']);

  const handleBuy = (item: typeof SHOP_ITEMS[0]) => {
    if (activeChild.currentXP < item.cost) {
      addNotification('XP yetarli emas', `Sizda ${item.cost} XP kerak. Ko‘proq dars bajarib XP to‘plang!`, 'WARNING');
      return;
    }

    setUnlocked((prev) => [...prev, item.id]);
    if (item.type === 'AVATAR') {
      setActiveChild({ ...activeChild, avatar: item.icon });
    }
    addNotification('Xarid muvaffaqiyatli!', `"${item.name}" ochildi!`, 'SUCCESS');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white">Gamifikatsiyalangan XP Do‘koni</h2>
            <p className="text-xs text-slate-400">To‘plagan XP lar bilan yangi avatarlar va unvonlarni oching!</p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs">
          Balansingiz: {activeChild.currentXP} XP
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {SHOP_ITEMS.map((item) => {
          const isOwned = unlocked.includes(item.id);
          return (
            <div key={item.id} className="p-5 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-3">
              <span className="text-4xl block">{item.icon}</span>
              <h3 className="text-xs font-black text-white">{item.name}</h3>
              <span className="text-xs font-mono font-extrabold text-amber-400 block">{item.cost} XP</span>

              <button
                disabled={isOwned}
                onClick={() => handleBuy(item)}
                className={`w-full py-2.5 rounded-xl text-xs font-extrabold transition ${
                  isOwned
                    ? 'bg-slate-800 text-emerald-400'
                    : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                }`}
              >
                {isOwned ? 'Sotib Olingan ✅' : 'Sotib Olish'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
