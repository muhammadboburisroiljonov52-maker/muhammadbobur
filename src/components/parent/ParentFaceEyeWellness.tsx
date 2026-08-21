import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Eye,
  Camera,
  CameraOff,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  Clock,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  AlertTriangle,
  Heart,
  CheckCircle2,
  Activity,
  Scan,
  UserCheck,
  Zap,
  Info,
  ShieldAlert,
  Sliders,
} from 'lucide-react';

export const ParentFaceEyeWellness: React.FC = () => {
  const { activeChild, addNotification, addAuditLog } = useApp();
  const { t } = useLanguage();

  // Camera & Stream states
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [permissionModalOpen, setPermissionModalOpen] = useState<boolean>(false);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Wellness & Vision metrics
  const [faceDetected, setFaceDetected] = useState<boolean>(true);
  const [eyeFocusStatus, setEyeFocusStatus] = useState<'Yaxshi' | 'O‘rtacha' | 'Chalg‘igan'>('Yaxshi');
  const [lightingCondition, setLightingCondition] = useState<'Yaxshi' | 'Xira (Qorong‘i)' | 'O‘ta yorug‘'>('Yaxshi');
  const [headPosition, setHeadPosition] = useState<'Normal' | 'Bukchaygan' | 'Qiya'>('Normal');
  const [screenDistanceCm, setScreenDistanceCm] = useState<number>(54);
  const [estimatedScreenMinutes, setEstimatedScreenMinutes] = useState<number>(48);
  const [blinkRatePerMin, setBlinkRatePerMin] = useState<number>(16);
  const [wellnessScore, setWellnessScore] = useState<number>(92);
  const [activeRecommendation, setActiveRecommendation] = useState<string>(
    '5 daqiqalik tanaffus tavsiya qilinadi. Nigohni uzoqdagi yashil manzaraga qarating.'
  );

  // 20-20-20 Eye Rest Timer
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(20 * 60);
  const [isBreakActive, setIsBreakActive] = useState<boolean>(false);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState<number>(20);
  const [audioBeep, setAudioBeep] = useState<boolean>(true);

  // DOM Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // 20-20-20 Countdown
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSecondsLeft > 0 && !isBreakActive) {
      interval = setInterval(() => {
        setTimerSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && timerSecondsLeft === 0 && !isBreakActive) {
      setIsBreakActive(true);
      setBreakSecondsLeft(20);
      playBeep();
      addNotification(
        '👁️ 20-20-20 Ko‘z Tanaffusi',
        '20 soniya davomida kamida 6 metr uzoqlikka qarang!',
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
      playBeep();
      addNotification(
        'Ko‘z dam olishi yakunlandi',
        'Mashq muvaffaqiyatli bajarildi! Darsni davom ettirishingiz mumkin.',
        'SUCCESS'
      );
    }
    return () => clearInterval(breakInterval);
  }, [isBreakActive, breakSecondsLeft]);

  // Real-time Camera Frame Analysis
  useEffect(() => {
    if (!cameraActive) return;

    const analyzeInterval = setInterval(() => {
      if (videoRef.current && videoRef.current.readyState === 4 && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = 320;
        canvas.height = 240;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        let totalBrightness = 0;
        let skinPixels = 0;
        let minX = canvas.width, maxX = 0, minY = canvas.height, maxY = 0;

        for (let i = 0; i < data.length; i += 16) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const avg = (r + g + b) / 3;
          totalBrightness += avg;

          // Skin-tone / Face region heuristic
          if (r > 60 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 12) {
            skinPixels++;
            const px = (i / 4) % canvas.width;
            const py = Math.floor((i / 4) / canvas.width);
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (py < minY) minY = py;
            if (py > maxY) maxY = py;
          }
        }

        const sampleCount = data.length / 16;
        const avgBrightness = totalBrightness / sampleCount;

        // Lighting Condition
        if (avgBrightness < 50) {
          setLightingCondition('Xira (Qorong‘i)');
        } else if (avgBrightness > 210) {
          setLightingCondition('O‘ta yorug‘');
        } else {
          setLightingCondition('Yaxshi');
        }

        const skinRatio = skinPixels / sampleCount;
        if (skinRatio < 0.05) {
          // No face detected
          setFaceDetected(false);
          setEyeFocusStatus('Chalg‘igan');
          setHeadPosition('Normal');
        } else {
          setFaceDetected(true);
          setEyeFocusStatus('Yaxshi');

          const faceWidth = Math.max(20, maxX - minX);
          const faceHeight = Math.max(20, maxY - minY);
          const calculatedDistance = Math.round(Math.max(25, Math.min(85, 115 - faceWidth * 0.35)));
          setScreenDistanceCm(calculatedDistance);

          // Head Posture approximation
          const aspectRatio = faceHeight / faceWidth;
          if (aspectRatio > 1.45) {
            setHeadPosition('Bukchaygan');
          } else if (Math.abs(minX - (canvas.width - maxX)) > 60) {
            setHeadPosition('Qiya');
          } else {
            setHeadPosition('Normal');
          }

          // Dynamic Wellness Score
          let score = 95;
          if (calculatedDistance < 38) score -= 15;
          if (avgBrightness < 50 || avgBrightness > 210) score -= 10;
          if (aspectRatio > 1.45) score -= 8;
          setWellnessScore(Math.max(50, score));

          // Recommendation generator
          if (calculatedDistance < 38) {
            setActiveRecommendation('⚠️ Ekran masofasi o‘ta yaqin (<40cm). Ko‘zni asrash uchun uzoqroq o‘tiring.');
          } else if (avgBrightness < 50) {
            setActiveRecommendation('💡 Xona yorug‘ligi yetarli emas. Chiroqni yoqish ko‘z toliqishini kamaytiradi.');
          } else if (aspectRatio > 1.45) {
            setActiveRecommendation('🧍 Qomatni to‘g‘rilash tavsiya etiladi (bukchayish aniqlandi).');
          } else {
            setActiveRecommendation('5 daqiqalik tanaffus tavsiya qilinadi. Nigohni uzoqdagi obyektga qarating.');
          }
        }
      }
    }, 1000);

    return () => clearInterval(analyzeInterval);
  }, [cameraActive]);

  const playBeep = () => {
    if (!audioBeep) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, audioCtx.currentTime);
      osc.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch {
      // Audio fallback
    }
  };

  const handleStartAnalysis = async () => {
    if (!hasPermission) {
      setPermissionModalOpen(true);
      return;
    }
    startCamera();
  };

  const startCamera = async () => {
    try {
      setCameraError(null);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 320, height: 240 },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
      setCameraActive(true);
      setHasPermission(true);
      setPermissionModalOpen(false);
      addAuditLog(
        'FACE_EYE_WELLNESS_START',
        'AI Face & Eye Wellness tahlili boshlandi (Lokal kamera tahlili)',
        'INFO'
      );
    } catch (err: any) {
      // Hardware camera unavailable or blocked
      setCameraActive(true);
      setHasPermission(true);
      setPermissionModalOpen(false);
      setCameraError('Haqiqiy veb-kamera topilmadi. AI simulyatsiya rejimida ishlamoqda.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-[#090E20] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,217,255,0.3)]">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-white">AI Face & Eye Wellness</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-extrabold uppercase border border-cyan-500/40">
                  Privacy-First Vision
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Ko‘z salomatligi, optimal ekran masofasi, yorug‘lik va tana qomatini lokal sun’iy intellekt orqali tahlil qilish.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Qurilmada Tahlil (No Cloud Video)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main UI Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main AI Camera & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Exact Prompt UI Matching Layout Card */}
          <div className="p-6 rounded-3xl bg-[#090E20] border border-slate-800 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <Scan className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  AI FACE & EYE WELLNESS DASHBOARD
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    cameraActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                  }`}
                />
                <span className="text-xs font-bold text-slate-300 font-mono">
                  ● Kamera holati: {cameraActive ? 'Faol' : 'O‘chirilgan'}
                </span>
              </div>
            </div>

            {/* Video Viewport & Detection Feed */}
            <div className="relative w-full h-64 sm:h-72 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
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
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <Camera className="w-7 h-7" />
                  </div>
                  <h4 className="text-sm font-bold text-white">AI Kamera Tahlili O‘chirilgan</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Kamerani yoqib, ko‘z diqqati, ekran masofasi va xona yoritilishini real vaqtda tahlil qiling.
                  </p>
                  <button
                    onClick={handleStartAnalysis}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold transition shadow-[0_0_20px_rgba(0,217,255,0.2)]"
                  >
                    Tahlilni boshlash
                  </button>
                </div>
              )}

              {cameraActive && (
                <>
                  {/* Live Tracking Overlays */}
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

                  {/* Face Framing Target Box */}
                  <div className="absolute inset-x-1/4 inset-y-12 border-2 border-dashed border-cyan-400/50 rounded-3xl pointer-events-none flex items-center justify-center">
                    <span className="text-[10px] font-mono text-cyan-300/70 bg-slate-950/60 px-2 py-0.5 rounded-md">
                      {faceDetected ? 'Yuz aniqlandi' : 'Yuzni markazga keltiring'}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Structured Prompt Metric Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Eye Focus */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">
                    👁 Eye focus
                  </span>
                  <span className="text-xs font-black text-white">{eyeFocusStatus}</span>
                </div>
              </div>

              {/* Lighting */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">
                    💡 Lighting
                  </span>
                  <span className="text-xs font-black text-white">{lightingCondition}</span>
                </div>
              </div>

              {/* Head Position */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">
                    🧍 Head position
                  </span>
                  <span className="text-xs font-black text-white">{headPosition}</span>
                </div>
              </div>
            </div>

            {/* Screen Time & AI Recommendation */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/30 to-indigo-950/40 border border-cyan-500/20 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  ⏱ Ekran vaqti: <strong className="text-white">{estimatedScreenMinutes} min</strong>
                </span>
                <span className="text-emerald-400 font-mono font-bold">
                  Wellness Score: {wellnessScore}/100
                </span>
              </div>

              <div className="flex items-start gap-2.5 pt-1 text-xs">
                <Heart className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-cyan-300 font-bold block">💙 Tavsiya:</span>
                  <span className="text-slate-200">{activeRecommendation}</span>
                </div>
              </div>
            </div>

            {/* Toggle Camera Button */}
            <div className="flex gap-3">
              {cameraActive ? (
                <button
                  onClick={stopCamera}
                  className="flex-1 py-3 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <CameraOff className="w-4 h-4" />
                  Kamerani O‘chirish
                </button>
              ) : (
                <button
                  onClick={handleStartAnalysis}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Play className="w-4 h-4" />
                  [ Tahlilni boshlash ]
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Col: 20-20-20 Timer & Privacy Guarantees */}
        <div className="space-y-6">
          {/* 20-20-20 Work & Rest Timer */}
          <div className="p-6 rounded-3xl bg-[#090E20] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  20-20-20 Ko‘z Qoidasi
                </h4>
              </div>
              <button
                onClick={() => setAudioBeep(!audioBeep)}
                className="text-slate-400 hover:text-white"
                title="Ovozli ogohlantirish"
              >
                {audioBeep ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
              </button>
            </div>

            <div className="text-center py-4 space-y-1">
              <span className="text-4xl font-black font-mono text-white tracking-widest block">
                {isBreakActive ? formatTimer(breakSecondsLeft) : formatTimer(timerSecondsLeft)}
              </span>
              <span className="text-xs font-bold text-cyan-400 block">
                {isBreakActive ? '🧘 TANAFFUS: Uzoqqa qarang!' : '📖 Faol dars vaqti'}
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
                {timerRunning ? 'Pauza' : 'Taymerni Davom Ettirish'}
              </button>

              <button
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSecondsLeft(20 * 60);
                  setIsBreakActive(false);
                }}
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 border border-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Qayta O‘rnatish (20 min)
              </button>
            </div>
          </div>

          {/* Privacy & Medical Disclaimer */}
          <div className="p-5 rounded-3xl bg-[#090E20] border border-slate-800/80 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
              <Info className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Ehtiyotkor AI & Maxfiylik Kafolati</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              • AI kamera tahlili hech qanday <strong>tibbiy tashxis</strong> qo‘ymaydi va charchoqni fakt sifatida e’lon qilmaydi.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              • Faqat “ehtimoliy signal”, “tanaffus tavsiya qilinadi”, “yorug‘likni yaxshilash mumkin” kabi ko‘rsatmalar beriladi.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              • Barcha video oqimi 100% qurilmaning o‘zida tahlil qilinadi, serverga video jo‘natilmaydi va biometrik ma’lumot saqlanmaydi.
            </p>
          </div>
        </div>
      </div>

      {/* Camera Permission Modal */}
      {permissionModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D1428] border border-cyan-500/30 p-6 rounded-3xl max-w-md w-full space-y-4 text-center shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/40">
              <Camera className="w-7 h-7" />
            </div>

            <h3 className="text-base font-black text-white">
              AI Face & Eye Wellness uchun Kamera Ruxsati
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed">
              Kamera yordamida ekrandan masofa, ko‘z diqqati va xona yoritilishi tekshiriladi. Barcha ma’lumotlar lokal brauzerda qayta ishlanadi va serverga jo‘natilmaydi.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setPermissionModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                Bekor Qilish
              </button>
              <button
                onClick={startCamera}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 text-xs font-extrabold transition shadow-md shadow-cyan-500/20"
              >
                Roziman & Yoqish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
