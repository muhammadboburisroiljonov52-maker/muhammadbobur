import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChildProfile } from '../../types';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Trophy,
  Flame,
  Gamepad2,
  BookOpen,
  Clock,
  Check,
  X,
  Shield,
  Smartphone,
  Sparkles,
  AlertTriangle,
  Battery,
} from 'lucide-react';
import { DeviceConnectionModal } from './DeviceConnectionModal';

export const ParentChildrenManager: React.FC = () => {
  const {
    openUpgradeModal,
    childrenList,
    activeChildId,
    setActiveChildId,
    authorizedDevices,
    addChild,
    updateChild,
    deleteChild,
    addAuditLog,
    addNotification,
  } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<ChildProfile | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [childToDelete, setChildToDelete] = useState<{id: string, name: string} | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [pairingChildId, setPairingChildId] = useState<string | null>(null);
  const [isPairingModalOpen, setIsPairingModalOpen] = useState(false);


  // New Child form state
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(12);
  const [newGrade, setNewGrade] = useState(6);
  const [newAvatar, setNewAvatar] = useState('👦');
  const [newInterests, setNewInterests] = useState('Dasturlash, Matematika, Ingliz tili');

  const avatarOptions = ['👦', '👧', '👨‍💻', '👩‍💻', '🚀', '⭐', '🎨', '🧠', '🦉'];

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    
    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      const created = await addChild({
        name: newName.trim(),
        age: Number(newAge),
        grade: Number(newGrade),
        avatar: newAvatar,
        interests: newInterests.split(',').map((s) => s.trim()).filter(Boolean),
      });

      addAuditLog('CHILD_ADDED', `Yangi farzand profili yaratildi: ${created.name} (${created.age} yosh)`);
      addNotification('Yangi farzand qo‘shildi', `${created.name} muvaffaqiyatli ro‘yxatdan o‘tdi.`, 'SUCCESS');
      setIsAddModalOpen(false);
      
      setNewName('');
      setNewAge('');
      setNewGrade('');
      setNewInterests('');
      setNewAvatar('👦');
    } catch (err: any) {
      try {
        const errorData = JSON.parse(err.message);
        if (errorData.code === 'LIMIT_REACHED') {
          setIsAddModalOpen(false);
          openUpgradeModal('Yangi farzand qo‘shish');
        } else {
          setErrorMessage(errorData.message || 'Xatolik yuz berdi');
        }
      } catch {
        setErrorMessage("Noma'lum xatolik yuz berdi");
      }
    } finally {
      setIsSubmitting(false);
    }

  };

  const handleUpdateChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChild || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await updateChild(editingChild);
      addAuditLog('CHILD_UPDATED', `Farzand profili yangilandi: ${editingChild.name}`);
      addNotification('Profil yangilandi', `${editingChild.name} ma’lumotlari saqlandi.`, 'INFO');
      setEditingChild(null);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Profilni saqlashda xatolik yuz berdi');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteChild = (id: string, name: string) => {
    setChildToDelete({ id, name });
    setDeleteModalOpen(true);
  };

  const confirmDeleteChild = async () => {
    if (!childToDelete || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteChild(childToDelete.id);
      addAuditLog('CHILD_DELETED', `Farzand profili o‘chirildi: ${childToDelete.name}`, 'WARNING');
      addNotification('Profil o‘chirildi', `${childToDelete.name} hisobi va uning barcha qurilmalari tizimdan chiqarildi.`, 'WARNING');
      setDeleteModalOpen(false);
      setChildToDelete(null);
    } catch (err: any) {
      addNotification('Xatolik', err.message || 'Farzandni o‘chirishda xatolik yuz berdi.', 'WARNING');
    } finally {
      setIsDeleting(false);
    }
  };


  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Farzandlarim & Oilaviy Profillar</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
              {childrenList.length} nafar farzand
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Farzandlaringizning shaxsiy ma’lumotlari, dars sinfi, qiziqishlari va rivojlanish darajalari
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi Farzand Qo‘shish</span>
        </button>
      </div>

      {/* Children Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {childrenList.map((child) => {
          const isSelected = child.id === activeChildId;
          return (
            <div
              key={child.id}
              className={`p-6 rounded-3xl backdrop-blur-xl border transition-all duration-300 shadow-2xl flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-b from-blue-950/40 via-[#0f172a]/80 to-[#0f172a]/80 border-blue-500/50 shadow-blue-500/10 ring-1 ring-blue-500/30'
                  : 'bg-[#0f172a]/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Top Row: Avatar & Status */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shadow-inner">
                      {child.avatar}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-white text-base">{child.name}</h3>
                      <p className="text-xs text-slate-400">
                        {child.age} yosh • {child.grade}-sinf
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingChild(child)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-blue-400 transition"
                      title="Tahrirlash"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {childrenList.length > 1 && (
                      <button
                        onClick={() => handleDeleteChild(child.id, child.name)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 transition"
                        title="O‘chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Level & XP bar */}
                <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/50 space-y-2 mb-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-bold flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      <span>{child.levelTitle}</span>
                    </span>
                    <span className="font-mono text-cyan-300 font-black">
                      Daraja {child.currentLevel}
                    </span>
                  </div>

                  <div className="w-full bg-slate-900/80 h-2 rounded-full overflow-hidden p-0.5">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (child.currentXP / child.nextLevelXP) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>{child.currentXP} XP</span>
                    <span>{child.nextLevelXP} XP gacha</span>
                  </div>
                </div>

                {/* Daily Metrics */}
                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-850/60 border border-slate-800 flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 block">Bugun o‘yin</span>
                      <span className="font-extrabold text-white">
                        {child.todayStats.gamingMinutes} daqiqa
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-850/60 border border-slate-800 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 block">Bugun ta’lim</span>
                      <span className="font-extrabold text-cyan-300">
                        {child.todayStats.learningMinutes} daqiqa
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interests Tags */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-[11px] text-slate-400 font-bold block">Qiziqishlari:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {child.interests.map((int, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[10px] text-slate-300 border border-slate-700"
                      >
                        {int}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Connected Device Card */}
                {(() => {
                  const childDevice = (authorizedDevices || []).find(
                    (d) => d.childId === child.id && d.connectionStatus === 'connected'
                  );
                  return (
                    <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5 mb-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-bold flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Biriktirilgan Qurilma:</span>
                        </span>
                        {childDevice ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span>Ulangan</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                            Ulanmagan
                          </span>
                        )}
                      </div>

                      {childDevice ? (
                        <div className="p-2.5 rounded-xl bg-slate-850 border border-slate-750 text-xs space-y-1">
                          <div className="flex justify-between font-bold text-white">
                            <span>{childDevice.name}</span>
                            <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1">
                              <Battery className="w-3.5 h-3.5" />
                              {childDevice.batteryLevel || 82}%
                            </span>
                          </div>
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>{childDevice.model} ({childDevice.platform})</span>
                            <span className="text-cyan-300 font-mono">{childDevice.lastSeen || 'Hozir'}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {child.name} uchun hali qurilma ulanmagan. Farzand telefoniga PIN-kod kiriting.
                        </p>
                      )}

                      <button
                        onClick={() => {
                          setPairingChildId(child.id);
                          setIsPairingModalOpen(true);
                        }}
                        className="w-full py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>{childDevice ? 'Qurilmani Almashtirish (PIN)' : '+ Qurilmani Ulash (PIN)'}</span>
                      </button>
                    </div>
                  );
                })()}
              </div>

              {/* Action Button: Set as Active */}
              <button
                onClick={() => setActiveChildId(child.id)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  isSelected
                    ? 'bg-blue-600/30 border border-blue-500/50 text-blue-300 cursor-default'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-4 h-4 text-blue-400" />
                    <span>Hozir Nazorat Xonasida Faol</span>
                  </>
                ) : (
                  <span>Nazorat Xonasiga O‘tkazish</span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Add Child Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#0f172a] border border-blue-500/40 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-white text-base">Yangi Farzand Qo‘shish</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
                {errorMessage}
              </div>
            )}
            <form onSubmit={handleAddChild} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Farzand Ismi:
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Masalan: Sardor"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Yoshi:</label>
                  <input
                    type="number"
                    min="5"
                    max="18"
                    value={newAge}
                    onChange={(e) => setNewAge(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Sinfi:</label>
                  <input
                    type="number"
                    min="1"
                    max="11"
                    value={newGrade}
                    onChange={(e) => setNewGrade(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Avatar tanlang:</label>
                <div className="flex gap-2 flex-wrap">
                  {avatarOptions.map((av) => (
                    <button
                      type="button"
                      key={av}
                      onClick={() => setNewAvatar(av)}
                      className={`text-xl p-2 rounded-xl border transition ${
                        newAvatar === av
                          ? 'bg-blue-600/30 border-blue-500 scale-110'
                          : 'bg-slate-900 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Qiziqishlari (vergul bilan):
                </label>
                <input
                  type="text"
                  value={newInterests}
                  onChange={(e) => setNewInterests(e.target.value)}
                  placeholder="Dasturlash, Kitobxonlik, Robototexnika"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-lg shadow-blue-500/25"
                >
                  {isSubmitting ? 'Qo‘shilmoqda...' : 'Qo‘shish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Child Modal */}
      {editingChild && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#0f172a] border border-slate-700 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-white text-base">Profilni Tahrirlash</h3>
              <button
                onClick={() => setEditingChild(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateChild} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Farzand Ismi:
                </label>
                <input
                  type="text"
                  required
                  value={editingChild?.name ?? ''}
                  onChange={(e) =>
                    setEditingChild(
                      editingChild ? { ...editingChild, name: e.target.value } : null
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Yoshi:</label>
                  <input
                    type="number"
                    value={editingChild?.age ?? ''}
                    onChange={(e) =>
                      setEditingChild(
                        editingChild ? { ...editingChild, age: Number(e.target.value) } : null
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Sinfi:</label>
                  <input
                    type="number"
                    value={editingChild?.grade ?? ''}
                    onChange={(e) =>
                      setEditingChild(
                        editingChild ? { ...editingChild, grade: Number(e.target.value) } : null
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingChild(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-lg shadow-blue-500/25"
                >
                  {isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && childToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => !isDeleting && setDeleteModalOpen(false)} />
          <div className="relative w-full max-w-sm bg-[#0D1428] border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 mb-2">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Farzandni o‘chirish</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Haqiqatan ham <strong className="text-white">"{childToDelete.name}"</strong> profilini o‘chirmoqchimisiz? Unga ulangan barcha qurilmalar ham xavfsiz uziladi va bu amalni bekor qilib bo‘lmaydi.
              </p>
              <div className="flex items-center w-full gap-3 pt-4">
                <button
                  disabled={isDeleting}
                  onClick={() => setDeleteModalOpen(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
                >
                  Bekor qilish
                </button>
                <button
                  disabled={isDeleting}
                  onClick={confirmDeleteChild}
                  className="flex-1 py-3 rounded-xl font-bold text-white bg-rose-600 hover:bg-rose-500 transition disabled:opacity-50"
                >
                  {isDeleting ? 'O‘chirilmoqda...' : 'O‘chirish'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Device Connection Modal */}
      <DeviceConnectionModal
        isOpen={isPairingModalOpen}
        onClose={() => {
          setIsPairingModalOpen(false);
          setPairingChildId(null);
        }}
        defaultChildId={pairingChildId || undefined}
      />
    </div>
  );
};