export type Language = 'uz' | 'en' | 'ru' | 'tr' | 'ar' | 'kk' | 'ko' | 'zh' | 'es' | 'fr' | 'de';

export interface LanguageInfo {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'uz', name: 'Uzbek', nativeName: 'O‘zbek', flag: '🇺🇿', dir: 'ltr' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақша', flag: '🇰🇿', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
];

export const translations: Record<string, Record<Language, string>> = {
  // Brand & Header
  'brand.title': {
    uz: 'YOSH AVLOD', en: 'YOSH AVLOD', ru: 'YOSH AVLOD', tr: 'YOSH AVLOD',
    ar: 'يوش أفلود', kk: 'YOSH AVLOD', ko: 'YOSH AVLOD', zh: 'YOSH AVLOD',
    es: 'YOSH AVLOD', fr: 'YOSH AVLOD', de: 'YOSH AVLOD',
  },
  'brand.subtitle': {
    uz: 'AI FAMILY LIFE OS', en: 'AI FAMILY LIFE OS', ru: 'AI СЕМЕЙНАЯ ОС', tr: 'AI AİLE YAŞAM OS',
    ar: 'نظام تشغيل الأسرة الذكي', kk: 'AI ОТБАСЫЛЫҚ OS', ko: 'AI 가족 라이프 OS', zh: 'AI 家庭生活系统',
    es: 'AI SISTEMA DE VIDA FAMILIAR', fr: 'AI SYSTÈME DE VIE FAMILIALE', de: 'AI FAMILIEN-LEBENS-OS',
  },
  'header.search_placeholder': {
    uz: 'Qidiruv (Ctrl + K)...', en: 'Search (Ctrl + K)...', ru: 'Поиск (Ctrl + K)...', tr: 'Ara (Ctrl + K)...',
    ar: 'بحث (Ctrl + K)...', kk: 'Іздеу (Ctrl + K)...', ko: '검색 (Ctrl + K)...', zh: '搜索 (Ctrl + K)...',
    es: 'Buscar (Ctrl + K)...', fr: 'Recherche (Ctrl + K)...', de: 'Suche (Ctrl + K)...',
  },
  'header.api_online': {
    uz: 'OpenCode API: Online', en: 'OpenCode API: Online', ru: 'OpenCode API: В сети', tr: 'OpenCode API: Çevrimiçi',
    ar: 'OpenCode API: متصل', kk: 'OpenCode API: Онлайн', ko: 'OpenCode API: 온라인', zh: 'OpenCode API: 在线',
    es: 'OpenCode API: En línea', fr: 'OpenCode API: En ligne', de: 'OpenCode API: Online',
  },
  'header.parent_portal': {
    uz: 'Ota-Ona Kabineti', en: 'Parent Portal', ru: 'Кабинет Родителя', tr: 'Veli Portalı',
    ar: 'بوابة الوالدين', kk: 'Ата-аналар кабинеті', ko: '학부모 포털', zh: '家长中心',
    es: 'Portal de Padres', fr: 'Portail Parents', de: 'Elternportal',
  },
  'header.ai_assistant': {
    uz: 'AI Assistant', en: 'AI Assistant', ru: 'ИИ Ассистент', tr: 'Yapay Zeka Asistanı',
    ar: 'المساعد الذكي', kk: 'AI Көмекші', ko: 'AI 어시스턴트', zh: 'AI 助手',
    es: 'Asistente IA', fr: 'Assistant IA', de: 'KI-Assistent',
  },

  // Sidebar Categories
  'nav.cat.home': {
    uz: 'ASOSIY', en: 'HOME', ru: 'ГЛАВНАЯ', tr: 'ANA SAYFA',
    ar: 'الرئيسية', kk: 'БАСТЫ', ko: '홈', zh: '主页',
    es: 'INICIO', fr: 'ACCUEIL', de: 'START',
  },
  'nav.cat.children': {
    uz: 'FARZANDLAR', en: 'CHILDREN', ru: 'ДЕТИ', tr: 'ÇOCUKLAR',
    ar: 'الأطفال', kk: 'БАЛАЛАР', ko: '자녀', zh: '孩子',
    es: 'HIJOS', fr: 'ENFANTS', de: 'KINDER',
  },
  'nav.cat.family': {
    uz: 'OILA', en: 'FAMILY', ru: 'СЕМЬЯ', tr: 'AİLE',
    ar: 'العائلة', kk: 'ОТБАСЫ', ko: '가족', zh: '家庭',
    es: 'FAMILIA', fr: 'FAMILLE', de: 'FAMILIE',
  },
  'nav.cat.digital_life': {
    uz: 'RAQAMLI HAYOT', en: 'DIGITAL LIFE', ru: 'ЦИФРОВАЯ ЖИЗНЬ', tr: 'DİJİTAL YAŞAM',
    ar: 'الحياة الرقمية', kk: 'ЦИФРЛЫҚ ӨМІР', ko: '디지털 라이프', zh: '数字生活',
    es: 'VIDA DIGITAL', fr: 'VIE NUMÉRIQUE', de: 'DIGITALES LEBEN',
  },
  'nav.cat.growth': {
    uz: 'RIVOJLANISH', en: 'GROWTH', ru: 'РАЗВИТИЕ', tr: 'GELİŞİM',
    ar: 'النمو والتعليم', kk: 'ДАМУ', ko: '성장', zh: '成长与学习',
    es: 'CRECIMIENTO', fr: 'DÉVELOPPEMENT', de: 'WACHSTUM',
  },
  'nav.cat.intelligence': {
    uz: 'AI INTELLEKT', en: 'AI & INTELLIGENCE', ru: 'ИИ ИНТЕЛЛЕКТ', tr: 'YAPAY ZEKA',
    ar: 'الذكاء الاصطناعي', kk: 'AI ИНТЕЛЛЕКТ', ko: '인공지능', zh: 'AI 智能',
    es: 'INTELIGENCIA ARTIFICIAL', fr: 'INTELLIGENCE IA', de: 'KI-INTELLIGENZ',
  },
  'nav.cat.security': {
    uz: 'XAVFSIZLIK', en: 'SECURITY', ru: 'БЕЗОПАСНОСТЬ', tr: 'GÜVENLİK',
    ar: 'الأمان', kk: 'ҚАУІПСІЗДІК', ko: '보안', zh: '安全',
    es: 'SEGURIDAD', fr: 'SÉCURITÉ', de: 'SICHERHEIT',
  },
  'nav.cat.reports': {
    uz: 'HISOBOTLAR', en: 'REPORTS', ru: 'ОТЧЕТЫ', tr: 'RAPORLAR',
    ar: 'التقارير', kk: 'ЕСЕПТЕР', ko: '보고서', zh: '报告',
    es: 'INFORMES', fr: 'RAPPORTS', de: 'BERICHTE',
  },
  'nav.cat.system': {
    uz: 'TIZIM', en: 'SYSTEM', ru: 'СИСТЕМА', tr: 'SİSTEM',
    ar: 'النظام', kk: 'ЖҮЙЕ', ko: '시스템', zh: '系统设置',
    es: 'SISTEMA', fr: 'SYSTÈME', de: 'SYSTEM',
  },

  // Navigation Items
  'nav.face_eye_wellness': {
    uz: 'Face & Eye Wellness', en: 'Face & Eye Wellness', ru: 'Face & Eye Wellness', tr: 'Face & Eye Wellness',
    ar: 'صحة الوجه والعين', kk: 'Face & Eye Wellness', ko: '얼굴 및 눈 건강 AI', zh: '面部与眼部健康 AI',
    es: 'Bienestar Facial y Ocular', fr: 'Bien-être Visuel & Facial', de: 'Gesichts- & Augen-Wellness',
  },
  'nav.smart_recommendations': {
    uz: 'Smart Tavsiyalar', en: 'Smart Recommendations', ru: 'Умные Рекомендации', tr: 'Akıllı Öneriler',
    ar: 'توصيات ذكية', kk: 'Ақылды Ұсыныстар', ko: '스마트 추천', zh: '智能推荐',
    es: 'Recomendaciones Inteligentes', fr: 'Recommandations Intelligentes', de: 'Smarte Empfehlungen',
  },
  'nav.audit_log': {
    uz: 'Audit Log & Xavfsizlik', en: 'Audit Log & History', ru: 'Журнал Аудита', tr: 'Denetim Günlüğü',
    ar: 'سجل التدقيق', kk: 'Аудит Журналы', ko: '감사 로그', zh: '审计日志',
    es: 'Registro de Auditoría', fr: 'Journal d’Audit', de: 'Audit-Protokoll',
  },
  'nav.overview': {
    uz: 'Overview & Command Center', en: 'Overview & Command Center', ru: 'Обзор и Командный Центр', tr: 'Genel Bakış & Komuta Merkezi',
    ar: 'نظرة عامة ومركز التحكم', kk: 'Шолу және Басқару Орталығы', ko: '개요 및 지휘 센터', zh: '总览与控制中心',
    es: 'Resumen y Centro de Control', fr: 'Aperçu & Centre de Commande', de: 'Übersicht & Kontrollzentrum',
  },
  'nav.children': {
    uz: 'Farzandlar', en: 'Children', ru: 'Дети', tr: 'Çocuklar',
    ar: 'الأطفال', kk: 'Балалар', ko: '자녀 관리', zh: '孩子管理',
    es: 'Hijos', fr: 'Enfants', de: 'Kinder',
  },
  'nav.challenges': {
    uz: 'Oilaviy Maqsadlar', en: 'Family Goals & Challenges', ru: 'Семейные Цели', tr: 'Aile Hedefleri',
    ar: 'أهداف وتحديات الأسرة', kk: 'Отбасылық Мақсаттар', ko: '가족 목표 및 챌린지', zh: '家庭目标与挑战',
    es: 'Metas Familiares', fr: 'Objectifs Familiaux', de: 'Familienziele',
  },
  'nav.family_settings': {
    uz: 'Oila Sozlamalari', en: 'Family Settings', ru: 'Настройки Семьи', tr: 'Aile Ayarları',
    ar: 'إعدادات الأسرة', kk: 'Отбасы Баптаулары', ko: '가족 설정', zh: '家庭设置',
    es: 'Ajustes Familiares', fr: 'Paramètres Familiaux', de: 'Familieneinstellungen',
  },
  'nav.devices': {
    uz: 'Ulangan Qurilmalar', en: 'Paired Devices & MDM', ru: 'Устройства и MDM', tr: 'Eşleşen Cihazlar & MDM',
    ar: 'الأجهزة المتصلة و MDM', kk: 'Құрылғылар және MDM', ko: '연결된 기기 및 MDM', zh: '已连接设备与MDM',
    es: 'Dispositivos y MDM', fr: 'Appareils & MDM', de: 'Geräte & MDM',
  },
  'nav.apps': {
    uz: 'Ilovalar Nazorati', en: 'Apps Control', ru: 'Контроль Приложений', tr: 'Uygulama Kontrolü',
    ar: 'التحكم في التطبيقات', kk: 'Қосымшаларды Бақылау', ko: '앱 제어', zh: '应用控制',
    es: 'Control de Aplicaciones', fr: 'Contrôle des Applications', de: 'App-Kontrolle',
  },
  'nav.games': {
    uz: 'O‘yinlar va Limitlar', en: 'Games & Limits', ru: 'Игры и Лимиты', tr: 'Oyunlar ve Limitler',
    ar: 'الألعاب والحدود', kk: 'Ойындар мен Шектеулер', ko: '게임 및 시간 제한', zh: '游戏与限额',
    es: 'Juegos y Límites', fr: 'Jeux & Limites', de: 'Spiele & Limits',
  },
  'nav.screen_time': {
    uz: 'Ekran Vaqti Tahlili', en: 'Screen Time Analytics', ru: 'Анализ Экранного Времени', tr: 'Ekran Süresi Analitiği',
    ar: 'تحليلات وقت الشاشة', kk: 'Экран Уақытының Аналитикасы', ko: '스크린 타임 분석', zh: '屏幕时间分析',
    es: 'Tiempo de Pantalla', fr: 'Temps d’Écran', de: 'Bildschirmzeit-Analyse',
  },
  'nav.activity_history': {
    uz: 'Faoliyat Tarixi', en: 'Activity Log & Telemetry', ru: 'История Активности', tr: 'Etkinlik Geçmişi',
    ar: 'سجل النشاط المباشر', kk: 'Белсенділік Тарихы', ko: '활동 로그 및 원격 측정', zh: '活动历史与遥测',
    es: 'Historial de Actividad', fr: 'Historique d’Activité', de: 'Aktivitätsprotokoll',
  },
  'nav.install_history': {
    uz: 'Yuklamalar Tarixi', en: 'Install / Remove History', ru: 'История Установок', tr: 'Yükleme Geçmişi',
    ar: 'سجل التثبيت والإزالة', kk: 'Орнатулар Тарихы', ko: '설치/삭제 내역', zh: '安装与卸载记录',
    es: 'Historial de Instalación', fr: 'Historique des Téléchargements', de: 'Installationsverlauf',
  },
  'nav.learning': {
    uz: 'O‘qish & Bilim', en: 'Learning & Skills', ru: 'Учеба и Навыки', tr: 'Öğrenme ve Beceriler',
    ar: 'التعلم والمهارات', kk: 'Оқу және Білім', ko: '학습 및 기술', zh: '学习与技能',
    es: 'Aprendizaje y Habilidades', fr: 'Apprentissage & Compétences', de: 'Lernen & Fähigkeiten',
  },
  'nav.future_lab': {
    uz: 'Kelajak Kasblari', en: 'Future Careers Lab', ru: 'Профессии Будущего', tr: 'Geleceğin Meslekleri',
    ar: 'مختبر وظائف المستقبل', kk: 'Болашақ Мамандықтары', ko: '미래 직업 연구소', zh: '未来职业实验室',
    es: 'Carreras del Futuro', fr: 'Métiers du Futur', de: 'Zukunftskarrieren-Labor',
  },
  'nav.schedule': {
    uz: 'Jadval & Rejim', en: 'Schedule & Routine', ru: 'Расписание и Режим', tr: 'Program & Rutin',
    ar: 'الجدول والروتين اليومي', kk: 'Кесте және Тәртіп', ko: '일정 및 일과', zh: '时间表与作息',
    es: 'Horario y Rutina', fr: 'Emploi du Temps', de: 'Zeitplan & Routine',
  },
  'nav.ai_assistant_menu': {
    uz: 'AI Parent Assistant', en: 'AI Parent Assistant', ru: 'ИИ Родительский Помощник', tr: 'Yapay Zeka Ebeveyn Asistanı',
    ar: 'مساعد الوالدين الذكي', kk: 'AI Ата-ана Көмекшісі', ko: 'AI 학부모 어시스턴트', zh: 'AI 家长智能助手',
    es: 'Asistente IA para Padres', fr: 'Assistant IA Parental', de: 'KI-Elternassistent',
  },
  'nav.ai_analytics': {
    uz: 'AI Tahlillar & Insaytlar', en: 'AI Analytics & Insights', ru: 'ИИ Аналитика', tr: 'Yapay Zeka Analitiği',
    ar: 'تحليلات ورؤى الذكاء الاصطناعي', kk: 'AI Аналитика', ko: 'AI 분석 및 인사이트', zh: 'AI 分析与洞察',
    es: 'Análisis e Información de IA', fr: 'Analyses & Insights IA', de: 'KI-Analysen & Einblicke',
  },
  'nav.capability_matrix': {
    uz: 'Capability Matrix', en: 'Device Capability Matrix', ru: 'Матрица Возможностей', tr: 'Cihaz Yetenek Matrisi',
    ar: 'مصفوفة إمكانيات الأجهزة', kk: 'Құрылғы Мүмкіндіктері', ko: '기기 기능 매트릭스', zh: '设备功能矩阵',
    es: 'Matriz de Capacidades', fr: 'Matrice de Capacités', de: 'Gerätefähigkeitsmatrix',
  },
  'nav.reports': {
    uz: 'Hisobotlar (PDF/CSV)', en: 'Reports Generator (PDF/CSV)', ru: 'Генератор Отчетов', tr: 'Rapor Oluşturucu',
    ar: 'توليد التقارير (PDF/CSV)', kk: 'Есептер Шығару', ko: '보고서 생성기 (PDF/CSV)', zh: '报告生成器 (PDF/CSV)',
    es: 'Generador de Informes', fr: 'Générateur de Rapports', de: 'Berichtsgenerator',
  },
  'nav.notifications': {
    uz: 'Bildirishnomalar', en: 'Notifications Center', ru: 'Центр Уведомлений', tr: 'Bildirimler',
    ar: 'مركز الإشعارات', kk: 'Хабарламалар Орталығы', ko: '알림 센터', zh: '通知中心',
    es: 'Centro de Notificaciones', fr: 'Centre de Notifications', de: 'Benachrichtigungszentrale',
  },
  'nav.security': {
    uz: 'Xavfsizlik & PIN', en: 'Security & PIN Lock', ru: 'Безопасность и PIN', tr: 'Güvenlik & PIN',
    ar: 'الأمان وقفل PIN', kk: 'Қауіпсіздік және PIN', ko: '보안 및 PIN 잠금', zh: '安全与PIN锁',
    es: 'Seguridad y PIN', fr: 'Sécurité & Code PIN', de: 'Sicherheit & PIN-Sperre',
  },
  'nav.trust_center': {
    uz: 'Trust & Privacy Center', en: 'Trust & Privacy Center', ru: 'Центр Доверия и Приватности', tr: 'Güven ve Gizlilik Merkezi',
    ar: 'مركز الثقة والخصوصية', kk: 'Сенім және Құпиялылық', ko: '신뢰 및 개인정보 보호 센터', zh: '信任与隐私中心',
    es: 'Centro de Confianza y Privacidad', fr: 'Centre de Confiance & Confidentialité', de: 'Vertrauens- & Datenschutzcenter',
  },

  // Dashboard Welcome & KPIs
  'dash.welcome_title': {
    uz: 'Xayrli kun, Ota-ona! 👋', en: 'Good day, Parents! 👋', ru: 'Добрый день, Родители! 👋', tr: 'İyi günler, Anne-Baba! 👋',
    ar: 'طاب يومكم، أيها الآباء! 👋', kk: 'Қайырлы күн, Ата-ана! 👋', ko: '좋은 하루 되세요, 학부모님! 👋', zh: '家长您好！👋',
    es: '¡Buen día, Padres! 👋', fr: 'Bonne journée, Parents ! 👋', de: 'Guten Tag, Eltern! 👋',
  },
  'dash.welcome_subtitle': {
    uz: 'Bugun oilangizning raqamli hayotini bir qarashda boshqaring.',
    en: 'Manage your family’s digital life at a single glance today.',
    ru: 'Управляйте цифровой жизнью вашей семьи в один клик.',
    tr: 'Bugün ailenizin dijital yaşamını tek bir bakışta yönetin.',
    ar: 'أدر الحياة الرقمية لعائلتك بلمحة واحدة اليوم.',
    kk: 'Бүгін отбасыңыздың цифрлық өмірін бір қарағанда басқарыңыз.',
    ko: '오늘 가족의 디지털 라이프를 한눈에 관리하세요.',
    zh: '今天一目了然地管理您家庭的数字生活。',
    es: 'Gestione la vida digital de su familia de un vistazo hoy.',
    fr: 'Gérez la vie numérique de votre famille en un coup d’œil aujourd’hui.',
    de: 'Verwalten Sie das digitale Leben Ihrer Familie heute auf einen Blick.',
  },
  'dash.active_child': {
    uz: 'Faol Farzand', en: 'Active Child', ru: 'Активный Ребенок', tr: 'Aktif Çocuk',
    ar: 'الطفل النشط', kk: 'Белсенді Бала', ko: '선택된 자녀', zh: '当前孩子',
    es: 'Hijo Activo', fr: 'Enfant Actif', de: 'Aktives Kind',
  },
  'kpi.screen_time': {
    uz: 'Ekran Vaqti', en: 'Screen Time', ru: 'Экранное Время', tr: 'Ekran Süresi',
    ar: 'وقت الشاشة', kk: 'Экран Уақыты', ko: '스크린 타임', zh: '屏幕时间',
    es: 'Tiempo de Pantalla', fr: 'Temps d’Écran', de: 'Bildschirmzeit',
  },
  'kpi.learning_time': {
    uz: 'O‘qish Vaqti', en: 'Learning Time', ru: 'Время Учебы', tr: 'Öğrenme Süresi',
    ar: 'وقت التعلم', kk: 'Оқу Уақыты', ko: '학습 시간', zh: '学习时间',
    es: 'Tiempo de Estudio', fr: 'Temps d’Étude', de: 'Lernzeit',
  },
  'kpi.gaming_time': {
    uz: 'O‘yin Vaqti', en: 'Gaming Time', ru: 'Игровое Время', tr: 'Oyun Süresi',
    ar: 'وقت الألعاب', kk: 'Ойын Уақыты', ko: '게임 시간', zh: '游戏时间',
    es: 'Tiempo de Juego', fr: 'Temps de Jeu', de: 'Spielzeit',
  },
  'kpi.digital_balance': {
    uz: 'Raqamli Balans', en: 'Digital Wellbeing', ru: 'Цифровой Баланс', tr: 'Dijital Denge',
    ar: 'التوازن الرقمي', kk: 'Цифрлық Баланс', ko: '디지털 웰빙', zh: '数字健康指数',
    es: 'Bienestar Digital', fr: 'Équilibre Numérique', de: 'Digitale Balance',
  },

  // Quick Actions
  'actions.quick_title': {
    uz: 'Tezkor Amallar', en: 'Quick Actions', ru: 'Быстрые Действия', tr: 'Hızlı Eylemler',
    ar: 'الإجراءات السريعة', kk: 'Жылдам Әрекеттер', ko: '빠른 실행', zh: '快捷操作',
    es: 'Acciones Rápidas', fr: 'Actions Rapides', de: 'Schnellaktionen',
  },
  'actions.all_active': {
    uz: 'Barcha buyruqlar faol', en: 'All commands active', ru: 'Все команды активны', tr: 'Tüm komutlar aktif',
    ar: 'جميع الأوامر نشطة', kk: 'Барлық пәрмендер белсенді', ko: '모든 명령 활성화됨', zh: '所有指令已就绪',
    es: 'Todos los comandos activos', fr: 'Toutes les commandes actives', de: 'Alle Befehle aktiv',
  },
  'actions.lock_device': {
    uz: 'Qurilmani Bloklash', en: 'Lock Device', ru: 'Заблокировать', tr: 'Cihazı Kilitle',
    ar: 'قفل الجهاز', kk: 'Құрылғыны Бұғаттау', ko: '기기 즉시 잠금', zh: '锁定设备',
    es: 'Bloquear Dispositivo', fr: 'Verrouiller l’Appareil', de: 'Gerät sperren',
  },
  'actions.study_mode': {
    uz: 'Dars Rejimi', en: 'Study Mode', ru: 'Режим Учебы', tr: 'Ders Modu',
    ar: 'وضع الدراسة', kk: 'Оқу Режимі', ko: '공부 모드', zh: '学习模式',
    es: 'Modo Estudio', fr: 'Mode Étude', de: 'Lernmodus',
  },
  'actions.location': {
    uz: 'Joylashuv', en: 'Location', ru: 'Геолокация', tr: 'Konum',
    ar: 'الموقع الجغرافي', kk: 'Орналасқан Жері', ko: '실시간 위치', zh: '实时位置',
    es: 'Ubicación', fr: 'Localisation', de: 'Standort',
  },
  'actions.send_message': {
    uz: 'Xabar Yuborish', en: 'Send Reminder', ru: 'Отправить Сообщение', tr: 'Mesaj Gönder',
    ar: 'إرسال تذكير', kk: 'Хабарлама Жіберу', ko: '메시지 전송', zh: '发送提醒',
    es: 'Enviar Mensaje', fr: 'Envoyer un Message', de: 'Nachricht senden',
  },

  // Children Status
  'children.status_title': {
    uz: 'Farzandlarim Holati', en: 'Children Status', ru: 'Статус Детей', tr: 'Çocuklarımın Durumu',
    ar: 'حالة أطفالي', kk: 'Балаларымның Күйі', ko: '자녀 상태 현황', zh: '孩子当前状态',
    es: 'Estado de los Hijos', fr: 'Statut des Enfants', de: 'Status der Kinder',
  },
  'children.add_new': {
    uz: '+ Yangi Farzand Qo‘shish', en: '+ Add New Child', ru: '+ Добавить Ребенка', tr: '+ Yeni Çocuk Ekle',
    ar: '+ إضافة طفل جديد', kk: '+ Жаңа Бала Қосу', ko: '+ 새 자녀 등록', zh: '+ 添加新孩子',
    es: '+ Añadir Nuevo Hijo', fr: '+ Ajouter un Nouvel Enfant', de: '+ Neues Kind hinzufügen',
  },
  'children.view_all': {
    uz: 'Barchasini ko‘rish', en: 'View All', ru: 'Посмотреть Всех', tr: 'Tümünü Gör',
    ar: 'عرض الكل', kk: 'Барлығын көру', ko: '모두 보기', zh: '查看全部',
    es: 'Ver Todo', fr: 'Voir Tout', de: 'Alle ansehen',
  },

  // Activity & AI Assistant
  'timeline.today_activity': {
    uz: 'Bugungi Faoliyat', en: 'Today’s Activity', ru: 'Сегодняшняя Активность', tr: 'Bugünkü Etkinlik',
    ar: 'نشاط اليوم', kk: 'Бүгінгі Белсенділік', ko: '오늘의 활동 타임라인', zh: '今日活动时间线',
    es: 'Actividad de Hoy', fr: 'Activité du Jour', de: 'Heutige Aktivität',
  },
  'ai.assistant_title': {
    uz: 'AI Parent Assistant', en: 'AI Parent Assistant', ru: 'ИИ Родительский Помощник', tr: 'Yapay Zeka Ebeveyn Asistanı',
    ar: 'مساعد الوالدين الذكي', kk: 'AI Ата-ана Көмекшісі', ko: 'AI 학부모 어시스턴트', zh: 'AI 家长助手',
    es: 'Asistente IA para Padres', fr: 'Assistant IA Parental', de: 'KI-Elternassistent',
  },
  'ai.recommendation': {
    uz: 'AI Tavsiya', en: 'AI Recommendation', ru: 'Рекомендация ИИ', tr: 'Yapay Zeka Tavsiyesi',
    ar: 'توصية الذكاء الاصطناعي', kk: 'AI Ұсынысы', ko: 'AI 추천 가이드', zh: 'AI 建议指南',
    es: 'Recomendación de IA', fr: 'Recommandation IA', de: 'KI-Empfehlung',
  },
  'ai.ask_placeholder': {
    uz: 'Oila yoki farzandlar bo‘yicha savol bering...',
    en: 'Ask a question about your family or kids...',
    ru: 'Задайте вопрос о семье или детях...',
    tr: 'Aileniz veya çocuklarınız hakkında soru sorun...',
    ar: 'اطرح سؤالاً حول عائلتك أو أطفالك...',
    kk: 'Отбасыңыз немесе балаларыңыз туралы сұрақ қойыңыз...',
    ko: '가족이나 자녀에 대해 질문해 보세요...',
    zh: '询问关于家庭或孩子的问题...',
    es: 'Haga una pregunta sobre su familia o hijos...',
    fr: 'Posez une question sur votre famille ou vos enfants...',
    de: 'Stellen Sie eine Frage zu Ihrer Familie oder Ihren Kindern...',
  },

  // Common Toasts & Feedback
  'toast.lang_changed': {
    uz: 'Til muvaffaqiyatli almashtirildi', en: 'Language switched successfully', ru: 'Язык успешно изменен', tr: 'Dil başarıyla değiştirildi',
    ar: 'تم تغيير اللغة بنجاح', kk: 'Тіл сәтті ауыстырылды', ko: '언어가 성공적으로 변경되었습니다', zh: '语言切换成功',
    es: 'Idioma cambiado con éxito', fr: 'Langue changée avec succès', de: 'Sprache erfolgreich geändert',
  },
  'toast.settings_saved': {
    uz: 'Sozlamalar saqlandi', en: 'Settings saved successfully', ru: 'Настройки сохранены', tr: 'Ayarlar kaydedildi',
    ar: 'تم حفظ الإعدادات', kk: 'Баптаулар сақталды', ko: '설정이 저장되었습니다', zh: '设置已成功保存',
    es: 'Ajustes guardados', fr: 'Paramètres enregistrés', de: 'Einstellungen gespeichert',
  },
  'toast.device_locked': {
    uz: 'Qurilma muvaffaqiyatli bloklandi!', en: 'Device locked successfully!', ru: 'Устройство успешно заблокировано!', tr: 'Cihaz başarıyla kilitlendi!',
    ar: 'تم قفل الجهاز بنجاح!', kk: 'Құрылғы сәтті бұғатталды!', ko: '기기가 성공적으로 잠겼습니다!', zh: '设备锁定成功！',
    es: '¡Dispositivo bloqueado con éxito!', fr: 'Appareil verrouillé avec succès !', de: 'Gerät erfolgreich gesperrt!',
  },
  'toast.study_mode_on': {
    uz: 'Dars rejimi yoqildi! 🎓', en: 'Study mode activated! 🎓', ru: 'Режим учебы активирован! 🎓', tr: 'Ders modu etkinleştirildi! 🎓',
    ar: 'تم تفعيل وضع الدراسة! 🎓', kk: 'Оқу режимі қосылды! 🎓', ko: '공부 모드가 활성화되었습니다! 🎓', zh: '学习模式已启动！🎓',
    es: '¡Modo de estudio activado! 🎓', fr: 'Mode étude activé ! 🎓', de: 'Lernmodus aktiviert! 🎓',
  },
  'toast.reminder_sent': {
    uz: 'Farzand qurilmasiga eslatma yuborildi', en: 'Reminder sent to child’s device', ru: 'Напоминание отправлено на устройство ребенка', tr: 'Çocuğun cihazına hatırlatıcı gönderildi',
    ar: 'تم إرسال التذكير إلى جهاز الطفل', kk: 'Баланың құрылғысына ескерту жіберілді', ko: '자녀 기기로 알림이 전송되었습니다', zh: '已向孩子设备发送提醒',
    es: 'Recordatorio enviado al dispositivo', fr: 'Rappel envoyé sur l’appareil', de: 'Erinnerung an das Gerät gesendet',
  },
  'ui.close': {
    uz: 'Yopish', en: 'Close', ru: 'Закрыть', tr: 'Kapat',
    ar: 'إغلاق', kk: 'Жабу', ko: '닫기', zh: '关闭',
    es: 'Cerrar', fr: 'Fermer', de: 'Schließen',
  },
  'ui.save': {
    uz: 'Saqlash', en: 'Save', ru: 'Сохранить', tr: 'Kaydet',
    ar: 'حفظ', kk: 'Сақтау', ko: '저장', zh: '保存',
    es: 'Guardar', fr: 'Enregistrer', de: 'Speichern',
  },
  'ui.cancel': {
    uz: 'Bekor qilish', en: 'Cancel', ru: 'Отмена', tr: 'İptal',
    ar: 'إلغاء', kk: 'Бас тарту', ko: '취소', zh: '取消',
    es: 'Cancelar', fr: 'Annuler', de: 'Abbrechen',
  },
};
