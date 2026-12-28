/* Nazzel Landing Page — Interactive Canvas, Scroll-Linked 3D, Magnetic Buttons, Playable Studio & Bilingual i18n */

const I18N = {
  en: {
    navFeatures: 'Features',
    navStudio: 'Media Studio',
    navCompare: 'Why Nazzel',
    navDownload: 'Download',
    navCta: 'Download Free',
    heroBadge: 'v0.2.1 · Open Source · Windows, macOS & Linux',
    heroTitle1: 'Download anything.',
    heroTitle2: 'Convert offline. Zero ads.',
    heroDesc:
      'Nazzel is a fast, native desktop media downloader & offline FFmpeg studio. Grab 4K videos, full playlists, and AI-ready transcripts from 1,000+ sites with zero trackers.',
    heroDownloadBtn: 'Download for Windows',
    heroGithubBtn: 'Star on GitHub',
    tryLiveLbl: 'Try live preview:',
    scenPlaylist: '50-Video Course',
    scen4k: 'YouTube 4K',
    scenQueue: 'Live Queue',
    scenStudio: 'AI Transcript',
    featKicker: 'Engineered for Speed & Craft',
    featTitle: 'Everything you wished downloaders had.',
    featSub: 'Built from the ground up as a native desktop product — no sketchy websites, no popups, no watermarks.',
    f1Title: 'Power-User Playlist Manager',
    f1Desc:
      'Select custom ranges (e.g. 5→20), invert or reverse order, filter by title, auto-create numbered folders (01, 02…) with live path preview, and queue everything in exact FIFO order.',
    chipRange: 'Range 1 → 50',
    chipFolder: 'Auto-Folder (01, 02)',
    chipReverse: 'Reverse Order',
    chipCalc: 'Study Calc',
    f2Title: '4K, 60fps & Split Chapters',
    f2Desc:
      'Auto-detects real available tiers from 4K 2160p down to 240p & lossless FLAC/MP3, auto-cuts SponsorBlock ads, embeds AR/EN captions, and splits long courses by YouTube Chapters.',
    f3Title: 'Self-Healing Engine',
    f3Desc:
      'Manages yt-dlp, FFmpeg, FFprobe & Deno automatically with SHA-256 checksum verification, one-click Auto-Fix, and post-download FFprobe integrity checks.',
    f4Title: 'Native Desktop Craft · 3 Themes & Full Arabic RTL',
    f4Desc:
      'Frameless Electron window, native OS file dialogs, System Tray, Ctrl+K Command Palette, and instant switching between Obsidian Dark, Midnight Slate & Snow Light.',
    studioKicker: '6 Built-In Offline Utilities · Interactive Demo',
    studioTitle: 'Media Tools Studio',
    studioSub: 'Try the interactive controls below — powered locally by FFmpeg, FFprobe & yt-dlp with zero file uploads.',
    stTgTitle: 'Target Size Compressor',
    stTgSub: 'Exact 8MB Discord / 16MB WhatsApp',
    stClTitle: 'Playlist Study Calc',
    stClSub: '1x–2x speeds & finish date planner',
    stTrTitle: 'Transcript Extractor',
    stTrSub: 'Clean AI text & .SRT captions',
    stMgTitle: 'Lossless Video Merger',
    stMgSub: 'Join clips in seconds, zero re-encode',
    stCvTitle: 'HD Cover Grabber',
    stCvSub: 'Extract max-res video thumbnails',
    stPrTitle: 'FFprobe Inspector',
    stPrSub: 'Codecs, bitrate, FPS & streams',
    cmpKicker: 'Stop Fighting Ad-Filled Websites',
    cmpTitle: 'Why switch to Nazzel?',
    cmpSub: 'Online downloader websites throttle your speed, cap resolution, and hijack your tabs. Nazzel runs natively on your machine.',
    cmpBadBadge: 'OLD WAY',
    cmpBadTitle: 'Online Downloader Sites',
    cmpB1: 'Aggressive popups, fake download buttons & malware redirects',
    cmpB2: 'Capped at 720p or muted 1080p — no 4K 60fps merging',
    cmpB3: 'One video at a time — no full playlists or numbered folders',
    cmpB4: 'Must upload your private files to unknown servers to compress/convert',
    cmpB5: 'Randomly stops working with zero error details',
    cmpGoodBadge: 'NAZZEL NATIVE',
    cmpGoodTitle: 'Nazzel Desktop & Studio',
    cmpG1: '100% Free, MIT Open Source — zero ads, zero tracking, forever',
    cmpG2: 'True 4K 2160p 60fps, lossless audio & automatic SponsorBlock cut',
    cmpG3: 'Full 100+ video playlists with range picker, auto-folders & FIFO queue',
    cmpG4: '6 local offline FFmpeg tools — Target Size MB, Merger, AI Transcripts',
    cmpG5: 'Self-healing SHA-256 verified engine + FFprobe file integrity check',
    dlKicker: 'Free Forever · MIT License',
    dlTitle: 'Get Nazzel on your machine.',
    dlSub: 'Native Electron desktop app for Windows, macOS & Linux. Zero Node.js or Python installation required.',
    statSites: 'Supported Sites',
    statTools: 'Offline Studio Tools',
    statTests: 'Automated Tests',
    statAds: 'Ads & Trackers',
    ctaTitle: 'Built in the open. Crafted for everyone.',
    ctaDesc: 'Inspect the source code, request features, or contribute on GitHub. Nazzel is 100% open-source under the MIT License.',
    ctaDl: 'Download Nazzel',
    ctaGh: 'Explore on GitHub',
    ctaSupport: 'Support Project',
    supKicker: '100% Free · Zero Ads',
    supTitle: 'Support Nazzel Development',
    supSub: 'Nazzel is free forever with zero ads or paywalls. If it saves you time, you can support the developer directly.',
    supGlobal: 'Global · 0% Fees',
    supBinanceLbl: 'Binance Pay ID (UID)',
    supEgypt: 'Egypt · Instant',
    supVodafoneLbl: 'Vodafone Cash Wallet',
    copyBtn: 'Copy',
  },
  ar: {
    navFeatures: 'المميزات',
    navStudio: 'استوديو الميديا',
    navCompare: 'ليه Nazzel؟',
    navDownload: 'التحميل',
    navCta: 'حمّل مجانًا',
    heroBadge: 'v0.2.1 · مفتوح المصدر · ويندوز وماك ولينكس',
    heroTitle1: 'حمّل أي محتوى.',
    heroTitle2: 'حوّل بدون إنترنت. بدون إعلانات.',
    heroDesc:
      'Nazzel تطبيق سطح مكتب سريع ومفتوح المصدر لتحميل الفيديوهات وقوائم التشغيل واستخراج النصوص للذكاء الاصطناعي ومعالجة الميديا بـ FFmpeg محليًا بالكامل.',
    heroDownloadBtn: 'تحميل لنظام Windows',
    heroGithubBtn: 'ادعمنا على GitHub',
    tryLiveLbl: 'جرّب المعاينة الحية:',
    scenPlaylist: 'كورس 50 فيديو',
    scen4k: 'فيديو يوتيوب 4K',
    scenQueue: 'قائمة الانتظار',
    scenStudio: 'نص الذكاء الاصطناعي',
    featKicker: 'مصمم للسرعة والإتقان',
    featTitle: 'كل ما كنت تتمناه في برنامج تحميل.',
    featSub: 'منتج سطح مكتب حقيقي من الصفر — بدون مواقع مشبوهة ولا نوافذ منبثقة ولا علامات مائية.',
    f1Title: 'مدير قوائم تشغيل احترافي',
    f1Desc:
      'حدد نطاقًا مخصصًا (مثل 5 ← 20)، اعكس الترتيب، ابحث بالعنوان، أنشئ مجلدات مرقّمة تلقائيًا (01, 02…) مع معاينة حية لمسار الحفظ وتنزيل بنفس الترتيب الدقيق.',
    chipRange: 'نطاق 1 ← 50',
    chipFolder: 'مجلد مرقّم (01, 02)',
    chipReverse: 'عكس الترتيب',
    chipCalc: 'حاسبة المذاكرة',
    f2Title: 'دقة 4K و 60fps وتقسيم الفصول',
    f2Desc:
      'يكتشف كل الجودات الحقيقية من 4K حتى 240p وصوت FLAC/MP3 نقي، يحذف إعلانات الرعاة تلقائيًا، يدمج الترجمة العربية والإنجليزية، ويقسّم المحاضرات حسب فصول يوتيوب.',
    f3Title: 'محرك ذكي يصلح نفسه تلقائيًا',
    f3Desc:
      'يدير yt-dlp و FFmpeg و FFprobe و Deno تلقائيًا مع تحقق SHA-256، وإصلاح تلقائي بضغطة واحدة، وفحص سلامة كل ملف بعد اكتمال التحميل.',
    f4Title: 'تطبيق سطح مكتب أصلي · 3 ثيمات وعربي RTL كامل',
    f4Desc:
      'نافذة أصلية مخصصة، نافذة اختيار ملفات Windows 11، أيقونة System Tray، لوحة أوامر Ctrl+K، و 3 ثيمات متقنة (Obsidian و Midnight و Snow Light).',
    studioKicker: '6 أدوات مدمجة بدون إنترنت · تجربة تفاعلية',
    studioTitle: 'استوديو أدوات الميديا',
    studioSub: 'جرّب السلايدرز والأزرار بالأسفل — كل الأدوات تعمل محليًا على جهازك بدون رفع أي ملف.',
    stTgTitle: 'ضغط لحجم محدد (MB)',
    stTgSub: '8MB ديسكورد أو 16MB واتساب بالظبط',
    stClTitle: 'حاسبة مدة البلاي ليست',
    stClSub: 'سرعات 1x–2x وخطة مذاكرة يومية',
    stTrTitle: 'مستخرج النص والترجمة',
    stTrSub: 'نص نظيف لـ ChatGPT/Gemini وملف .SRT',
    stMgTitle: 'دامج الفيديوهات السريع',
    stMgSub: 'دمج فوري بدون فقدان جودة',
    stCvTitle: 'ساحب صور الغلاف HD',
    stCvSub: 'استخراج الغلاف بأعلى دقة ممكنة',
    stPrTitle: 'فاحص الملفات FFprobe',
    stPrSub: 'الكوديكس، البت ريت، الدقة والمسارات',
    cmpKicker: 'وداعًا للمواقع المزعجة',
    cmpTitle: 'ليه تنتقل إلى Nazzel؟',
    cmpSub: 'مواقع التحميل الأونلاين تبطئ سرعتك وتقيّد الجودة وتملأ جهازك إعلانات. Nazzel يعمل محليًا بكامل سرعة جهازك.',
    cmpBadBadge: 'الطريقة القديمة',
    cmpBadTitle: 'مواقع التحميل الأونلاين',
    cmpB1: 'نوافذ منبثقة مزعجة وأزرار تحميل وهمية وإعادة توجيه خطيرة',
    cmpB2: 'محدودة بجودة 720p أو 1080p بدون صوت — لا يوجد دمج 4K 60fps',
    cmpB3: 'فيديو واحد فقط في كل مرة — لا توجد قوائم تشغيل أو مجلدات مرقّمة',
    cmpB4: 'تضطر لرفع ملفاتك الخاصة لسيرفرات مجهولة لضغطها أو تحويلها',
    cmpB5: 'تتوقف فجأة بدون سبب واضح أو تفاصيل للخطأ',
    cmpGoodBadge: 'تطبيق NAZZEL الأصلي',
    cmpGoodTitle: 'تطبيق Nazzel واستوديو الميديا',
    cmpG1: 'مجاني 100% ومفتوح المصدر برخصة MIT — بدون إعلانات أو تتبع للأبد',
    cmpG2: 'دقة 4K 60fps حقيقية وصوت نقي وحذف تلقائي لإعلانات الرعاة',
    cmpG3: 'تحميل كورسات 100+ فيديو مع تحديد النطاق ومجلدات مرقّمة بنفس الترتيب',
    cmpG4: '6 أدوات FFmpeg بدون إنترنت — ضغط لحجم محدد ودمج واستخراج نصوص',
    cmpG5: 'محرك يصلح نفسه تلقائيًا مع تحقق SHA-256 وفحص سلامة FFprobe',
    dlKicker: 'مجاني للأبد · رخصة MIT',
    dlTitle: 'ثبّت Nazzel على جهازك الآن.',
    dlSub: 'تطبيق سطح مكتب أصلي لـ Windows و macOS و Linux. لا يتطلب تثبيت Node.js أو Python.',
    statSites: 'موقع مدعوم',
    statTools: 'أدوات استوديو محلية',
    statTests: 'اختبار آلي ناجح',
    statAds: 'إعلانات أو تتبع',
    ctaTitle: 'مبني بشفافية. ومصمم للجميع.',
    ctaDesc: 'تصفح الكود المصدري، اقترح مزايا جديدة، أو ساهم في التطوير على GitHub. مشروع Nazzel مفتوح المصدر 100% برخصة MIT.',
    ctaDl: 'حمّل Nazzel مجانًا',
    ctaGh: 'استعرض على GitHub',
    ctaSupport: 'ادعم المشروع',
    supKicker: 'مجاني 100% · بدون إعلانات',
    supTitle: 'ادعم تطوير Nazzel',
    supSub: 'البرنامج مجاني للأبد بدون أي إعلانات أو قيود. لو البرنامج وفر عليك وقت ومجهود، تقدر تدعم المطور مباشرة.',
    supGlobal: 'عالميًا · بدون عمولة',
    supBinanceLbl: 'معرّف Binance Pay (UID)',
    supEgypt: 'داخل مصر · فوري',
    supVodafoneLbl: 'رقم محفظة فودافون كاش',
    copyBtn: 'نسخ',
  },
};

