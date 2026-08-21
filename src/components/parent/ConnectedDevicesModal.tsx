import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Laptop,
  Tablet,
  CheckCircle2,
  ShieldCheck,
  X,
  Clock,
  Battery,
  AlertCircle,
  LogOut,
  RefreshCw,
  Info,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AuthorizedDevice } from '../../types';

interface ConnectedDevicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeChildId?: string;
}

export const ConnectedDevicesModal: React.FC<ConnectedDevicesModalProps> = ({
  isOpen,
  onClose,
  activeChildId,
}) => {
  const { activeChild, isDemoMode, fetchAuthorizedDevices, disconnectDevice, addAuditLog } = useApp();
  const [devices, setDevices] = useState<AuthorizedDevice[]>([]);
  const [loading, setLoading] = useState(true);
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null);

  // Strict client-side verification rule (Do not trust blindly)
  const filterStrictAuthorizedDevices = useCallback(
    (rawDevices: AuthorizedDevice[]): AuthorizedDevice[] => {
      return rawDevices.filter((d) => {
        const isAuth = d.authorized === true;
        const isApproved = d.approvedByParent === true;
        const isVerified = d.pairingStatus === 'verified';
        const isConnected = d.connectionStatus === 'connected';
        const isChildMatch = activeChildId ? d.childId === activeChildId : true;

        return isAuth && isApproved && isVerified && isConnected && isChildMatch;
      });
    },
    [activeChildId]
  );

  // Fetch authorized devices directly from secure backend
  const loadAuthorizedDevices = useCallback(async () => {
    setLoading(true);
    try {
      const targetChildId = activeChildId || activeChild?.id;
      const fetched = await fetchAuthorizedDevices(targetChildId);
      const strictlyVerified = filterStrictAuthorizedDevices(fetched);
      setDevices(strictlyVerified);
    } catch {
      // Fallback
      setDevices([]);
    } finally {
      setLoading(false);
    }
  }, [activeChildId, activeChild?.id, fetchAuthorizedDevices, filterStrictAuthorizedDevices]);

  // Load when opened
  useEffect(() => {
    if (isOpen) {
      loadAuthorizedDevices();
    }
  }, [isOpen, loadAuthorizedDevices]);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle Disconnect
  const handleDisconnect = async (deviceId: string, deviceName: string) => {
    if (!window.confirm(`Haqiqatan ham "${deviceName}" qurilmasini hisobdan uzmoqchimisiz?`)) {
      return;
    }
    setDisconnectingId(deviceId);
    try {
      await disconnectDevice(deviceId);
      setDevices((prev) => prev.filter((d) => d.deviceId !== deviceId));
      addAuditLog('DEVICE_DISCONNECTED_BY_PARENT', `Qurilma uzildi: ${deviceName}`);
    } finally {
      setDisconnectingId(null);
    }
  };

  const getDeviceIcon = (deviceType: string, platform?: string) => {
    const type = (deviceType || '').toUpperCase();
    const plat = (platform || '').toUpperCase();

    if (type === 'WINDOWS' || type === 'MACOS' || plat.includes('WIN') || plat.includes('MAC')) {
      return <Laptop className="w-5 h-5 text-cyan-400" />;
    }
    if (type === 'TABLET' || plat.includes('IPAD') || plat.includes('TAB')) {
      return <Tablet className="w-5 h-5 text-indigo-400" />;
    }
    return <Smartphone className="w-5 h-5 text-emerald-400" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="connected-devices-modal-overlay"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-md transition-opacity"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Modal Container: Compact & Mobile Bottom Sheet */}
          <motion.div
            id="connected-devices-modal-card"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full sm:max-w-md bg-[#0A0F24] border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 pb-4 border-b border-slate-800/80 relative">
              {/* Mobile Drag Indicator Bar */}
              <div className="w-12 h-1 rounded-full bg-slate-700/60 mx-auto mb-3 sm:hidden" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 id="modal-title" className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
                    <span>Ulangan qurilmalar</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Faqat siz ruxsat bergan va hisobingizga tasdiqlangan qurilmalar ko‘rsatiladi.
                  </p>
                </div>

                <button
                  id="close-connected-devices-modal-btn"
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition shrink-0"
                  aria-label="Yopish"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Device Cards or No Devices State */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
              {loading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
                  <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
                  <p className="text-xs font-semibold">Qurilmalar tekshirilmoqda...</p>
                </div>
              ) : devices.length > 0 ? (
                <div className="space-y-3">
                  {devices.map((dev) => (
                    <div
                      key={dev.deviceId}
                      id={`connected-device-${dev.deviceId}`}
                      className="p-4 rounded-2xl bg-[#0F1738] border border-slate-800/90 hover:border-slate-700 transition space-y-2.5"
                    >
                      {/* Device Title & Type */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center shrink-0">
                            {getDeviceIcon(dev.deviceType, dev.platform)}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h3 className="text-sm font-black text-white">{dev.deviceName}</h3>
                              {dev.isDemo && isDemoMode && (
                                <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                                  DEMO
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400">{dev.model || dev.platform}</p>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold shrink-0">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>Ulangan</span>
                        </div>
                      </div>

                      {/* Device Meta Info (Last Seen & Permission) */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60 text-xs">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-slate-400">Oxirgi faollik:</span>
                          <span className="font-semibold text-slate-200">{dev.lastSeen || 'Hozir'}</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-300 justify-end">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="text-slate-400">Ruxsat:</span>
                          <span className="font-bold text-emerald-300">Tasdiqlangan</span>
                        </div>
                      </div>

                      {/* Optional Battery & Disconnect Actions */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/40 text-[11px]">
                        {typeof dev.batteryLevel === 'number' ? (
                          <div className="flex items-center gap-1 text-slate-400 font-mono">
                            <Battery className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{dev.batteryLevel}%</span>
                          </div>
                        ) : (
                          <span />
                        )}

                        <button
                          onClick={() => handleDisconnect(dev.deviceId, dev.deviceName)}
                          disabled={disconnectingId === dev.deviceId}
                          className="text-[11px] font-semibold text-rose-400/80 hover:text-rose-300 hover:underline flex items-center gap-1 transition"
                        >
                          <LogOut className="w-3 h-3" />
                          <span>{disconnectingId === dev.deviceId ? 'Uzilmoqda...' : 'Ruxsatni bekor qilish'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* NO DEVICES STATE (Strict Empty State) */
                <div id="no-devices-state" className="py-10 px-4 text-center space-y-4">
                  <div className="w-14 h-14 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500 shadow-inner">
                    <Smartphone className="w-7 h-7 text-slate-400" />
                  </div>
                  <div className="space-y-1.5 max-w-xs mx-auto">
                    <h3 className="text-base font-black text-white">Ulangan qurilma topilmadi</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Bu hisobda hozircha ruxsat berilgan qurilma mavjud emas.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer: Simple Back Button (No auto-pair or random discovery) */}
            <div className="p-4 sm:p-5 border-t border-slate-800/80 bg-[#070B1B]">
              <button
                id="back-from-connected-devices-btn"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-white font-bold text-xs transition border border-slate-700/80 flex items-center justify-center gap-2 active:scale-98"
              >
                <span>Orqaga</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
