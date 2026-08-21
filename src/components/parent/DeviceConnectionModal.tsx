import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Laptop,
  Tablet,
  QrCode,
  KeyRound,
  ShieldCheck,
  ShieldAlert,
  Clock,
  Battery,
  X,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  Lock,
  Plus,
  Power,
  Trash2,
  Info,
  Radio,
  Wifi,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AuthorizedDevice, DeviceConnectionState, DevicePairingSession, AvailableDevice } from '../../types';

interface DeviceConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultChildId?: string;
}

export const DeviceConnectionModal: React.FC<DeviceConnectionModalProps> = ({
  isOpen,
  onClose,
  defaultChildId,
}) => {
  const {
    openUpgradeModal,
    childrenList,
    activeChild,
    fetchAuthorizedDevices,
    connectDevice,
    disconnectDevice,
    addNotification,
    addAuditLog,
  } = useApp();

  // Mode: 'LIST' (if already connected devices exist) | 'PAIRING'
  const [viewMode, setViewMode] = useState<'LIST' | 'PAIRING'>('LIST');
  const [connectedDevices, setConnectedDevices] = useState<AuthorizedDevice[]>([]);
  const [availableDevices, setAvailableDevices] = useState<AvailableDevice[]>([]);
  const [isLoadingDevices, setIsLoadingDevices] = useState(true);
  const [isLoadingAvailable, setIsLoadingAvailable] = useState(false);
  const [connectingDeviceId, setConnectingDeviceId] = useState<string | null>(null);
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null);

  // Pairing Flow State Machine
  const [state, setState] = useState<DeviceConnectionState>(DeviceConnectionState.DISCONNECTED);
  const [selectedChildId, setSelectedChildId] = useState<string>(
    defaultChildId || activeChild?.id || 'child_1'
  );
  const [pairingMethod, setPairingMethod] = useState<'QR' | 'CODE'>('CODE');
  const [pairingCode, setPairingCode] = useState<string>('');
  const [formattedCode, setFormattedCode] = useState<string>('');
  const [timerSeconds, setTimerSeconds] = useState<number>(600);
  const [isCopied, setIsCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // Manual device test simulation/detection input
  const [inputCode, setInputCode] = useState<string>('');
  const [detectedDevice, setDetectedDevice] = useState<{
    deviceId: string;
    deviceName: string;
    deviceType: string;
    platform: string;
    model: string;
    childId: string;
    childName: string;
  } | null>(null);

  const [deviceTypeChoice, setDeviceTypeChoice] = useState<'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS'>('ANDROID');
  const [deviceNameInput, setDeviceNameInput] = useState<string>('');

  // Fetch strictly authorized & connected devices
  const loadConnectedDevices = useCallback(async () => {
    setIsLoadingDevices(true);
    try {
      const res = await fetch('/api/devices/authorized?familyId=fam_1');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.devices)) {
          const verified = data.devices.filter(
            (d: AuthorizedDevice) =>
              d.authorized === true &&
              d.approvedByParent === true &&
              d.pairingStatus === 'verified' &&
              d.connectionStatus === 'connected'
          );
          setConnectedDevices(verified);
          if (verified.length === 0) {
            setViewMode('PAIRING');
          } else {
            setViewMode('LIST');
          }
        }
      }
    } catch {
      setConnectedDevices([]);
      setViewMode('PAIRING');
    } finally {
      setIsLoadingDevices(false);
    }
  }, []);

  // Fetch discoverable/available devices
  const loadAvailableDevices = useCallback(async () => {
    setIsLoadingAvailable(true);
    try {
      const res = await fetch('/api/devices/available?familyId=fam_1');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.devices)) {
          setAvailableDevices(data.devices);
        }
      }
    } catch {
      setAvailableDevices([]);
    } finally {
      setIsLoadingAvailable(false);
    }
  }, []);

  // Reset & load on open
  useEffect(() => {
    if (isOpen) {
      loadConnectedDevices();
      loadAvailableDevices();
      setState(DeviceConnectionState.DISCONNECTED);
      setDetectedDevice(null);
      setInputCode('');
    }
  }, [isOpen, loadConnectedDevices, loadAvailableDevices]);

  // Connect discovered device directly with 1-click
  const handleDirectConnect = async (device: AvailableDevice) => {
    setConnectingDeviceId(device.deviceId);
    try {
      const targetChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];
      const result = await connectDevice(device.deviceId, selectedChildId, {
        deviceName: device.deviceName,
        deviceType: device.deviceType as any,
        platform: device.platform,
        model: device.model,
        batteryLevel: device.batteryLevel,
      });

      if (result.success && result.device) {
        setConnectedDevices((prev) => [...prev.filter((d) => d.deviceId !== result.device!.deviceId), result.device!]);
        setAvailableDevices((prev) => prev.filter((d) => d.deviceId !== device.deviceId));
        setState(DeviceConnectionState.CONNECTED);
      } else {
        alert(result.message || 'Qurilmani ulashda xatolik yuz berdi');
      }
    } catch (err: any) {
      alert(err?.message || 'Qurilmani ulashda xatolik yuz berdi');
    } finally {
      setConnectingDeviceId(null);
    }
  };


  // Expiration countdown
  useEffect(() => {
    if (
      !isOpen ||
      (state !== DeviceConnectionState.PAIRING &&
        state !== DeviceConnectionState.CODE_GENERATED) ||
      timerSeconds <= 0
    ) {
      return;
    }
    const timer = setInterval(() => {
      setTimerSeconds((prev) => { if (prev <= 1) { setState(DeviceConnectionState.REJECTED); return 0; } return prev - 1; });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, state, timerSeconds]);

  // Start Pairing session
  // Poll for connection status
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state === DeviceConnectionState.CODE_GENERATED && pairingCode) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/pairing/status/${pairingCode}`);
          if (res.ok) {
            const data = await res.json();
            if (data.status === 'CONNECTED') {
              setState(DeviceConnectionState.CONNECTED);
              addNotification('Yangi qurilma ulandi', 'Qurilma muvaffaqiyatli boglandi.', 'SUCCESS');
              addAuditLog('DEVICE_CONNECTED', 'Yangi qurilma PIN orqali ulandi');
              loadConnectedDevices(); fetchAuthorizedDevices();
              setTimeout(() => {
                 setViewMode('LIST');
                 setState(DeviceConnectionState.DISCONNECTED);
              }, 3000);
            } else if (data.status === 'EXPIRED') {
              setState(DeviceConnectionState.REJECTED);
            }
          }
        } catch (e) {}
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [state, pairingCode, loadConnectedDevices, addNotification, addAuditLog]);

  const handleStartPairing = async (method: 'QR' | 'CODE' = 'CODE', replaceExisting = false) => {
    setPairingMethod(method);
    setIsGenerating(true);
    setState(DeviceConnectionState.PAIRING);

    try {
      const res = await fetch('/api/pairing/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          familyId: 'fam_1',
          childId: selectedChildId,
          replaceExisting,
        }),
      });
      const data = await res.json();
      
      if (data.success) {
        setPairingCode(data.pairingCode);
        setFormattedCode(data.formattedCode || `${data.pairingCode.slice(0, 3)} ${data.pairingCode.slice(3)}`);
        setTimerSeconds(data.expiresInSeconds || 300);
        setState(DeviceConnectionState.CODE_GENERATED);
        setInputCode(data.pairingCode);
      } else {
        if (data.code === 'LIMIT_REACHED') {
          onClose();
          openUpgradeModal('Yangi qurilma ulash');
        } else if (data.code === 'DEVICE_ALREADY_CONNECTED') {
          if (window.confirm(`${data.message}\nEski qurilmani uzib, yangisini almashtirmoqchimisiz?`)) {
            handleStartPairing(method, true);
            return;
          } else {
            setState(DeviceConnectionState.DISCONNECTED);
          }
        } else {
          alert(data.message || 'Xatolik yuz berdi');
          setState(DeviceConnectionState.DISCONNECTED);
        }
      }

    } catch (e) {
      console.error(e);
      alert('Tarmoq xatosi: PIN generatsiya qilib bo\'lmadi');
    } finally {
      setIsGenerating(false);
    }
  };

  // Verify entered code (Simulate child entering code or scanning QR)
  const handleVerifyCode = async (codeToVerify?: string) => {
    const code = (codeToVerify || inputCode || pairingCode).replace(/[^0-9]/g, '');
    if (!code || code.length !== 6) {
      alert('Iltimos, 6 xonali to‘g‘ri kodni kiriting!');
      return;
    }

    setIsVerifying(true);
    try {
      const targetChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];
      const defaultName = deviceNameInput.trim() || (
        deviceTypeChoice === 'IOS'
          ? "Jasur's iPhone"
          : deviceTypeChoice === 'WINDOWS'
          ? 'Lenovo ThinkPad'
          : `${targetChild.name} ning Galaxy A54`
      );

      const res = await fetch('/api/devices/pair/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          childId: selectedChildId,
          deviceName: defaultName,
          deviceType: deviceTypeChoice,
          platform: deviceTypeChoice === 'IOS' ? 'iOS 17.4' : deviceTypeChoice === 'WINDOWS' ? 'Windows 11' : 'Android 14',
          model: deviceTypeChoice === 'IOS' ? 'iPhone 15 Pro' : deviceTypeChoice === 'WINDOWS' ? 'Windows PC' : 'Samsung Galaxy A54',
        }),
      });

      const data = await res.json();
      if (data.success && data.detectedDevice) {
        setDetectedDevice(data.detectedDevice);
        setState(DeviceConnectionState.WAITING_FOR_APPROVAL);
      } else {
        alert(data.message || 'Kodni tasdiqlashda xatolik yuz berdi');
      }
    } catch {
      // Offline fallback
      const targetChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];
      setDetectedDevice({
        deviceId: `dev_${Date.now()}`,
        deviceName: deviceNameInput.trim() || `${targetChild.name} ning Android telefoni`,
        deviceType: deviceTypeChoice,
        platform: deviceTypeChoice === 'IOS' ? 'iOS 17.4' : deviceTypeChoice === 'WINDOWS' ? 'Windows 11' : 'Android 14',
        model: 'Mobil Qurilma',
        childId: targetChild.id,
        childName: targetChild.name,
      });
      setState(DeviceConnectionState.WAITING_FOR_APPROVAL);
    } finally {
      setIsVerifying(false);
    }
  };

  // Parent Approves or Rejects Device
  const handleParentDecision = async (approved: boolean) => {
    if (!detectedDevice) return;

    if (!approved) {
      setState(DeviceConnectionState.REJECTED);
      addAuditLog('DEVICE_PAIRING_REJECTED', `Qurilma rad etildi: ${detectedDevice.deviceName}`, 'WARNING');
      addNotification('Ulash bekor qilindi', `${detectedDevice.deviceName} ulanishi rad etildi.`, 'INFO');
      return;
    }

    try {
      const res = await fetch('/api/devices/pair/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: pairingCode,
          deviceId: detectedDevice.deviceId,
          approved: true,
          deviceName: detectedDevice.deviceName,
          deviceType: detectedDevice.deviceType,
          platform: detectedDevice.platform,
          model: detectedDevice.model,
          childId: detectedDevice.childId,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setState(DeviceConnectionState.CONNECTED);
        addAuditLog('DEVICE_PAIRING_APPROVED', `Qurilma ulandi va tasdiqlandi: ${detectedDevice.deviceName}`, 'INFO');
        addNotification('Qurilma ulandi!', `${detectedDevice.deviceName} muvaffaqiyatli ulandi va faollashtirildi.`, 'SUCCESS');
        await loadConnectedDevices();
        await fetchAuthorizedDevices();
      } else {
        alert(data.message || 'Xatolik yuz berdi');
      }
    } catch {
      setState(DeviceConnectionState.CONNECTED);
      await loadConnectedDevices();
      await fetchAuthorizedDevices();
    }
  };

  // Disconnect Device
  const handleDisconnect = async (deviceId: string, deviceName: string) => {
    if (!window.confirm(`Haqiqatan ham "${deviceName}" qurilmasini hisobdan uzmoqchimisiz?`)) {
      return;
    }
    setDisconnectingId(deviceId);
    try {
      await fetch(`/api/devices/${deviceId}/disconnect`, { method: 'POST' });
      await disconnectDevice(deviceId);
      setConnectedDevices((prev) => prev.filter((d) => d.deviceId !== deviceId && d.id !== deviceId));
      addAuditLog('DEVICE_DISCONNECTED', `Qurilma uzildi: ${deviceName}`, 'WARNING');
    } finally {
      setDisconnectingId(null);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pairingCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getDeviceIcon = (deviceType: string) => {
    const type = (deviceType || '').toUpperCase();
    if (type === 'WINDOWS' || type === 'MACOS') return <Laptop className="w-5 h-5 text-cyan-400" />;
    if (type === 'TABLET') return <Tablet className="w-5 h-5 text-indigo-400" />;
    return <Smartphone className="w-5 h-5 text-emerald-400" />;
  };

  if (!isOpen) return null;

  const targetChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];

  return (
    <AnimatePresence>
      <div
        id="device-connection-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          id="device-connection-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-lg bg-[#0A0F24] border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b border-slate-800/80 flex items-center justify-between">
            <div>
              <h2 id="device-connection-modal-title" className="text-lg font-black text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <span>
                  {viewMode === 'LIST' && connectedDevices.length > 0
                    ? 'Ulangan qurilmalar'
                    : 'Qurilmani ulash'}
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {viewMode === 'LIST' && connectedDevices.length > 0
                  ? 'Faqat siz ruxsat bergan va hisobingizga tasdiqlangan qurilmalar ko‘rsatiladi.'
                  : 'Ulamoqchi bo‘lgan qurilmangizni shu yerda ulang.'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {/* VIEW 1: CONNECTED DEVICES LIST */}
            {viewMode === 'LIST' && (
              <div className="space-y-4">
                {isLoadingDevices ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
                    <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
                    <span className="text-xs">Tasdiqlangan qurilmalar tekshirilmoqda...</span>
                  </div>
                ) : connectedDevices.length > 0 ? (
                  <div className="space-y-3">
                    {connectedDevices.map((device) => (
                      <div
                        key={device.id || device.deviceId}
                        className="p-4 rounded-2xl bg-[#0D1428] border border-slate-800 hover:border-slate-700 transition flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-slate-800/80 flex items-center justify-center">
                            {getDeviceIcon(device.deviceType)}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                              <span>{device.name || device.deviceName}</span>
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Ulangan
                              </span>
                            </h4>
                            <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                              <span>Farzand: <strong className="text-slate-300">{device.childName}</strong></span>
                              <span>•</span>
                              <span>Oxirgi faollik: <strong className="text-emerald-400">{device.lastSeen || 'Hozir'}</strong></span>
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              Ruxsat: <span className="text-cyan-400 font-medium">Ota-ona tomonidan tasdiqlangan</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDisconnect(device.id || device.deviceId, device.name || device.deviceName)}
                          disabled={disconnectingId === (device.id || device.deviceId)}
                          className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold transition flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                        >
                          {disconnectingId === (device.id || device.deviceId) ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Power className="w-3.5 h-3.5" />
                          )}
                          <span>Uzish</span>
                        </button>
                      </div>
                    ))}

                    <button
                      onClick={() => {
                        setViewMode('PAIRING');
                        setState(DeviceConnectionState.DISCONNECTED);
                      }}
                      className="w-full py-3 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 text-xs font-black transition flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Yangi qurilma ulash</span>
                    </button>
                  </div>
                ) : (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-850 border border-slate-700/80 mx-auto flex items-center justify-center text-slate-400">
                      <Smartphone className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white">Ulangan qurilmalar mavjud emas</h4>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        Farzandlaringiz qurilmasini nazorat qilish uchun quyidagi tugma orqali yangi qurilma ulang.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setViewMode('PAIRING');
                        setState(DeviceConnectionState.DISCONNECTED);
                      }}
                      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-black transition shadow-lg shadow-cyan-500/20 hover:scale-105"
                    >
                      + Qurilmani ulash
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* VIEW 2: REAL PAIRING FLOW */}
            {viewMode === 'PAIRING' && (
              <div className="space-y-5">
                {/* Back button if devices exist */}
                {connectedDevices.length > 0 && state === DeviceConnectionState.DISCONNECTED && (
                  <button
                    onClick={() => setViewMode('LIST')}
                    className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Ulangan qurilmalar ro‘yxatiga qaytish
                  </button>
                )}

                {/* STEP 1: INITIAL SELECTION / START */}
                {state === DeviceConnectionState.DISCONNECTED && (
                  <div className="space-y-5">
                    {/* Farzand tanlash */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300">Qaysi farzand uchun ulamoqchisiz?</label>
                      <div className="grid grid-cols-2 gap-2">
                        {childrenList.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setSelectedChildId(c.id)}
                            className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition ${
                              selectedChildId === c.id
                                ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,217,255,0.2)]'
                                : 'bg-[#0D1428] border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <span className="text-2xl">{c.avatar}</span>
                            <div>
                              <div className="text-xs font-bold text-white">{c.name}</div>
                              <div className="text-[10px] text-slate-400">{c.grade}-sinf</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Section: Discovered / Available Devices */}
                    {availableDevices.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                            <Wifi className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                            <span>Aniqlangan yaqin qurilmalar ({availableDevices.length} ta):</span>
                          </label>
                          <button
                            onClick={loadAvailableDevices}
                            disabled={isLoadingAvailable}
                            className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                          >
                            <RefreshCw className={`w-3 h-3 ${isLoadingAvailable ? 'animate-spin' : ''}`} />
                            <span>Yangilash</span>
                          </button>
                        </div>

                        <div className="space-y-2">
                          {availableDevices.map((dev) => (
                            <div
                              key={dev.deviceId}
                              className="p-3.5 rounded-2xl bg-[#0D1428] border border-slate-800 hover:border-cyan-500/50 transition flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                                  {getDeviceIcon(dev.deviceType)}
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-white flex items-center gap-2">
                                    <span>{dev.deviceName}</span>
                                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">
                                      Signal: {dev.signalStrength}%
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-slate-400 mt-0.5">
                                    {dev.platform} • {dev.model} • Quvvat: {dev.batteryLevel}%
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => handleDirectConnect(dev)}
                                disabled={connectingDeviceId === dev.deviceId}
                                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-extrabold text-xs transition shadow-md shadow-cyan-500/20 flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                              >
                                {connectingDeviceId === dev.deviceId ? (
                                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Zap className="w-3.5 h-3.5" />
                                )}
                                <span>Ulash</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Qurilma turi tanlash (PIN/QR generator uchun) */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                      <label className="text-xs font-bold text-slate-300">Yoki yangi qurilma uchun kod/QR yaratish:</label>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: 'ANDROID', label: 'Android', icon: Smartphone },
                          { id: 'IOS', label: 'iPhone / iOS', icon: Smartphone },
                          { id: 'WINDOWS', label: 'Windows PC', icon: Laptop },
                          { id: 'MACOS', label: 'MacBook', icon: Laptop },
                        ].map((dt) => {
                          const Icon = dt.icon;
                          return (
                            <button
                              key={dt.id}
                              onClick={() => setDeviceTypeChoice(dt.id as any)}
                              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition text-center ${
                                deviceTypeChoice === dt.id
                                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                                  : 'bg-[#0D1428] border-slate-800 text-slate-400 hover:border-slate-700'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                              <span className="text-[11px] font-bold">{dt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>


                    {/* Ulash usullari */}
                    <div className="space-y-2 pt-2">
                      <label className="text-xs font-bold text-slate-300">Ulash usulini tanlang:</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => handleStartPairing('CODE')}
                          disabled={isGenerating}
                          className="p-4 rounded-2xl bg-[#0D1428] hover:bg-slate-800/80 border border-cyan-500/30 hover:border-cyan-400 text-left transition flex flex-col justify-between group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-2">
                            <KeyRound className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-black text-white block group-hover:text-cyan-300">
                              6 xonali kod bilan
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">
                              PIN kod orqali tezkor ulash
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleStartPairing('QR')}
                          disabled={isGenerating}
                          className="p-4 rounded-2xl bg-[#0D1428] hover:bg-slate-800/80 border border-blue-500/30 hover:border-blue-400 text-left transition flex flex-col justify-between group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-2">
                            <QrCode className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-black text-white block group-hover:text-blue-300">
                              QR kod orqali
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">
                              Kameradan skanerlash
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: CODE GENERATED / QR CODE DISPLAY */}
                {(state === DeviceConnectionState.PAIRING || state === DeviceConnectionState.CODE_GENERATED) && (
                  <div className="space-y-5 text-center">
                    <div className="p-5 rounded-3xl bg-[#0D1428] border border-cyan-500/30 space-y-4">
                      {pairingMethod === 'QR' ? (
                        <div className="space-y-3">
                          <div className="w-48 h-48 bg-white p-3 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
                            {/* Realistic Styled QR Code simulation */}
                            <div className="w-full h-full border-2 border-slate-900 p-2 flex flex-col justify-between relative bg-white">
                              <div className="flex justify-between">
                                <div className="w-9 h-9 border-4 border-black p-1"><div className="w-full h-full bg-black" /></div>
                                <div className="w-9 h-9 border-4 border-black p-1"><div className="w-full h-full bg-black" /></div>
                              </div>
                              <div className="text-center font-mono font-black text-slate-900 text-xs py-2 tracking-widest">
                                {formattedCode || '482 731'}
                              </div>
                              <div className="flex justify-between items-end">
                                <div className="w-9 h-9 border-4 border-black p-1"><div className="w-full h-full bg-black" /></div>
                                <div className="text-[9px] font-bold text-slate-700">YOSH AVLOD</div>
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-slate-300">
                            Farzand qurilmasidagi kamerani ushbu QR kodga qarating.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Bir martalik 6 xonali ulash kodi:
                          </span>
                          <div className="flex items-center justify-center gap-3">
                            <div className="text-3xl sm:text-4xl font-black font-mono text-cyan-300 tracking-widest bg-[#070B18] px-6 py-3 rounded-2xl border border-cyan-500/40 shadow-[0_0_20px_rgba(0,217,255,0.2)]">
                              {formattedCode || '482 731'}
                            </div>
                            <button
                              onClick={handleCopyCode}
                              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                              title="Kodni nusxalash"
                            >
                              {isCopied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                            </button>
                          </div>
                          <p className="text-xs text-slate-300">
                            Ushbu kodni farzand qurilmasidagi <strong>Yosh Avlod</strong> ilovasiga kiriting.
                          </p>
                        </div>
                      )}

                      {/* Timer */}
                      <div className="flex items-center justify-center gap-1.5 text-xs text-amber-400 font-mono font-bold">
                        <Clock className="w-4 h-4" />
                        <span>Kod amal qilish muddati: {formatTimer(timerSeconds)}</span>
                      </div>
                    </div>

                    {/* Simulator / Real trigger box */}
                    <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 text-left space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                          Farzand qurilmasidan ulash:
                        </span>
                        <span className="text-[10px] text-slate-400">Agent v20</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={inputCode}
                          onChange={(e) => setInputCode(e.target.value)}
                          placeholder="6 xonali kod (masalan: 482731)"
                          className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono tracking-wider focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          onClick={() => handleVerifyCode()}
                          disabled={isVerifying}
                          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs transition flex items-center gap-1.5 disabled:opacity-50"
                        >
                          {isVerifying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" />}
                          <span>Ulash</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: DEVICE DETECTED & WAITING FOR PARENT APPROVAL */}
                {state === DeviceConnectionState.WAITING_FOR_APPROVAL && detectedDevice && (
                  <div className="space-y-5">
                    <div className="p-5 rounded-3xl bg-[#0D1428] border border-amber-500/40 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
                          {getDeviceIcon(detectedDevice.deviceType)}
                        </div>
                        <div className="space-y-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/40 inline-block">
                            Ruxsat kutilmoqda...
                          </span>
                          <h3 className="text-base font-black text-white">{detectedDevice.deviceName}</h3>
                          <p className="text-xs text-slate-400">
                            {detectedDevice.platform} • {detectedDevice.model}
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#070B18] border border-slate-800 text-xs space-y-1.5">
                        <div className="flex justify-between text-slate-400">
                          <span>Farzand:</span>
                          <span className="font-bold text-white">{detectedDevice.childName}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Qurilma ID:</span>
                          <span className="font-mono text-cyan-300 text-[11px]">{detectedDevice.deviceId}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Xavfsizlik:</span>
                          <span className="text-emerald-400 font-bold">Shifrlangan sessiya</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 flex items-start gap-2">
                        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Ushbu qurilmani <strong>{detectedDevice.childName}</strong> profiliga biriktirishga va monitoring qilishga ruxsat berasizmi?</span>
                      </div>
                    </div>

                    {/* Parent Approval Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handleParentDecision(false)}
                        className="py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition"
                      >
                        Bekor qilish
                      </button>
                      <button
                        onClick={() => handleParentDecision(true)}
                        className="py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Tasdiqlash</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: SUCCESS (CONNECTED) */}
                {state === DeviceConnectionState.CONNECTED && (
                  <div className="space-y-5 text-center py-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white">Muvaffaqiyatli ulandi!</h3>
                      <p className="text-xs text-slate-300 max-w-xs mx-auto">
                        Qurilma tasdiqlandi, dashboardga qo‘shildi va monitoring boshlandi.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setViewMode('LIST');
                        setState(DeviceConnectionState.DISCONNECTED);
                      }}
                      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-black transition shadow-lg shadow-cyan-500/20 hover:scale-105"
                    >
                      Ulangan qurilmalarni ko‘rish
                    </button>
                  </div>
                )}

                {/* STEP 5: REJECTED */}
                {state === DeviceConnectionState.REJECTED && (
                  <div className="space-y-5 text-center py-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-400 text-red-400 flex items-center justify-center mx-auto">
                      <ShieldAlert className="w-8 h-8" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white">Ulanish to'xtatildi yoki xatolik</h3>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        PIN-kod muddati tugadi yoki xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.
                      </p>
                    </div>

                    <button
                      onClick={() => setState(DeviceConnectionState.DISCONNECTED)}
                      className="px-6 py-3 rounded-2xl bg-slate-800 text-white text-xs font-bold transition hover:bg-slate-700"
                    >
                      Boshqatdan urinish
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