let currentLang = 'en';
let activeStudioKey = 'target';
let activeOs = 'win';

/* 1. 60fps Interactive Constellation Canvas */
(function initConstellation() {
  const canvas = document.getElementById('constellationCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, pts = [];
  const mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(72, Math.floor((w * h) / 21000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.1 + Math.random() * 1.1,
    }));
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

  function draw() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const nearMouse = dm < 170;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nearMouse ? p.r * 1.6 : p.r, 0, Math.PI * 2);
        ctx.fillStyle = nearMouse ? `rgba(56,189,248,${0.85 - dm / 210})` : 'rgba(255,255,255,0.16)';
        ctx.fill();

        if (nearMouse) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56,189,248,${(1 - dm / 170) * 0.26})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 115) * 0.055})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* 2. Scroll Progress Beam + Scroll-Linked 3D Mockup Unfold */
const scrollProgEl = document.getElementById('scrollProgress');
const beamFrame = document.querySelector('.beam-frame');
const stage = document.getElementById('mockupStage');
let mouseTiltX = 0, mouseTiltY = 0;

function updateScrollFX() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (scrollProgEl) scrollProgEl.style.width = pct.toFixed(2) + '%';

  if (beamFrame && stage) {
    const r = stage.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight * 0.72)));
    const scrollRotX = (1 - progress) * 11;
    const scale = 0.95 + progress * 0.05;
    beamFrame.style.transform = `rotateX(${(scrollRotX + mouseTiltX).toFixed(2)}deg) rotateY(${mouseTiltY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
  }
}
window.addEventListener('scroll', updateScrollFX, { passive: true });
updateScrollFX();

if (stage) {
  stage.addEventListener('mousemove', (e) => {
    const r = stage.getBoundingClientRect();
    mouseTiltY = ((e.clientX - r.left) / r.width - 0.5) * 5.5;
    mouseTiltX = -((e.clientY - r.top) / r.height - 0.5) * 4.5;
    updateScrollFX();
  });
  stage.addEventListener('mouseleave', () => {
    mouseTiltX = 0; mouseTiltY = 0;
    updateScrollFX();
  });
}

/* 3. Magnetic Buttons */
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
  });
});

/* 4. Interactive Hero Scenarios (Typewriter + Live Card Switch) */
const SCENARIOS = {
  playlist: {
    tab: 'download',
    url: 'https://youtube.com/playlist?list=PL_CompTIA_A_Plus',
    chip: 'YouTube Playlist',
    card: `
      <div class="mock-mc-top">
        <div>
          <span class="m-tag accent">PLAYLIST · 12 / 50</span><span class="m-tag">6h 24m</span><span class="m-tag ok">Numbered Folder ON</span>
          <div class="mock-mc-title">Complete Full-Stack Engineering Course (4K)</div>
        </div>
        <span class="mock-cta-btn sm">Download (12)</span>
      </div>
      <div class="mock-qualities"><span class="mq active">4K</span><span class="mq">2K</span><span class="mq">1080p</span><span class="mq">720p</span><span class="mq">MP3</span></div>
      <div class="mock-save-line">📁 G:/Courses / Full-Stack Engineering / 01 - Architecture.mp4</div>`,
  },
  video4k: {
    tab: 'download',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    chip: 'YouTube · 4K 60fps',
    card: `
      <div class="mock-mc-top">
        <div>
          <span class="m-tag accent">4K 2160p 60fps</span><span class="m-tag">428.4 MB</span><span class="m-tag ok">SponsorBlock ON</span>
          <div class="mock-mc-title">Building Ultra-Fast Native Desktop Apps (2026)</div>
        </div>
        <span class="mock-cta-btn sm">Download MP4</span>
      </div>
      <div class="mock-qualities"><span class="mq active">4K · 428MB</span><span class="mq">1440p · 212MB</span><span class="mq">1080p · 118MB</span><span class="mq">Split Chapters</span><span class="mq">AR/EN Subs</span></div>
      <div class="mock-save-line">📁 G:/Downloads / Building Ultra-Fast Native Desktop Apps.mp4</div>`,
  },
  queue: { tab: 'queue' },
  studio: { tab: 'studio' },
};

function switchMockTab(tab) {
  document.querySelectorAll('[data-mock-tab]').forEach((b) => b.classList.toggle('active', b.dataset.mockTab === tab));
  document.querySelectorAll('.mock-pane').forEach((p) => p.classList.toggle('active', p.id === 'mock-' + tab));
}

let typeTimer = null;
function applyScenario(key) {
  const sc = SCENARIOS[key] || SCENARIOS.playlist;
  document.querySelectorAll('[data-scenario]').forEach((b) => b.classList.toggle('active', b.dataset.scenario === key));
  switchMockTab(sc.tab);
  if (sc.tab === 'download') {
    document.getElementById('mockPlatChip').textContent = sc.chip;
    document.getElementById('mockMediaCard').innerHTML = sc.card;
    const urlEl = document.getElementById('typedUrl');
    if (typeTimer) clearInterval(typeTimer);
    let idx = 0;
    urlEl.textContent = '';
    typeTimer = setInterval(() => {
      idx += 3;
      urlEl.textContent = sc.url.slice(0, idx);
      if (idx >= sc.url.length) {
        urlEl.textContent = sc.url;
        clearInterval(typeTimer);
      }
    }, 16);
  }
}
document.querySelectorAll('[data-scenario]').forEach((b) => b.addEventListener('click', () => applyScenario(b.dataset.scenario)));
document.querySelectorAll('[data-mock-tab]').forEach((b) => b.addEventListener('click', () => switchMockTab(b.dataset.mockTab)));
applyScenario('playlist');

/* Live Animated Queue Progress inside Mockup */
let simPct = 68.4;
setInterval(() => {
  simPct += 1.5;
  if (simPct > 99.6) simPct = 12.0;
  const fill = document.getElementById('mockFill1');
  const pct = document.getElementById('mockPct1');
  const spd = document.getElementById('mockSpeedLive');
  if (fill) fill.style.width = simPct.toFixed(1) + '%';
  if (pct) pct.textContent = simPct.toFixed(1) + '%';
  if (spd) spd.textContent = (7.4 + Math.sin(simPct) * 1.9).toFixed(1) + ' MB/s';
}, 850);

/* Live Theme Swatches */
const appWin = document.getElementById('appWindow');
document.querySelectorAll('[data-preview-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-preview-theme]').forEach((b) => b.classList.toggle('active', b === btn));
    if (appWin) appWin.setAttribute('data-mock-theme', btn.dataset.previewTheme);
  });
});

/* Cursor Spotlight on Bento Cards */
document.querySelectorAll('.bento-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* 5. Playable Media Tools Studio (Interactive Sliders & Speed Pickers!) */
let targetMb = 8;
let studySpeed = 1.5;
let dailyMin = 60;

function renderStudioStage(key) {
  activeStudioKey = key;
  const stageEl = document.getElementById('studioStage');
  stageEl.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

  if (key === 'target') {
    const bitrateKbps = Math.max(180, Math.round((targetMb * 8192) / 120 - 128));
    const savedPct = Math.max(5, Math.round((1 - targetMb / 148.6) * 100));
    stageEl.innerHTML = `
      <div class="stage-demo-card">
        <div class="stage-demo-title">${currentLang === 'ar' ? 'الضغط لحجم محدد بالظبط (جرّب السلايدر!)' : 'Target File Size Compressor (Try the slider!)'}</div>
        <div class="stage-demo-sub">${currentLang === 'ar' ? 'اختر 8MB لديسكورد أو 16MB لواتساب أو اسحب لأي حجم، و FFmpeg يحسب البت ريت الدقيق فورًا.' : 'Pick 8MB Discord, 16MB WhatsApp, or drag to any MB — FFmpeg calculates the exact video bitrate locally.'}</div>
        <div class="demo-box" dir="ltr">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <span>Input: <strong style="color:#fafafa">screen_recording_4k.mp4 (148.6 MB)</strong></span>
            <strong style="color:#38bdf8">Target: ${targetMb} MB</strong>
          </div>
          <div class="play-presets">
            <button class="play-pill ${targetMb === 8 ? 'active' : ''}" data-mb="8">8 MB (Discord)</button>
            <button class="play-pill ${targetMb === 16 ? 'active' : ''}" data-mb="16">16 MB (WhatsApp)</button>
            <button class="play-pill ${targetMb === 25 ? 'active' : ''}" data-mb="25">25 MB (Email)</button>
            <button class="play-pill ${targetMb === 50 ? 'active' : ''}" data-mb="50">50 MB (HQ)</button>
          </div>
          <input type="range" class="play-slider" id="mbSlider" min="4" max="80" value="${targetMb}" />
          <div class="mock-bar"><div class="mock-fill ok" style="width:${Math.min(100, (targetMb / 80) * 100)}%"></div></div>
          <div style="color:#22c55e">✓ Output: ${(targetMb * 0.97).toFixed(1)} MB · Video ${bitrateKbps} kbps + 128k AAC · Saved ${savedPct}%</div>
        </div>
      </div>`;
    stageEl.querySelectorAll('[data-mb]').forEach((b) =>
      b.addEventListener('click', () => { targetMb = Number(b.dataset.mb); renderStudioStage('target'); }),
    );
    document.getElementById('mbSlider').addEventListener('input', (e) => {
      targetMb = Number(e.target.value);
      renderStudioStage('target');
    });
    return;
  }

  if (key === 'calc') {
    const baseMin = 1122; // 18h 42m
    const adjMin = Math.round(baseMin / studySpeed);
    const hrs = Math.floor(adjMin / 60);
    const mins = adjMin % 60;
    const days = Math.max(1, Math.ceil(adjMin / dailyMin));
    stageEl.innerHTML = `
      <div class="stage-demo-card">
        <div class="stage-demo-title">${currentLang === 'ar' ? 'حاسبة مدة الكورسات (جرّب السرعات!)' : 'Playlist Study Calculator (Try speeds!)'}</div>
        <div class="stage-demo-sub">${currentLang === 'ar' ? 'اختر سرعة المشاهدة ووقتك اليومي لمعرفة موعد انتهاء الكورس بدقة.' : 'Switch playback speed and daily study time to see your exact finish schedule live.'}</div>
        <div class="demo-box" dir="ltr">
          <div>Course: <strong style="color:#fafafa">45 videos · Original 18h 42m</strong></div>
          <div class="play-presets">
            ${[1.0, 1.25, 1.5, 1.75, 2.0].map((s) => `<button class="play-pill ${studySpeed === s ? 'active' : ''}" data-spd="${s}">${s}x</button>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#8a8a96">
            <span>Daily study: <strong style="color:#fafafa">${dailyMin} min/day</strong></span>
            <span>Watch time at ${studySpeed}x: <strong style="color:#38bdf8">${hrs}h ${mins}m</strong></span>
          </div>
          <input type="range" class="play-slider" id="dailySlider" min="30" max="180" step="15" value="${dailyMin}" />
          <div style="color:#22c55e">✓ Finish entire 45-video course in <strong>${days} days</strong></div>
        </div>
      </div>`;
    stageEl.querySelectorAll('[data-spd]').forEach((b) =>
      b.addEventListener('click', () => { studySpeed = Number(b.dataset.spd); renderStudioStage('calc'); }),
    );
    document.getElementById('dailySlider').addEventListener('input', (e) => {
      dailyMin = Number(e.target.value);
      renderStudioStage('calc');
    });
    return;
  }

  const STATIC_DEMOS = {
    transcript: {
      title: { en: 'Transcript & Captions Extractor', ar: 'مستخرج النص والترجمة (Transcript)' },
      sub: {
        en: 'Paste any YouTube lecture → get clean plain text ready for ChatGPT/Gemini or timestamped .SRT.',
        ar: 'الصق رابط أي محاضرة يوتيوب ← احصل على نص نظيف جاهز للتلخيص في ChatGPT/Gemini أو ملف ترجمة .SRT.',
      },
      body: `<div class="demo-box" dir="ltr"><div style="color:#38bdf8;margin-bottom:6px">✓ Extracted 2,840 words · Arabic &amp; English</div>"In this lecture, we design a fault-tolerant distributed download pipeline using atomic staging, SHA-256 verification, and resumable partial transfers..."<div style="margin-top:12px;display:flex;gap:8px"><span class="m-tag accent">Copy for AI</span><span class="m-tag">Save .TXT</span><span class="m-tag">Save .SRT</span></div></div>`,
    },
    merge: {
      title: { en: 'Lossless Video Merger', ar: 'دامج الفيديوهات السريع بدون فقدان جودة' },
      sub: {
        en: 'Select multiple clips via native Windows 11 Explorer, reorder them, and concat with zero quality loss.',
        ar: 'اختر عدة مقاطع من نافذة Windows 11، رتبها فوق/تحت، وادمجها في ثواني بدون إعادة ترميز.',
      },
      body: `<div class="demo-box" dir="ltr"><div><span class="m-tag accent">01</span> Part1_Intro.mp4 (42.1 MB)</div><div><span class="m-tag accent">02</span> Part2_Demo.mp4 (88.4 MB)</div><div><span class="m-tag accent">03</span> Part3_Summary.mp4 (31.0 MB)</div><div style="margin-top:10px;color:#22c55e">✓ Merged in 1.4s (-c copy · 161.5 MB · 0% quality loss)</div></div>`,
    },
    cover: {
      title: { en: 'HD Cover & Thumbnail Grabber', ar: 'ساحب صور الغلاف بأعلى دقة HD' },
      sub: {
        en: 'Grab the original uncompressed max-resolution cover image from any YouTube, TikTok, or Vimeo video.',
        ar: 'استخرج واحفظ صورة الغلاف الأصلية بأعلى دقة ممكنة من أي فيديو على يوتيوب أو تيك توك أو فيميو.',
      },
      body: `<div class="demo-box" dir="ltr"><div style="color:#38bdf8">✓ Resolved maxresdefault.jpg (1280×720 · 246 KB)</div><div style="margin-top:8px;display:flex;gap:8px"><span class="m-tag accent">Save Image</span><span class="m-tag">Copy Direct URL</span></div></div>`,
    },
    probe: {
      title: { en: 'FFprobe Media Inspector', ar: 'فاحص ملفات الميديا (FFprobe)' },
      sub: {
        en: 'Inspect container format, video/audio codecs, resolution, bitrate, and streams of any local file.',
        ar: 'افحص صيغة الملف، كوديكس الفيديو والصوت، الدقة، البت ريت، وعدد المسارات لأي ملف على جهازك.',
      },
      body: `<div class="demo-box" dir="ltr">Format: MP4 · Duration: 19m 42s · Size: 214.8 MB<br/>Video: AV1 · 3840×2160 · 60fps · 1,420 kbps<br/>Audio: OPUS · 48 kHz Stereo · 160 kbps · Streams: 2</div>`,
    },
  };
  const d = STATIC_DEMOS[key] || STATIC_DEMOS.transcript;
  stageEl.innerHTML = `<div class="stage-demo-card"><div class="stage-demo-title">${d.title[currentLang]}</div><div class="stage-demo-sub">${d.sub[currentLang]}</div>${d.body}</div>`;
}
document.querySelectorAll('[data-st]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-st]').forEach((b) => b.classList.toggle('active', b === btn));
    renderStudioStage(btn.dataset.st);
  });
});
renderStudioStage('target');

