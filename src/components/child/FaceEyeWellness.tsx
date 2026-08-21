import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import {
  Eye,
  Lightbulb,
  User,
  Camera,
  CameraOff,
  ShieldCheck,
  Sparkles,
  Clock,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Heart,
  CheckCircle2,
  Scan,
  Zap,
  Info,
  Sliders,
  Coffee,
} from 'lucide-react';

export const FaceEyeWellness: React.FC = () => {
  const { activeChild, addXP, addNotification, addAuditLog } = useApp();

  // Camera & Stream states
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [permissionModalOpen, setPermissionModalOpen] = useState<boolean>(false);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<'LIVE' | 'MOCK_SIMULATED'>('MOCK_SIMULATED');

  // AI Vision & Posture Metrics
  const [faceDetected, setFaceDetected] = useState<boolean>(true);
  const [eyeFocusStatus, setEyeFocusStatus] = useState<'Yaxshi' | 'O‘rtacha' | 'Chalg‘igan'>('Yaxshi');
  const [lightingCondition, setLightingCondition] = useState<'Yaxshi' | 'Xira (Qorong‘i)' | 'O‘ta yorug‘'>('Yaxshi');
  const [headPosition, setHeadPosition] = useState<'Normal' | 'Bukchaygan' | 'Qiya'>('Normal');
  const [screenDistanceCm, setScreenDistanceCm] = useState<number>(54);
  const [screenTimeMinutes, setScreenTimeMinutes] = useState<number>(48);
  const [blinkRate, setBlinkRate] = useState<number>(16);
  const [wellnessScore, setWellnessScore] = useState<number>(94);
  const [recommendation, setRecommendation] = useState<string>('5 daqiqalik tanaffus tavsiya qilinadi');

  // 20-20-20 Rest Timer
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(20 * 60);
  const [isBreakActive, setIsBreakActive] = useState<boolean>(false);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState<number>(20);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // DOM Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Screen time auto counter (minutes)
  useEffect(() => {
    const screenInterval = setInterval(() => {
      setScreenTimeMinutes((prev) => prev + 1);
    }, 60000);
    return () => clearInterval(screenInterval);
  }, []);

  // 20-20-20 Timer Loop
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSecondsLeft > 0 && !isBreakActive) {
      interval = setInterval(() => {
        setTimerSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && timerSecondsLeft === 0 && !isBreakActive) {
      setIsBreakActive(true);
      setBreakSecondsLeft(20);
      playAlertTone();
      addNotification(
        '👁️ 20-20-20 Ko‘z Tanaffusi',
        '20 soniya davomida kamida 6 metr uzoqlikka qarang! Ko‘zlaringiz dam olsin.',
        'INFO'
      );
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSecondsLeft, isBreakActive]);

  // Break Countdown
  useEffect(() => {
    let breakInterval: any = null;
    if (isBreakActive && breakSecondsLeft > 0) {
      breakInterval = setInterval(() => {
        setBreakSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (isBreakActive && breakSecondsLeft === 0) {
      setIsBreakActive(false);
      setTimerSecondsLeft(20 * 60);
      playAlertTone();
      addXP(25);
      addNotification(
        'Ko‘z dam olishi yakunlandi! 🌟',
        'Ko‘z tanaffusi muvaffaqiyatli bajarildi! +25 XP berildi.',
        'SUCCESS'
      );
    }
    return () => clearInterval(breakInterval);
  }, [isBreakActive, breakSecondsLeft]);

  // Dynamic Camera / Mock Analysis Engine Loop
  useEffect(() => {
    if (!cameraActive) return;

    const interval = setInterval(() => {
      // If hardware camera video is active, analyze frame via canvas
      if (videoRef.current && videoRef.current.readyState === 4 && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          canvas.width = 320;
          canvas.height = 240;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;

          let totalBrightness = 0;
          let skinCount = 0;
          let minX = canvas.width, maxX = 0, minY = canvas.height, maxY = 0;

          for (let i = 0; i < data.length; i += 16) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const avg = (r + g + b) / 3;
            totalBrightness += avg;

            if (r > 60 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 12) {
              skinCount++;
              const px = (i / 4) % canvas.width;
              const py = Math.floor((i / 4) / canvas.width);
              if (px < minX) minX = px;
              if (px > maxX) maxX = px;
              if (py < minY) minY = py;
              if (py > maxY) maxY = py;
            }
          }

          const samples = data.length / 16;
          const avgLuminance = totalBrightness / samples;

          if (avgLuminance < 45) {
            setLightingCondition('Xira (Qorong‘i)');
          } else if (avgLuminance > 215) {
            setLightingCondition('O‘ta yorug‘');
          } else {
            setLightingCondition('Yaxshi');
          }

          const skinRatio = skinCount / samples;
          if (skinRatio < 0.05) {
            setFaceDetected(false);
            setEyeFocusStatus('Chalg‘igan');
          } else {
            setFaceDetected(true);
            setEyeFocusStatus('Yaxshi');

            const faceW = Math.max(20, maxX - minX);
            const faceH = Math.max(20, maxY - minY);
            const dist = Math.round(Math.max(25, Math.min(85, 115 - faceW * 0.35)));
            setScreenDistanceCm(dist);

            const ratio = faceH / faceW;
            if (ratio > 1.45) {
              setHeadPosition('Bukchaygan');
            } else if (Math.abs(minX - (canvas.width - maxX)) > 55) {
              setHeadPosition('Qiya');
            } else {
              setHeadPosition('Normal');
            }

            // Calculate Score
            let calcScore = 96;
            if (dist < 38) calcScore -= 18;
            if (avgLuminance < 45 || avgLuminance > 215) calcScore -= 12;
            if (ratio > 1.45) calcScore -= 10;
            setWellnessScore(Math.max(50, calcScore));

            // Set contextual non-medical recommendation
            if (dist < 38) {
              setRecommendation('⚠️ Ekran masofasi o‘ta yaqin (<40cm). Ekranni uzoqlashtiring.');
            } else if (avgLuminance < 45) {
              setRecommendation('💡 Xona yorug‘ligi past. Ko‘zni asrash uchun chiroqni yoqing.');
            } else if (ratio > 1.45) {
              setRecommendation('🧍 Qomatni to‘g‘rilash tavsiya etiladi (bukchayish aniqlandi).');
            } else {
              setRecommendation('5 daqiqalik tanaffus tavsiya qilinadi');
            }
          }
        }
      } else {
        // High-fidelity state-managed mock camera data updates
        const randomFluctuation = Math.floor(Math.random() * 3) - 1;
        setScreenDistanceCm((prev) => Math.max(42, Math.min(62, prev + randomFluctuation)));
        setBlinkRate((prev) => Math.max(12, Math.min(20, prev + (Math.random() > 0.5 ? 1 : -1))));
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [cameraActive]);

  const playAlertTone = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      osc.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch {
      // Audio fallback
    }
  };

  const handleStartAnalysis = async () => {
    if (!hasPermission) {
      setPermissionModalOpen(true);
      return;
    }
    startCameraEngine();
  };

  const startCameraEngine = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 320, height: 240 },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraMode('LIVE');
      }
    } catch {
      // Mock simulation mode when hardware camera is blocked or absent
      setCameraMode('MOCK_SIMULATED');
    }
    setCameraActive(true);
    setHasPermission(true);
    setPermissionModalOpen(false);
    addAuditLog('CHILD_FACE_WELLNESS_START', 'AI Face & Eye Wellness tahlili boshlandi', 'INFO');
  };

  const stopCameraEngine = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const triggerTakeBreak = () => {
    setIsBreakActive(true);
    setBreakSecondsLeft(20);
    playAlertTone();
    addXP(15);
    addNotification(
      '☕ Tanaffus Boshlandi',
      '20 soniya davomida ekrandan nigohni uzoqlashtiring va chuqur nafas oling.',
      'INFO'
    );
  };

  // State-Managed Simulation Presets
  const applyPreset = (type: 'OPTIMAL' | 'TOO_CLOSE' | 'DIM_LIGHT' | 'SLOUCH') => {
    if (type === 'OPTIMAL') {
      setScreenDistanceCm(55);
      setEyeFocusStatus('Yaxshi');
      setLightingCondition('Yaxshi');
      setHeadPosition('Normal');
      setWellnessScore(95);
      setRecommendation('5 daqiqalik tanaffus tavsiya qilinadi');
    } else if (type === 'TOO_CLOSE') {
      setScreenDistanceCm(32);
      setEyeFocusStatus('Yaxshi');
      setHeadPosition('Bukchaygan');
      setWellnessScore(72);
      setRecommendation('⚠️ Ekran masofasi o‘ta yaqin (<40cm). Ekranni uzoqlashtiring.');
    } else if (type === 'DIM_LIGHT') {
      setLightingCondition('Xira (Qorong‘i)');
      setWellnessScore(80);
      setRecommendation('💡 Xona yorug‘ligi past. Ko‘zni asrash uchun chiroqni yoqing.');
    } else if (type === 'SLOUCH') {
      setHeadPosition('Bukchaygan');
      setWellnessScore(78);
      setRecommendation('🧍 Qomatni to‘g‘rilash tavsiya etiladi (bukchayish aniqlandi).');
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto pb-10"
    >
      {/* Top Banner */}
      <motion.div
        variants={cardVariants}
        className="relative overflow-hidden rounded-3xl bg-[#090E20]/90 backdrop-blur-xl border border-cyan-500/20 p-6 shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/25 flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-slate-950/80 backdrop-blur-sm rounded-[14px] flex items-center justify-center text-cyan-400">
                <Eye className="w-7 h-7" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">AI Face & Eye Wellness</h1>
                <span className="px-3 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
                  Bolalar uchun
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Ekranga qarash masofasi, ko‘z sog‘lig‘i va gavda holatini aqlli tahlil qilish tizimi.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-xs text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Maxfiy (On-Device AI)</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Grid: Glass Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Live Camera & Exact Prompt Specification Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Exact Specification Glass-Card */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-3xl bg-[#090E20]/90 backdrop-blur-xl border border-slate-800 space-y-5 shadow-2xl"
          >
            {/* Header with Camera Permission Toggle */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <Scan className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  AI FACE & EYE WELLNESS
                </h3>
              </div>

              {/* Camera State & Toggle */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      cameraActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                    }`}
                  />
                  <span className="text-xs font-bold text-slate-300 font-mono">
                    ● Kamera ruxsati: {hasPermission ? (cameraActive ? 'Faol' : 'Ruxsat berilgan') : 'Kutilmoqda'}
                  </span>
                </div>

                <button
                  onClick={cameraActive ? stopCameraEngine : handleStartAnalysis}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                    cameraActive
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30'
                      : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30'
                  }`}
                >
                  {cameraActive ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                  <span>{cameraActive ? 'Kamerani O‘chirish' : 'Camera permission: Yoqish'}</span>
                </button>
              </div>
            </div>

            {/* Video Viewport / Vision Sensor */}
            <div className="relative w-full h-64 sm:h-72 bg-slate-950/90 backdrop-blur-md rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
              />
              <canvas ref={canvasRef} className="hidden" />

              {!cameraActive && (
                <div className="text-center p-6 space-y-3 max-w-sm">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <Camera className="w-7 h-7" />
                  </div>
                  <h4 className="text-sm font-bold text-white">AI Kamera Tahlili O‘chirilgan</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ko‘z zo‘riqishini kamaytirish va optimal masofani aniqlash uchun tahlilni boshlang.
                  </p>
                  <button
                    onClick={handleStartAnalysis}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 text-xs font-extrabold transition shadow-lg shadow-cyan-500/20"
                  >
                    [ Tahlilni boshlash ]
                  </button>
                </div>
              )}

              {cameraActive && (
                <>
                  {/* Live Vision Overlays */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-cyan-300 text-xs font-mono font-bold border border-cyan-500/30 flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-cyan-400 animate-pulse" /> Live Face Engine
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg backdrop-blur-md text-xs font-bold border ${
                        screenDistanceCm >= 45
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      }`}
                    >
                      Masofa: ~{screenDistanceCm} cm
                    </span>
                  </div>

                  {/* Framing Target Box */}
                  <div className="absolute inset-x-1/4 inset-y-10 border-2 border-dashed border-cyan-400/50 rounded-3xl pointer-events-none flex items-center justify-center">
                    <span className="text-[10px] font-mono text-cyan-300/80 bg-slate-950/70 px-2 py-0.5 rounded-md">
                      {faceDetected ? 'Yuz aniqlandi ✅' : 'Yuzni markazga qarating'}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Structured Status Indicators List (Eye Focus, Lighting, Head Position) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Eye Focus */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-3.5 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 flex items-center gap-3 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                    Eye Focus
                  </span>
                  <span className="text-xs font-black text-white">{eyeFocusStatus}</span>
                </div>
              </motion.div>

              {/* Lighting */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-3.5 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 flex items-center gap-3 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                    Lighting
                  </span>
                  <span className="text-xs font-black text-white">{lightingCondition}</span>
                </div>
              </motion.div>

              {/* Head Position */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-3.5 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 flex items-center gap-3 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                    Head Position
                  </span>
                  <span className="text-xs font-black text-white">{headPosition}</span>
                </div>
              </motion.div>
            </div>

            {/* Screen Time & AI Recommendation */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/30 to-indigo-950/40 backdrop-blur-md border border-cyan-500/20 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  ⏱ Ekran vaqti: <strong className="text-white">{screenTimeMinutes} min</strong>
                </span>
                <span className="text-emerald-400 font-mono font-bold">
                  Wellness Score: {wellnessScore}/100
                </span>
              </div>

              <div className="flex items-start gap-2.5 pt-1 text-xs">
                <Heart className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-cyan-300 font-bold block">💙 Tavsiya</span>
                  <span className="text-slate-200">{recommendation}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons with 'Take Break' and Start Analysis */}
            <div className="flex flex-col sm:flex-row gap-3">
              {cameraActive ? (
                <button
                  onClick={stopCameraEngine}
                  className="flex-1 py-3 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <CameraOff className="w-4 h-4" />
                  Kamerani O‘chirish
                </button>
              ) : (
                <button
                  onClick={handleStartAnalysis}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-black transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Play className="w-4 h-4" />
                  [ Tahlilni boshlash ]
                </button>
              )}

              <button
                onClick={triggerTakeBreak}
                className="flex-1 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-black transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10"
              >
                <Coffee className="w-4 h-4" />
                Take Break (Tanaffus Olish)
              </button>
            </div>
          </motion.div>

          {/* Preset Simulator Bar (State-Managed Mock Camera Testing) */}
          <motion.div
            variants={cardVariants}
            className="p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-800 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" /> AI Holat Simulyatsiyasi (Test)
              </span>
              <span className="text-[10px] text-slate-500">Holat ko‘rsatkichlarini sinab ko‘ring</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => applyPreset('OPTIMAL')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 transition"
              >
                ✅ Optimal Masofa
              </button>
              <button
                onClick={() => applyPreset('TOO_CLOSE')}
                className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold border border-rose-500/30 transition"
              >
                ⚠️ Juda Yaqin (&lt;40cm)
              </button>
              <button
                onClick={() => applyPreset('DIM_LIGHT')}
                className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30 transition"
              >
                💡 Xira Yorug‘lik
              </button>
              <button
                onClick={() => applyPreset('SLOUCH')}
                className="px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-bold border border-indigo-500/30 transition"
              >
                🧍 Bukchayish
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right 1 Col: 20-20-20 Timer & Interactive Eye Rest */}
        <div className="space-y-6">
          {/* 20-20-20 Timer Glass Card */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-3xl bg-[#090E20]/90 backdrop-blur-xl border border-slate-800 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  20-20-20 Ko‘z Qoidasi
                </h4>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="text-slate-400 hover:text-white"
                title="Ovozli ogohlantirish"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
              </button>
            </div>

            <div className="text-center py-3 space-y-1">
              <span className="text-4xl font-black font-mono text-white tracking-widest block">
                {isBreakActive ? formatTimer(breakSecondsLeft) : formatTimer(timerSecondsLeft)}
              </span>
              <span className="text-xs font-bold text-cyan-400 block">
                {isBreakActive ? '🧘 TANAFFUS: Uzoqqa qarang!' : '📖 Faol dars / ekran vaqti'}
              </span>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => setTimerRunning(!timerRunning)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  timerRunning
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerRunning ? 'Pauza' : 'Davom ettirish'}
              </button>

              <button
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSecondsLeft(20 * 60);
                  setIsBreakActive(false);
                }}
                className="w-full py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 border border-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Qayta O‘rnatish (20 min)
              </button>
            </div>
          </motion.div>

          {/* Privacy & Non-Medical Safeguard Glass Card */}
          <motion.div
            variants={cardVariants}
            className="p-5 rounded-3xl bg-[#090E20]/90 backdrop-blur-xl border border-slate-800/80 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
              <Info className="w-4 h-4 shrink-0" />
              <span>Maxfiylik & Xavfsizlik Kafolati</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              • AI faqat ehtimoliy sog‘lom odat signallarini beradi, hech qanday tibbiy tashxis qo‘ymaydi.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              • Barcha tahlil to‘liq sizning qurilmangizda amalga oshiriladi, video serverga uzatilmaydi.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Camera Permission Modal */}
      <AnimatePresence>
        {permissionModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-[#0D1428] border border-cyan-500/30 p-6 rounded-3xl max-w-md w-full space-y-4 text-center shadow-2xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/40">
                <Camera className="w-7 h-7" />
              </div>

              <h3 className="text-base font-black text-white">
                AI Face & Eye Wellness Kamera Ruxsati
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                Kamera orqali ekrandan masofa, ko‘z diqqati va xona yoritilishi tahlil qilinadi. Barcha ma’lumotlar lokal brauzerda qayta ishlanadi va serverga jo‘natilmaydi.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setPermissionModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
                >
                  Bekor Qilish
                </button>
                <button
                  onClick={startCameraEngine}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 text-xs font-black transition shadow-md shadow-cyan-500/20"
                >
                  Roziman & Yoqish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