/* Cross-Platform Download Switcher — Live GitHub Releases Integration */
const RELEASES_PAGE = 'https://github.com/Itsmhmod/nazzel/releases/latest';
let liveRelease = { tag: 'v0.2.1', assets: [] };

function findAsset(predicate) {
  return (liveRelease.assets || []).find((a) => predicate(String(a.name || '').toLowerCase())) || null;
}

function fmtSizeMb(bytes) {
  return bytes && bytes > 0 ? (bytes / (1024 * 1024)).toFixed(1) + ' MB' : '';
}

const OS_DATA = {
  win: {
    en: {
      title: 'Nazzel for Windows (x64)',
      desc: 'Native Windows installer (NSIS) or zero-install Portable .exe with automatic yt-dlp & FFmpeg setup.',
      installCmd: 'irm https://itsmhmod.github.io/nazzel/install.ps1 | iex',
      buttons: () => {
        const setup = findAsset((n) => n.includes('windows') && n.includes('setup') && n.endsWith('.exe'));
        const portable = findAsset((n) => n.includes('windows') && n.includes('portable') && n.endsWith('.exe'));
        return [
          { label: 'Download Installer (.exe)', url: setup?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(setup?.size), primary: true },
          { label: 'Download Portable (.exe)', url: portable?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(portable?.size), primary: false },
        ];
      },
    },
    ar: {
      title: 'Nazzel لنظام Windows (x64)',
      desc: 'مثبّت ويندوز رسمي أو نسخة محمولة Portable بدون تثبيت مع إعداد تلقائي لـ yt-dlp و FFmpeg.',
      installCmd: 'irm https://itsmhmod.github.io/nazzel/install.ps1 | iex',
      buttons: () => {
        const setup = findAsset((n) => n.includes('windows') && n.includes('setup') && n.endsWith('.exe'));
        const portable = findAsset((n) => n.includes('windows') && n.includes('portable') && n.endsWith('.exe'));
        return [
          { label: 'تحميل المثبّت (.exe)', url: setup?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(setup?.size), primary: true },
          { label: 'تحميل النسخة المحمولة (Portable)', url: portable?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(portable?.size), primary: false },
        ];
      },
    },
  },
  mac: {
    en: {
      title: 'Nazzel for macOS (Apple Silicon & Intel)',
      desc: 'Native .dmg app bundle for M1/M2/M3/M4 & Intel Macs with automatic SHA-256 verified FFmpeg setup.',
      installCmd: 'curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash',
      buttons: () => {
        const arm = findAsset((n) => n.includes('macos') && n.includes('arm64') && n.endsWith('.dmg'));
        const x64 = findAsset((n) => n.includes('macos') && n.includes('x64') && n.endsWith('.dmg'));
        return [
          { label: 'Apple Silicon (.dmg)', url: arm?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(arm?.size), primary: true },
          { label: 'Intel Mac (.dmg)', url: x64?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(x64?.size), primary: false },
        ];
      },
    },
    ar: {
      title: 'Nazzel لنظام macOS (Apple Silicon و Intel)',
      desc: 'حزمة .dmg أصلية لأجهزة Apple Silicon و Intel مع تثبيت تلقائي لـ FFmpeg وتحقق SHA-256.',
      installCmd: 'curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash',
      buttons: () => {
        const arm = findAsset((n) => n.includes('macos') && n.includes('arm64') && n.endsWith('.dmg'));
        const x64 = findAsset((n) => n.includes('macos') && n.includes('x64') && n.endsWith('.dmg'));
        return [
          { label: 'تحميل Apple Silicon (.dmg)', url: arm?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(arm?.size), primary: true },
          { label: 'تحميل Intel Mac (.dmg)', url: x64?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(x64?.size), primary: false },
        ];
      },
    },
  },
  linux: {
    en: {
      title: 'Nazzel for Linux (x64)',
      desc: 'Universal AppImage and Debian/Ubuntu .deb package — works out of the box on Ubuntu, Fedora, Arch & more.',
      installCmd: 'curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash',
      buttons: () => {
        const appimg = findAsset((n) => n.endsWith('.appimage'));
        const deb = findAsset((n) => n.endsWith('.deb'));
        const list = [
          { label: 'Download AppImage', url: appimg?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(appimg?.size), primary: true },
        ];
        if (deb) {
          list.push({ label: 'Download .deb (Ubuntu/Debian)', url: deb.browser_download_url, size: fmtSizeMb(deb.size), primary: false });
        }
        return list;
      },
    },
    ar: {
      title: 'Nazzel لنظام Linux (x64)',
      desc: 'حزمة AppImage شاملة وملف .deb لـ Ubuntu و Debian و Fedora و Arch.',
      installCmd: 'curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash',
      buttons: () => {
        const appimg = findAsset((n) => n.endsWith('.appimage'));
        const deb = findAsset((n) => n.endsWith('.deb'));
        const list = [
          { label: 'تحميل AppImage', url: appimg?.browser_download_url || RELEASES_PAGE, size: fmtSizeMb(appimg?.size), primary: true },
        ];
        if (deb) {
          list.push({ label: 'تحميل .deb (Ubuntu/Debian)', url: deb.browser_download_url, size: fmtSizeMb(deb.size), primary: false });
        }
        return list;
      },
    },
  },
  source: {
    en: {
      title: 'Build Desktop App from Source',
      desc: 'Clone the MIT-licensed repository and launch Nazzel locally with Node.js 22+.',
      cmd: 'git clone https://github.com/Itsmhmod/nazzel.git && cd nazzel && npm ci && npm run build && npm run desktop',
      btn: 'View Source on GitHub',
    },
    ar: {
      title: 'تشغيل وبناء البرنامج من المصدر',
      desc: 'انسخ المستودع مفتوح المصدر وشغّل Nazzel محليًا باستخدام Node.js 22+.',
      cmd: 'git clone https://github.com/Itsmhmod/nazzel.git && cd nazzel && npm ci && npm run build && npm run desktop',
      btn: 'تصفح الكود على GitHub',
    },
  },
};

function renderOsTab(osKey) {
  activeOs = osKey;
  const d = OS_DATA[osKey][currentLang];
  const sums = findAsset((n) => n.includes('sha256'));
  const sumsLink = sums?.browser_download_url || RELEASES_PAGE;

  if (d.cmd) {
    document.getElementById('osContent').innerHTML = `
      <div class="os-card-inner">
        <h3 style="font-size:18px;font-weight:800">${d.title}</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-top:4px">${d.desc}</p>
        <div class="os-cmd-box" dir="ltr">
          <code>${d.cmd}</code>
          <button class="cli-copy-btn" id="copyOsCmdBtn">${currentLang === 'ar' ? 'نسخ' : 'Copy'}</button>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:16px">
          <a href="https://github.com/Itsmhmod/nazzel" target="_blank" rel="noopener" class="btn-primary">${d.btn}</a>
          <span style="font-size:12px;color:var(--muted)">MIT Open Source · Node.js 22+</span>
        </div>
      </div>`;
    document.getElementById('copyOsCmdBtn').addEventListener('click', async () => {
      await navigator.clipboard.writeText(d.cmd).catch(() => {});
      document.getElementById('copyOsCmdBtn').textContent = currentLang === 'ar' ? 'تم!' : 'Copied!';
    });
    return;
  }

  const btns = d.buttons();
  document.getElementById('osContent').innerHTML = `
    <div class="os-card-inner">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <h3 style="font-size:18px;font-weight:800">${d.title}</h3>
        <span style="font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38bdf8">${liveRelease.tag}</span>
      </div>
      <p style="font-size:13.5px;color:var(--muted);margin-top:6px">${d.desc}</p>
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:18px">
        ${btns
          .map(
            (b) =>
              `<a href="${b.url}" target="_blank" rel="noopener" class="${b.primary ? 'btn-primary' : 'btn-secondary'}">${b.label}${b.size ? ` <span style="opacity:0.72;font-size:12px">(${b.size})</span>` : ''}</a>`,
          )
          .join('')}
      </div>
      ${
        d.installCmd
          ? `<div style="margin-top:16px">
              <div style="font-size:11.5px;color:var(--muted);margin-bottom:6px">${currentLang === 'ar' ? 'أو ثبّته بسطر واحد من الـ Terminal (مع تحقق SHA-256):' : 'Or install via one-line terminal command (SHA-256 verified):'}</div>
              <div class="os-cmd-box" dir="ltr" style="margin-top:0">
                <code>${d.installCmd}</code>
                <button class="cli-copy-btn" id="copyOsInstallBtn">${currentLang === 'ar' ? 'نسخ' : 'Copy'}</button>
              </div>
            </div>`
          : ''
      }
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.08)">
        <a href="${sumsLink}" target="_blank" rel="noopener" style="font-size:12px;color:var(--muted);text-decoration:underline">✓ DESKTOP_SHA256SUMS.txt</a>
        <a href="${RELEASES_PAGE}" target="_blank" rel="noopener" style="font-size:12px;color:var(--muted)">${currentLang === 'ar' ? 'عرض كل الإصدارات على GitHub ←' : 'All releases on GitHub →'}</a>
      </div>
    </div>`;
  const copyInstallBtn = document.getElementById('copyOsInstallBtn');
  if (copyInstallBtn && d.installCmd) {
    copyInstallBtn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(d.installCmd).catch(() => {});
      copyInstallBtn.textContent = currentLang === 'ar' ? 'تم!' : 'Copied!';
      setTimeout(() => { copyInstallBtn.textContent = currentLang === 'ar' ? 'نسخ' : 'Copy'; }, 1600);
    });
  }
}

fetch('https://api.github.com/repos/Itsmhmod/nazzel/releases/latest')
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    if (data && data.tag_name) {
      liveRelease = { tag: data.tag_name, assets: Array.isArray(data.assets) ? data.assets : [] };
      renderOsTab(activeOs);
    }
  })
  .catch(() => {});
document.querySelectorAll('[data-os]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-os]').forEach((b) => b.classList.toggle('active', b === btn));
    renderOsTab(btn.dataset.os);
  });
});
renderOsTab('win');

/* Language Switcher */
function applyLang(lang) {
  currentLang = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
  });
  document.getElementById('langToggle').textContent = currentLang === 'ar' ? 'EN' : 'عربي';
  const heroCopyLbl = document.getElementById('copyHeroCliLbl');
  if (heroCopyLbl) heroCopyLbl.textContent = currentLang === 'ar' ? 'نسخ' : 'Copy';
  renderStudioStage(activeStudioKey);
  renderOsTab(activeOs);
}
document.getElementById('langToggle').addEventListener('click', () => applyLang(currentLang === 'en' ? 'ar' : 'en'));

const copyHeroCliBtn = document.getElementById('copyHeroCliBtn');

/* Mobile Navigation Drawer */
const navBurger = document.getElementById('navBurger');
const mobileDrawer = document.getElementById('mobileDrawer');
if (navBurger && mobileDrawer) {
  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    navBurger.setAttribute('aria-expanded', 'false');
  };
  navBurger.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    navBurger.setAttribute('aria-expanded', String(isOpen));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  window.addEventListener('resize', () => { if (window.innerWidth > 960) closeDrawer(); });
}
document.querySelectorAll('[data-copy-val]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copyVal || '';
    await navigator.clipboard.writeText(val).catch(() => {});
    btn.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
    setTimeout(() => { btn.textContent = currentLang === 'ar' ? 'نسخ' : 'Copy'; }, 1700);
  });
});
const heroCliCodeEl = document.getElementById('heroCliCode');
if (heroCliCodeEl && !/win/i.test(navigator.platform || navigator.userAgent || '')) {
  heroCliCodeEl.textContent = 'curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash';
}
if (copyHeroCliBtn) {
  copyHeroCliBtn.addEventListener('click', async () => {
    const cmd = document.getElementById('heroCliCode')?.textContent || '';
    await navigator.clipboard.writeText(cmd).catch(() => {});
    const lbl = document.getElementById('copyHeroCliLbl');
    if (lbl) {
      lbl.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
      setTimeout(() => { lbl.textContent = currentLang === 'ar' ? 'نسخ' : 'Copy'; }, 1800);
    }
  });
}

/* Scroll Reveal + Animated Number Counters */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        entry.target.querySelectorAll('[data-count]').forEach((el) => {
          if (el.dataset.done) return;
          el.dataset.done = '1';
          const target = Number(el.dataset.count);
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / 1100);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (target >= 1000 ? '+' : '');
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
