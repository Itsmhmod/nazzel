export function renderDesktopClientScript(token: string, version: string): string {
  const safeToken = JSON.stringify(token);
  const safeVersion = JSON.stringify(version);

  return `
const TOKEN = ${safeToken};
const VERSION = ${safeVersion};

const SVG = {
  play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  folder: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  download: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  retry: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  x: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
};

const THEMES = ['obsidian', 'midnight', 'snow'];
const THEME_NAMES = { obsidian: 'Obsidian', midnight: 'Midnight', snow: 'Snow Light' };

const state = {
  view: 'download',
  inputMode: 'single',
  theme: localStorage.getItem('nazzel-theme-v2') || 'obsidian',
  lang: localStorage.getItem('nazzel-lang') || 'en',
  media: null,
  selectedPlaylistIds: new Set(),
  playlistSearch: '',
  playlistPreset: 'best',
  playlistReverse: false,
  playlistFolderName: '',
  playlistRangeFrom: 1,
  playlistRangeTo: 1,
  formatFilter: 'all',
  showAllFormats: false,
  showInlineTrim: false,
  scheduledStartAt: null,
  watchlist: [],
  jobs: [],
  history: [],
  historyFilter: 'all',
  toolOp: 'to-mp3',
  mergeFiles: [],
  transcriptData: null,
  transcriptView: 'plain',
  calcPlaylist: null,
  calcFrom: 1,
  calcTo: 1,
  calcDailyMins: 60,
  calcStudySpeed: 1.25,
  customOutputDir: '',
  customPrefix: '',
  analyzeController: null,
  pro: (() => {
    const defaults = {
      embedSubtitles: false,
      saveSubtitlesFile: false,
      subtitleLangs: 'en.*,ar.*',
      embedMetadata: true,
      autoFolder: true,
      sponsorBlock: false,
      splitChapters: false,
      autoPasteAnalyze: true,
      clipboardWatcher: false,
      audioFormat: 'mp3',
      containerFormat: 'mp4',
      cookiesFromBrowser: '',
      rateLimit: '',
      proxy: '',
      clipStart: '',
      clipEnd: ''
    };
    try {
      const saved = JSON.parse(localStorage.getItem('nazzel-pro-v1') || 'null');
      return saved && typeof saved === 'object' ? { ...defaults, ...saved } : defaults;
    } catch { return defaults; }
  })()
};

const I18N = {
  en: {
    dropHint: 'Drop a link anywhere to analyze',
    cmdPh: 'Search commands, views, or themes...',
    navDownload: 'Download',
    navQueue: 'Queue',
    navTools: 'Tools',
    navHistory: 'History',
    navSettings: 'Settings',
    openSourceBadge: 'Open Source',
    heroSub: 'Download videos, playlists & audio from YouTube, TikTok, X, Instagram & 1,000+ sites',
    urlPh: 'Paste any video or playlist link...',
    batchPh: 'Paste multiple URLs — one per line...',
    paste: 'Paste',
    clearBtn: 'Clear',
    analyze: 'Analyze',
    modeSingle: 'Single / Playlist',
    modeBatch: 'Multiple Links',
    formatLbl: 'Format:',
    formatRulesTip: 'Configure default format, subtitles & speed',
    openDownloadsBtn: 'Saved Files',
    openDownloadsTip: 'Open where downloaded files are saved',
    moreSitesPill: '+1,000 sites',
    engineReadyShort: 'Engine Ready',
    cmdHintShort: 'Commands',
    autoPasteLbl: 'Auto-Analyze on Global Paste',
    autoPasteHint: 'Pressing Ctrl+V anywhere in Nazzel immediately analyzes the copied link',
    clipWatchLbl: 'Smart Clipboard Watcher',
    clipWatchHint: 'Detect copied YouTube, TikTok, X or Instagram links automatically with a 1-click Analyze pill',
    clipDetectedLbl: 'Video link copied',
    updateYtdlpBtn: 'Update yt-dlp',
    downloadUpdateBtn: 'Download Update',
    scheduleSetBtn: 'Schedule',
    resetDefaultsBtn: 'Reset Defaults',
    stGeneral: 'General',
    stAppearance: 'Appearance',
    stRules: 'Download Rules',
    stEngine: 'Engine & Repair',
    openBtn: 'Open',
    desktopIntegrationLbl: 'Desktop Integration',
    desktopIntegrationHint: 'Create a Windows desktop icon or enable completion alerts',
    supportTitle: 'Support Nazzel Development',
    supportHint: 'Nazzel is 100% free & open source with zero ads. Your support keeps it fast and maintained.',
    starGithubBtn: 'Star on GitHub',
    supportBtn: 'Support Project',
    themeSectionTitle: 'Color Theme',
    themeSectionSub: 'Choose a balanced monochrome or light surface palette',
    themeObsSub: 'Pure zinc monochrome',
    themeMidSub: 'Deep navy slate',
    themeSnowSub: 'Crisp daylight paper',
    langLbl: 'Interface Language',
    langHint: 'Switches layout direction automatically (LTR / RTL)',
    engineAutoHint: 'Nazzel verifies SHA-256 checksums and auto-installs any missing or broken tool',
    autoFixBtn: 'Auto-Fix All',
    maintenanceLbl: 'Maintenance & Updates',
    maintenanceHint: 'Check for new Nazzel releases or clear cached link metadata',
    clearCacheBtn: 'Clear Cache',
    queueAllBtn: 'Queue All Links',
    qBest: 'Best Video + Audio',
    qAudio: 'Audio Only',
    queueTitle: 'Queue',
    pauseAll: 'Pause All',
    resumeAll: 'Resume All',
    retryFailed: 'Retry Failed',
    cancelAll: 'Cancel All',
    clearFinished: 'Clear Finished',
    toolsTitle: 'Media Tools Studio',
    toolsDesc: 'Built-in offline utilities powered by FFmpeg, FFprobe & yt-dlp',
    tabCalc: 'Playlist Calc',
    tabTranscript: 'Transcript',
    tabFfmpeg: 'Converter',
    tabMerge: 'Merge Videos',
    tabThumb: 'HD Cover',
    tabProbe: 'Inspector',
    cardCalcSub: 'Duration, speeds & study plan',
    cardTranscriptSub: 'Clean text for AI & .SRT',
    cardFfmpegSub: 'MP3, exact MB, GIF & trim',
    cardMergeSub: 'Lossless instant join',
    cardThumbSub: 'Extract max-res thumbnails',
    cardProbeSub: 'Codecs, bitrate & streams',
    trStageTitle: 'Transcript & Captions Extractor',
    trStageSub: 'Extract clean text (ready for ChatGPT/Gemini) or .SRT subtitles from any YouTube video',
    trPh: 'Paste any YouTube video URL...',
    trRunBtn: 'Extract Text',
    opTargetSize: 'Target Size',
    opTargetSizeSub: 'Exact Discord / WA MB',
    targetMbLbl: 'Target Size:',
    mergeStageTitle: 'Lossless Video Merger',
    mergeStageSub: 'Join 2 or more videos into a single MP4 in seconds with zero quality loss',
    mergeAddBtn: 'Add Videos...',
    mergeRunBtn: 'Merge Videos',
    optChapters: 'Split by Chapters',
    optChaptersSub: 'Save each YouTube chapter separately',
    aqNone: 'After Queue: Nothing',
    aqNotify: 'After Queue: Alert',
    aqSleep: 'After Queue: Sleep PC',
    aqShutdown: 'After Queue: Shutdown (30s)',
    afterQueueTip: 'Action when all downloads finish',
    calcStageTitle: 'YouTube Playlist Length Calculator',
    calcStageSub: 'Compute total duration, playback speeds (1x–2x), daily study finish date & queue any range',
    hintSpeeds: '1x · 1.25x · 1.5x · 1.75x · 2x speeds',
    hintRange: 'Custom video range (From → To)',
    hintStudy: 'Daily study schedule estimator',
    ffmpegStageTitle: 'Offline FFmpeg Converter',
    ffmpegStageSub: 'Convert, compress, extract audio, mute, create GIFs or change playback speed locally',
    offlineBadge: '100% Offline',
    dropzoneHint: 'MP4, MKV, WebM, MOV, MP3, WAV, M4A',
    thumbStageTitle: 'HD Cover & Thumbnail Grabber',
    thumbStageSub: 'Fetch and save the highest-resolution cover image from any YouTube, TikTok or Vimeo link',
    probeStageTitle: 'FFprobe Media Inspector',
    probeStageSub: 'Inspect container format, video/audio codecs, resolution, bitrate & stream metadata',
    probeDropHint: 'Select any media file to inspect technical specs',
    calcPh: 'Paste any YouTube playlist URL...',
    calcBtn: 'Calculate',
    srcFilePh: 'Choose a local video or audio file...',
    browseFile: 'Browse File...',
    opMp3: 'Extract MP3',
    opMp3Sub: 'High quality VBR',
    opCompress: 'Compress',
    opCompressSub: 'WhatsApp / Discord',
    opMp4: 'To MP4',
    opMp4Sub: 'H.264 + AAC',
    opGif: 'Create GIF',
    opGifSub: '12fps clip',
    opMute: 'Mute Video',
    opMuteSub: 'Lossless strip',
    opSpeed15: 'Speed 1.5x',
    opSpeed20: 'Speed 2.0x',
    opSpeedSub: 'Video + audio',
    trimShort: 'Trim:',
    runConvert: 'Run Conversion',
    thumbPh: 'Paste any video URL to grab its HD cover...',
    fetchThumb: 'Extract Cover',
    inspectBtn: 'Inspect',
    historyTitle: 'History',
    historyDesc: 'Downloads, storage stats, and quick playback',
    histSearchPh: 'Search title or URL...',
    clearAll: 'Clear All',
    statTotalLbl: 'Total Downloads',
    statSavedLbl: 'Media Saved',
    statActiveLbl: 'Active Jobs',
    statRateLbl: 'Success Rate',
    filterAll: 'All',
    filterDone: 'Completed',
    filterFail: 'Failed',
    filterCancel: 'Cancelled',
    settingsTitle: 'Settings',
    settingsDesc: 'Storage, concurrency, updates & engine health',
    checkUpdates: 'Updates',
    createShortcut: 'Desktop Icon',
    enableNotif: 'Notifications',
    repairDeps: 'Repair Engine',
    engineDiagTitle: 'Engine Dependencies',
    recheckBtn: 'Re-check',
    outputFolderLbl: 'Output Folder',
    outputFolderHint: 'Where videos, playlists, and audio files are saved',
    browse: 'Browse',
    defaultQualityLbl: 'Default Quality',
    defaultQualityHint: 'Used for quick downloads and CLI',
    concurrencyLbl: 'Concurrent Downloads',
    concurrencyHint: 'Simultaneous active downloads (1–5)',
    retriesLbl: 'Max Retries',
    retriesHint: 'Automatic recovery attempts on network errors',
    saveSettings: 'Save Settings',
    drawerTitle: 'Download Options',
    drawerSub: 'Applies to single, playlist & batch',
    closeBtn: 'Close',
    optMeta: 'Thumbnail & Metadata',
    optMetaSub: 'Embed cover art and tags',
    optAutoFolder: 'Playlist Auto-Folder',
    optAutoFolderSub: 'Numbered folder per playlist',
    optEmbedSubs: 'Embed Subtitles',
    optEmbedSubsSub: 'Mux captions into video',
    optSaveSrt: 'Save Separate .SRT',
    optSaveSrtSub: 'Write .srt beside video',
    optSponsor: 'SponsorBlock',
    optSponsorSub: 'Skip sponsor segments',
    optSubLangs: 'Subtitle Languages',
    optRateLimit: 'Speed Limit',
    optContainer: 'Video Container',
    optAudioFmt: 'Audio Format',
    optCookies: 'Browser Cookies',
    optProxy: 'Proxy URL',
    optClipTrim: 'Clip Trimmer (Start → End)',
    subEnAr: 'English & Arabic',
    subAr: 'Arabic Only',
    subEn: 'English Only',
    subAll: 'All Available',
    speedUnlimited: 'Unlimited',
    cntMp4: 'MP4 (Universal)',
    cntMkv: 'MKV (Lossless)',
    audFlac: 'FLAC (Lossless)',
    cookiesNone: 'None (Default)',
    engineHealthy: 'All engine dependencies healthy',
    needsRepair: 'Some dependencies need repair',
    engineHealthTip: 'Engine Health'
  },
  ar: {
    dropHint: 'أفلت أي رابط هنا لتحليله فورًا',
    cmdPh: 'ابحث عن أمر أو صفحة أو مظهر...',
    navDownload: 'التحميل',
    navQueue: 'الانتظار',
    navTools: 'الأدوات',
    navHistory: 'السجل',
    navSettings: 'الإعدادات',
    openSourceBadge: 'مفتوح المصدر',
    heroSub: 'حمّل الفيديوهات وقوائم التشغيل والصوتيات من يوتيوب، تيك توك، إكس، إنستجرام وأكثر من 1000 موقع',
    urlPh: 'الصق رابط أي فيديو أو بلاي ليست...',
    batchPh: 'الصق عدة روابط — رابط في كل سطر...',
    paste: 'لصق',
    clearBtn: 'مسح',
    analyze: 'تحليل',
    modeSingle: 'رابط واحد / بلاي ليست',
    modeBatch: 'عدة روابط',
    formatLbl: 'الصيغة:',
    formatRulesTip: 'تعديل الصيغة الافتراضية والترجمة والسرعة',
    openDownloadsBtn: 'مجلد التحميلات',
    openDownloadsTip: 'فتح مجلد حفظ الملفات المحمّلة',
    moreSitesPill: '+1000 موقع آخر',
    engineReadyShort: 'المحرك جاهز',
    cmdHintShort: 'لوحة الأوامر',
    autoPasteLbl: 'التحليل التلقائي عند اللصق (Ctrl+V)',
    autoPasteHint: 'عند الضغط على Ctrl+V في أي مكان بالبرنامج يتم تحليل الرابط فورًا',
    resetDefaultsBtn: 'إعادة ضبط المصنع',
    stGeneral: 'عام',
    stAppearance: 'المظهر',
    stRules: 'خيارات التحميل',
    stEngine: 'المحرك والإصلاح',
    openBtn: 'فتح',
    desktopIntegrationLbl: 'اختصار سطح المكتب والإشعارات',
    desktopIntegrationHint: 'إنشاء أيقونة للبرنامج على سطح المكتب أو تفعيل إشعارات اكتمال التحميل',
    themeSectionTitle: 'المظهر والألوان',
    themeSectionSub: 'اختر مظهرًا متناسقًا ومريحًا للعين',
    themeObsSub: 'داكن أحادي اللون',
    themeMidSub: 'أزرق ليلي عميق',
    themeSnowSub: 'فاتح واضح للنهار',
    langLbl: 'لغة الواجهة',
    langHint: 'يبدّل اتجاه الواجهة تلقائيًا (عربي / إنجليزي)',
    engineAutoHint: 'يتحقق Nazzel من SHA-256 ويثبّت أي أداة ناقصة أو تالفة تلقائيًا',
    autoFixBtn: 'إصلاح الكل تلقائيًا',
    maintenanceLbl: 'الصيانة والتحديثات',
    maintenanceHint: 'فحص التحديثات الجديدة أو مسح ذاكرة تحليل الروابط المؤقتة',
    clearCacheBtn: 'مسح الكاش',
    queueAllBtn: 'إضافة كل الروابط',
    qBest: 'أعلى جودة فيديو + صوت',
    qAudio: 'صوت فقط',
    queueTitle: 'قائمة الانتظار',
    pauseAll: 'إيقاف الكل',
    resumeAll: 'استئناف الكل',
    retryFailed: 'إعادة الفاشل',
    cancelAll: 'إلغاء الكل',
    clearFinished: 'مسح المكتمل',
    toolsTitle: 'استوديو أدوات الميديا',
    toolsDesc: 'أدوات مدمجة تعمل محليًا بقوة FFmpeg و FFprobe و yt-dlp',
    tabCalc: 'حاسبة البلاي ليست',
    tabTranscript: 'استخراج النص',
    tabFfmpeg: 'محول FFmpeg',
    tabMerge: 'دمج الفيديوهات',
    tabThumb: 'غلاف HD',
    tabProbe: 'فاحص الملفات',
    cardCalcSub: 'المدة، السرعات وخطة المذاكرة',
    cardTranscriptSub: 'نص نظيف للذكاء الاصطناعي و .SRT',
    cardFfmpegSub: 'MP3، حجم بالميجا، GIF وقص',
    cardMergeSub: 'دمج فوري بدون فقدان جودة',
    cardThumbSub: 'تحميل صور الغلاف بأعلى دقة',
    cardProbeSub: 'الجودة والصيغة والتفاصيل الفنية',
    trStageTitle: 'استخراج النص والترجمة من الفيديو',
    trStageSub: 'استخرج كلام الفيديو كنص نظيف جاهز للتلخيص بالذكاء الاصطناعي أو كملف ترجمة .SRT',
    trPh: 'الصق رابط أي فيديو يوتيوب...',
    trRunBtn: 'استخراج النص',
    opTargetSize: 'حجم محدد (MB)',
    opTargetSizeSub: 'مناسب للواتساب وديسكورد بدقة',
    targetMbLbl: 'الحجم المطلوب:',
    mergeStageTitle: 'دمج الفيديوهات بسرعة',
    mergeStageSub: 'ادمج فيديوهين أو أكثر في ملف MP4 واحد في ثواني بدون فقدان جودة',
    mergeAddBtn: 'إضافة فيديوهات...',
    mergeRunBtn: 'دمج الفيديوهات',
    optChapters: 'تقسيم حسب الفصول',
    optChaptersSub: 'حفظ كل فصل في يوتيوب كملف منفصل',
    aqNone: 'بعد انتهاء التحميلات: لا شيء',
    aqNotify: 'بعد التحميلات: تنبيه',
    aqSleep: 'بعد التحميلات: وضع السكون',
    aqShutdown: 'بعد التحميلات: إغلاق الجهاز (30ث)',
    clipWatchLbl: 'مراقبة الحافظة الذكية',
    clipWatchHint: 'اكتشاف روابط يوتيوب وتيك توك وإكس المنسوخة تلقائيًا مع زر تحليل سريع بضغطة واحدة',
    clipDetectedLbl: 'تم نسخ رابط فيديو',
    updateYtdlpBtn: 'تحديث yt-dlp',
    downloadUpdateBtn: 'تحميل التحديث',
    scheduleSetBtn: 'جدولة',
    supportTitle: 'ادعم تطوير Nazzel',
    supportHint: 'البرنامج مجاني ومفتوح المصدر 100% بدون أي إعلانات. دعمك يساعد على استمرار التطوير والتحديث.',
    starGithubBtn: 'نجمة على GitHub',
    supportBtn: 'ادعم المشروع',
    afterQueueTip: 'الإجراء التلقائي بعد انتهاء جميع التحميلات',
    calcStageTitle: 'حاسبة مدة بلاي ليست يوتيوب',
    calcStageSub: 'احسب المدة الإجمالية وسرعات المشاهدة (1x–2x) وموعد الانتهاء اليومي وحمّل أي نطاق',
    hintSpeeds: 'سرعات 1x · 1.25x · 1.5x · 1.75x · 2x',
    hintRange: 'تحديد نطاق مخصص (من ← إلى)',
    hintStudy: 'جدول مذاكرة ومشاهدة يومي',
    ffmpegStageTitle: 'محول FFmpeg بدون إنترنت',
    ffmpegStageSub: 'حوّل واضغط واستخرج الصوت واكتم الفيديو وأنشئ GIF أو غيّر السرعة محليًا',
    offlineBadge: 'بدون إنترنت 100%',
    dropzoneHint: 'MP4, MKV, WebM, MOV, MP3, WAV, M4A',
    thumbStageTitle: 'تحميل صورة الغلاف بدقة HD',
    thumbStageSub: 'احفظ صورة غلاف أي فيديو بأعلى دقة ممكنة من يوتيوب أو تيك توك أو فيميو',
    probeStageTitle: 'فحص تفاصيل ملفات الفيديو والصوت',
    probeStageSub: 'اعرف تفاصيل أي ملف على جهازك: الصيغة والدقة والمدة والحجم وجودة الصوت',
    probeDropHint: 'اختار أي ملف فيديو أو صوت لعرض مواصفاته التقنية',
    calcPh: 'الصق رابط أي بلاي ليست يوتيوب...',
    calcBtn: 'احسب المدة',
    srcFilePh: 'اختار ملف فيديو أو صوت من جهازك...',
    browseFile: 'اختيار ملف...',
    opMp3: 'استخراج MP3',
    opMp3Sub: 'صوت نقي بأعلى جودة',
    opCompress: 'ضغط الفيديو',
    opCompressSub: 'مناسب للواتساب وديسكورد',
    opMp4: 'تحويل MP4',
    opMp4Sub: 'متوافق مع كل الأجهزة',
    opGif: 'تحويل GIF',
    opGifSub: 'مقطع متحرك 12fps',
    opMute: 'كتم الصوت',
    opMuteSub: 'إزالة الصوت بدون فقدان جودة',
    opSpeed15: 'تسريع 1.5x',
    opSpeed20: 'تسريع 2.0x',
    opSpeedSub: 'فيديو + صوت معًا',
    trimShort: 'قص:',
    runConvert: 'ابدأ التحويل',
    thumbPh: 'الصق رابط أي فيديو لاستخراج صورة الغلاف...',
    fetchThumb: 'استخراج الغلاف',
    inspectBtn: 'فحص الملف',
    historyTitle: 'السجل',
    historyDesc: 'كل التحميلات السابقة والإحصائيات مع تشغيل فوري',
    histSearchPh: 'ابحث بالعنوان أو الرابط...',
    clearAll: 'مسح الكل',
    statTotalLbl: 'إجمالي التحميلات',
    statSavedLbl: 'الحجم المحفوظ',
    statActiveLbl: 'تحميلات جارية',
    statRateLbl: 'نسبة النجاح',
    filterAll: 'الكل',
    filterDone: 'مكتمل',
    filterFail: 'فشل',
    filterCancel: 'ملغي',
    settingsTitle: 'الإعدادات',
    settingsDesc: 'مجلد الحفظ، التزامن، التحديثات، وفحص المحرك',
    checkUpdates: 'التحديثات',
    createShortcut: 'أيقونة سطح المكتب',
    enableNotif: 'الإشعارات',
    repairDeps: 'إصلاح المحرك',
    engineDiagTitle: 'أدوات المحرك',
    recheckBtn: 'إعادة الفحص',
    outputFolderLbl: 'مجلد الحفظ',
    outputFolderHint: 'المكان الذي تُحفظ فيه الفيديوهات وقوائم التشغيل',
    browse: 'استعراض',
    defaultQualityLbl: 'الجودة الافتراضية',
    defaultQualityHint: 'تُستخدم تلقائيًا عند التحميل السريع',
    concurrencyLbl: 'التحميلات المتزامنة',
    concurrencyHint: 'عدد الملفات التي تُحمّل في نفس الوقت (1–5)',
    retriesLbl: 'محاولات الإعادة',
    retriesHint: 'إعادة المحاولة تلقائيًا عند انقطاع الشبكة',
    saveSettings: 'حفظ الإعدادات',
    drawerTitle: 'خيارات التحميل',
    drawerSub: 'تُطبق على الفيديو والبلاي ليست والروابط المتعددة',
    closeBtn: 'إغلاق',
    optMeta: 'صورة الغلاف والبيانات',
    optMetaSub: 'حفظ صورة الغلاف واسم القناة داخل الملف',
    optAutoFolder: 'مجلد تلقائي للبلاي ليست',
    optAutoFolderSub: 'مجلد مرقّم لكل قائمة تشغيل',
    optEmbedSubs: 'دمج الترجمة داخل الفيديو',
    optEmbedSubsSub: 'تضمين الترجمة تلقائيًا',
    optSaveSrt: 'حفظ ملف ترجمة .SRT منفصل',
    optSaveSrtSub: 'حفظ ملف .srt بجانب الفيديو',
    optSponsor: 'حذف إعلانات الرعاة تلقائيًا',
    optSponsorSub: 'تخطي المقاطع الإعلانية داخل الفيديو',
    optSubLangs: 'لغة الترجمة',
    optRateLimit: 'تحديد سرعة التحميل',
    optContainer: 'صيغة ملف الفيديو',
    optAudioFmt: 'صيغة الصوت',
    optCookies: 'تسجيل الدخول عبر المتصفح (للفيديوهات الخاصة)',
    optProxy: 'استخدام بروكسي (اختياري)',
    optClipTrim: 'قصّ مقطع (من ← إلى)',
    subEnAr: 'الإنجليزية والعربية',
    subAr: 'العربية فقط',
    subEn: 'الإنجليزية فقط',
    subAll: 'كل اللغات المتاحة',
    speedUnlimited: 'غير محدود',
    cntMp4: 'MP4 (متوافق مع كل الأجهزة)',
    cntMkv: 'MKV (بدون فقدان جودة)',
    audFlac: 'FLAC (صوت نقي بدون ضغط)',
    cookiesNone: 'بدون (افتراضي)',
    engineHealthy: 'جميع أدوات المحرك تعمل بكفاءة',
    needsRepair: 'بعض الأدوات تحتاج إصلاح',
    engineHealthTip: 'حالة المحرك'
  }
};

function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k; }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
function fmtBytes(b) { if (!b || b <= 0) return '—'; const mb = b / (1024 * 1024); return mb >= 1024 ? (mb / 1024).toFixed(2) + ' GB' : mb.toFixed(1) + ' MB'; }
function fmtDur(s) { if (!s || s <= 0) return 'Live'; const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec = Math.floor(s%60); return h > 0 ? h+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0') : m+':'+String(sec).padStart(2,'0'); }
function fmtLongDur(totalSec) {
  const s = Math.max(0, Math.round(totalSec || 0));
  const d = Math.floor(s/86400), h = Math.floor((s%86400)/3600), m = Math.floor((s%3600)/60), sec = s%60;
  const p = [];
  if (state.lang === 'ar') { if (d) p.push(d+' يوم'); if (h) p.push(h+' س'); if (m) p.push(m+' د'); if (sec || !p.length) p.push(sec+' ث'); }
  else { if (d) p.push(d+'d'); if (h) p.push(h+'h'); if (m) p.push(m+'m'); if (sec || !p.length) p.push(sec+'s'); }
  return p.join(' ');
}

function buildSparklineSvg(points) {
  if (!points || points.length < 2) {
    return '<svg width="112" height="30" viewBox="0 0 112 30"><line x1="2" y1="22" x2="110" y2="22" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="3 3"/></svg>';
  }
  const max = Math.max(...points, 0.1), w = 112, h = 30, pad = 3;
  const coords = points.map((v, i) => [(pad + (i/(points.length-1))*(w-pad*2)).toFixed(1), (h-pad-(v/max)*(h-pad*2)).toFixed(1)]);
  const line = coords.map(c => c.join(',')).join(' ');
  const area = pad+','+(h-pad)+' '+line+' '+(w-pad)+','+(h-pad);
  return '<svg width="112" height="30" viewBox="0 0 112 30"><polygon points="'+area+'" fill="var(--text)" fill-opacity="0.12"/><polyline points="'+line+'" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

async function api(path, options = {}) {
  const res = await fetch(path, { ...options, headers: { 'Content-Type': 'application/json', 'X-Nazzel-Token': TOKEN, ...(options.headers || {}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
  return data;
}

function toast(msg, isErr = false) {
  const wrap = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (isErr ? ' err' : '');
  el.innerHTML = (isErr ? SVG.x : SVG.check) + '<span>' + esc(msg) + '</span>';
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(10px) scale(0.96)'; el.style.transition = 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)'; }, 2650);
  setTimeout(() => el.remove(), 3020);
}

function notifyDesktop(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification(title, { body }); } catch {}
  }
}

document.getElementById('brandVer').textContent = 'v' + VERSION;

// Native Electron Window Controls & Modern Windows 11 File/Folder Dialog Bridge
if (window.nazzelDesktop) {
  document.body.classList.add('is-desktop');
  document.getElementById('winMinBtn')?.addEventListener('click', () => window.nazzelDesktop.minimize());
  document.getElementById('winMaxBtn')?.addEventListener('click', () => window.nazzelDesktop.maximize());
  document.getElementById('winCloseBtn')?.addEventListener('click', () => window.nazzelDesktop.close());
}

async function pickFolderDialog() {
  if (window.nazzelDesktop && typeof window.nazzelDesktop.pickFolder === 'function') {
    return await window.nazzelDesktop.pickFolder();
  }
  const { path: p } = await api('/api/pick-folder', { method: 'POST' });
  return p || null;
}

async function pickFileDialog() {
  if (window.nazzelDesktop && typeof window.nazzelDesktop.pickFile === 'function') {
    return await window.nazzelDesktop.pickFile();
  }
  const { path: p } = await api('/api/pick-file', { method: 'POST' });
  return p || null;
}

async function pickMultipleFilesDialog() {
  if (window.nazzelDesktop && typeof window.nazzelDesktop.pickFiles === 'function') {
    return await window.nazzelDesktop.pickFiles();
  }
  const p = await pickFileDialog();
  return p ? [p] : [];
}

function applyTheme(name) {
  state.theme = THEMES.includes(name) ? name : 'obsidian';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('nazzel-theme-v2', state.theme);
  const tip = document.getElementById('themeTip');
  if (tip) tip.textContent = (state.lang === 'ar' ? 'المظهر: ' : 'Theme: ') + (THEME_NAMES[state.theme] || state.theme);
  document.querySelectorAll('[data-pick-theme]').forEach(c => c.classList.toggle('active', c.dataset.pickTheme === state.theme));
}
applyTheme(state.theme);
document.getElementById('cycleThemeBtn').addEventListener('click', () => {
  const next = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
  applyTheme(next);
  toast((state.lang === 'ar' ? 'تم تغيير المظهر: ' : 'Theme: ') + THEME_NAMES[next]);
});
document.querySelectorAll('[data-pick-theme]').forEach(btn => btn.addEventListener('click', () => {
  applyTheme(btn.dataset.pickTheme);
  toast((state.lang === 'ar' ? 'تم تغيير المظهر: ' : 'Theme: ') + THEME_NAMES[btn.dataset.pickTheme]);
}));

function applyLang(lang) {
  state.lang = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('nazzel-lang', state.lang);
  document.documentElement.setAttribute('lang', state.lang);
  document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.setAttribute('title', t(el.dataset.i18nTitle)); });
  document.getElementById('langToggleBtn').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
  document.querySelectorAll('[data-pick-lang]').forEach(b => b.classList.toggle('active', b.dataset.pickLang === state.lang));
  applyTheme(state.theme);
  updatePlatformBadge();
  updateOptionsCount();
  const hd = document.getElementById('healthDot');
  const ht = document.getElementById('healthText');
  if (hd && ht && (hd.classList.contains('ok') || hd.classList.contains('warn'))) {
    ht.textContent = hd.classList.contains('ok') ? t('engineHealthy') : t('needsRepair');
  }
  if (state.calcPlaylist) renderCalcResult();
  if (state.media) {
    if (state.media.isPlaylist) renderPlaylistCard();
    else renderVideoCard();
  }
  if (state.view === 'settings') loadDoctor();
  renderMergeList();
  renderJobs();
  renderHistory();
  requestAnimationFrame(() => syncAllSliders(true));
  setTimeout(() => syncAllSliders(true), 80);
}
document.getElementById('langToggleBtn').addEventListener('click', () => applyLang(state.lang === 'en' ? 'ar' : 'en'));
document.querySelectorAll('[data-pick-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.pickLang)));

// Sliding Pill Motion Engine (Rail + Segmented Controls)
function syncRailIndicator(instant) {
  const nav = document.getElementById('railNav');
  const ind = document.getElementById('railIndicator');
  if (!nav || !ind) return;
  const active = nav.querySelector('.rail-btn.active');
  if (!active) return;
  if (instant) ind.style.transition = 'none';
  const y = active.offsetTop;
  ind.style.transform = 'translate3d(0, ' + y + 'px, 0)';
  ind.classList.add('ready');
  if (instant) {
    void ind.offsetHeight;
    ind.style.transition = '';
  }
}

function syncSegSlider(seg, instant) {
  if (!seg) return;
  let slider = seg.querySelector(':scope > .seg-slider');
  if (!slider) {
    slider = document.createElement('span');
    slider.className = 'seg-slider';
    slider.setAttribute('aria-hidden', 'true');
    seg.prepend(slider);
    seg.classList.add('has-slider');
  }
  const active = seg.querySelector(':scope > .seg-item.active');
  if (!active || !seg.offsetWidth) return;
  const segRect = seg.getBoundingClientRect();
  const actRect = active.getBoundingClientRect();
  const x = actRect.left - segRect.left - 1;
  const w = actRect.width;
  if (instant) slider.style.transition = 'none';
  slider.style.width = w + 'px';
  slider.style.transform = 'translate3d(' + x + 'px, 0, 0)';
  slider.classList.add('ready');
  if (instant) {
    void slider.offsetHeight;
    slider.style.transition = '';
  }
}

function syncAllSliders(instant) {
  syncRailIndicator(instant);
  document.querySelectorAll('.seg').forEach(seg => syncSegSlider(seg, instant));
}

window.addEventListener('resize', () => syncAllSliders(true));
document.addEventListener('click', (e) => {
  const segItem = e.target && e.target.closest ? e.target.closest('.seg-item') : null;
  if (segItem && segItem.parentElement && segItem.parentElement.classList.contains('seg')) {
    requestAnimationFrame(() => syncSegSlider(segItem.parentElement, false));
  }
});

// Settings Tabs
function switchSettingsTab(tab) {
  document.querySelectorAll('[data-settings-tab]').forEach(b => b.classList.toggle('active', b.dataset.settingsTab === tab));
  document.querySelectorAll('.settings-pane').forEach(p => p.classList.toggle('active', p.id === 'st-' + tab));
  if (tab === 'engine') loadDoctor();
  if (tab === 'general') loadConfig();
  requestAnimationFrame(() => syncAllSliders(false));
}
document.querySelectorAll('[data-settings-tab]').forEach(b => b.addEventListener('click', () => switchSettingsTab(b.dataset.settingsTab)));

// Navigation
function switchView(name) {
  state.view = name;
  document.querySelectorAll('.rail-btn[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  if (name === 'history') { loadHistory(); loadStats(); }
  if (name === 'settings') { loadConfig(); loadDoctor(); }
  renderMiniBar();
  requestAnimationFrame(() => syncAllSliders(false));
}
document.querySelectorAll('.rail-btn[data-view]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));
document.getElementById('railLogoBtn').addEventListener('click', () => switchView('download'));
document.getElementById('healthCard').addEventListener('click', () => { switchView('settings'); switchSettingsTab('engine'); });
document.getElementById('openRulesFromHomeBtn').addEventListener('click', () => { switchView('settings'); switchSettingsTab('rules'); });

// Single vs Batch
document.querySelectorAll('[data-input-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.inputMode = btn.dataset.inputMode;
    document.querySelectorAll('[data-input-mode]').forEach(b => b.classList.toggle('active', b.dataset.inputMode === state.inputMode));
    const sBox = document.getElementById('singleBox');
    const bBox = document.getElementById('batchBox');
    sBox.style.display = state.inputMode === 'single' ? 'block' : 'none';
    bBox.style.display = state.inputMode === 'batch' ? 'block' : 'none';
    const shown = state.inputMode === 'single' ? sBox : bBox;
    shown.classList.remove('mode-animate');
    void shown.offsetWidth;
    shown.classList.add('mode-animate');
    requestAnimationFrame(() => syncSegSlider(btn.parentElement, false));
  });
});

function updateOptionsCount() {
  const el = document.getElementById('homeRulesSummary');
  if (!el) return;
  const parts = [(state.pro.containerFormat || 'mp4').toUpperCase() + ' / ' + (state.pro.audioFormat || 'mp3').toUpperCase()];
  if (state.pro.embedSubtitles) parts.push(state.lang === 'ar' ? '+ ترجمة' : '+ Subs');
  if (state.pro.sponsorBlock) parts.push('+ SponsorBlock');
  el.textContent = parts.join(' ');
}

function saveProPrefs() {
  try { localStorage.setItem('nazzel-pro-v1', JSON.stringify(state.pro)); } catch {}
}

function syncProDrawerInputs() {
  document.querySelectorAll('.switch-row').forEach(row => {
    row.classList.toggle('on', Boolean(state.pro[row.dataset.toggle]));
  });
  document.getElementById('proContainer').value = state.pro.containerFormat || 'mp4';
  document.getElementById('proAudioFmt').value = state.pro.audioFormat || 'mp3';
  document.getElementById('proCookies').value = state.pro.cookiesFromBrowser || '';
  document.getElementById('proSubLangs').value = state.pro.subtitleLangs || 'en.*,ar.*';
  document.getElementById('proRateLimit').value = state.pro.rateLimit || '';
  document.getElementById('proProxy').value = state.pro.proxy || '';
  document.getElementById('proClipStart').value = state.pro.clipStart || '';
  document.getElementById('proClipEnd').value = state.pro.clipEnd || '';
  updateOptionsCount();
}

document.querySelectorAll('.switch-row').forEach(row => {
  const k = row.dataset.toggle;
  row.classList.toggle('on', Boolean(state.pro[k]));
  row.addEventListener('click', () => {
    state.pro[k] = !state.pro[k];
    row.classList.toggle('on', Boolean(state.pro[k]));
    saveProPrefs();
    updateOptionsCount();
    if (state.media && !state.media.isPlaylist) renderVideoCard();
  });
});
document.getElementById('proContainer').addEventListener('change', (e) => { state.pro.containerFormat = e.target.value; saveProPrefs(); updateOptionsCount(); });
document.getElementById('proAudioFmt').addEventListener('change', (e) => { state.pro.audioFormat = e.target.value; saveProPrefs(); updateOptionsCount(); if (state.media && !state.media.isPlaylist) renderVideoCard(); });
document.getElementById('proCookies').addEventListener('change', (e) => { state.pro.cookiesFromBrowser = e.target.value; saveProPrefs(); updateOptionsCount(); });
document.getElementById('proSubLangs').addEventListener('change', (e) => { state.pro.subtitleLangs = e.target.value; saveProPrefs(); });
document.getElementById('proRateLimit').addEventListener('change', (e) => { state.pro.rateLimit = e.target.value; saveProPrefs(); updateOptionsCount(); });
document.getElementById('proProxy').addEventListener('input', (e) => { state.pro.proxy = e.target.value.trim(); saveProPrefs(); updateOptionsCount(); });
document.getElementById('proClipStart').addEventListener('input', (e) => { state.pro.clipStart = e.target.value.trim(); saveProPrefs(); updateOptionsCount(); });
document.getElementById('proClipEnd').addEventListener('input', (e) => { state.pro.clipEnd = e.target.value.trim(); saveProPrefs(); updateOptionsCount(); });
syncProDrawerInputs();

function getProPayload() {
  return {
    embedSubtitles: state.pro.embedSubtitles,
    saveSubtitlesFile: state.pro.saveSubtitlesFile,
    subtitleLangs: state.pro.subtitleLangs,
    embedMetadata: state.pro.embedMetadata,
    autoFolder: state.pro.autoFolder,
    sponsorBlock: state.pro.sponsorBlock,
    splitChapters: state.pro.splitChapters,
    audioFormat: state.pro.audioFormat,
    containerFormat: state.pro.containerFormat,
    ...(state.pro.cookiesFromBrowser ? { cookiesFromBrowser: state.pro.cookiesFromBrowser } : {}),
    ...(state.pro.rateLimit ? { rateLimit: state.pro.rateLimit } : {}),
    ...(state.pro.proxy ? { proxy: state.pro.proxy } : {}),
    ...(state.pro.clipStart ? { clipStart: state.pro.clipStart } : {}),
    ...(state.pro.clipEnd ? { clipEnd: state.pro.clipEnd } : {}),
    ...(state.customOutputDir ? { outputDir: state.customOutputDir } : {}),
    ...(state.customPrefix ? { filenamePrefix: state.customPrefix } : {})
  };
}

// URL Input & Live Platform Detection
const urlInput = document.getElementById('urlInput');
const clearUrlBtn = document.getElementById('clearUrlBtn');
const analyzeBtn = document.getElementById('analyzeBtn');

function detectPlatform(url) {
  const u = (url || '').trim().toLowerCase();
  if (!/^https?:\\/\\//.test(u)) return null;
  const ar = state.lang === 'ar';
  if (u.includes('youtube.com') || u.includes('youtu.be')) {
    return (u.includes('list=') || u.includes('/playlist'))
      ? { name: ar ? 'بلاي ليست يوتيوب' : 'YouTube Playlist', bg: 'rgba(239,68,68,0.16)', color: '#f87171' }
      : { name: ar ? 'يوتيوب' : 'YouTube', bg: 'rgba(239,68,68,0.16)', color: '#f87171' };
  }
  if (u.includes('tiktok.com')) return { name: ar ? 'تيك توك' : 'TikTok', bg: 'var(--accent-soft)', color: 'var(--accent)' };
  if (u.includes('twitter.com') || u.includes('x.com')) return { name: ar ? 'إكس' : 'X', bg: 'var(--surface-2)', color: 'var(--text)' };
  if (u.includes('instagram.com')) return { name: ar ? 'إنستجرام' : 'Instagram', bg: 'rgba(232,121,249,0.16)', color: '#e879f9' };
  if (u.includes('facebook.com') || u.includes('fb.watch')) return { name: ar ? 'فيسبوك' : 'Facebook', bg: 'rgba(59,130,246,0.16)', color: '#60a5fa' };
  if (u.includes('vimeo.com')) return { name: ar ? 'فيميو' : 'Vimeo', bg: 'var(--accent-soft)', color: 'var(--accent)' };
  if (u.includes('soundcloud.com')) return { name: ar ? 'ساوند كلاود' : 'SoundCloud', bg: 'var(--warning-soft)', color: 'var(--warning)' };
  return { name: ar ? 'وسائط' : 'Media', bg: 'var(--surface-2)', color: 'var(--text-2)' };
}

function updatePlatformBadge() {
  const pill = document.getElementById('platformPill');
  const info = detectPlatform(urlInput.value);
  if (info) { pill.textContent = info.name; pill.style.background = info.bg; pill.style.color = info.color; pill.classList.add('show'); }
  else { pill.classList.remove('show'); }
}

urlInput.addEventListener('input', () => {
  const hasVal = Boolean(urlInput.value.trim());
  clearUrlBtn.style.display = hasVal ? 'inline-flex' : 'none';
  const kbd = document.getElementById('urlKbdHint');
  if (kbd) kbd.style.display = hasVal ? 'none' : 'inline-block';
  updatePlatformBadge();
});
urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') analyzeCurrentUrl(); });
clearUrlBtn.addEventListener('click', () => {
  urlInput.value = ''; clearUrlBtn.style.display = 'none';
  const kbd = document.getElementById('urlKbdHint');
  if (kbd) kbd.style.display = 'inline-block';
  const ps = document.getElementById('platformsStrip'), hf = document.getElementById('homeFooter');
  if (ps) ps.style.display = 'flex';
  if (hf) hf.style.display = 'flex';
  updatePlatformBadge();
  state.media = null; document.getElementById('previewArea').innerHTML = '';
  document.getElementById('view-download').classList.remove('has-preview');
  urlInput.focus();
});

async function pasteToInput(autoAnalyze = false) {
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) { toast(state.lang === 'ar' ? 'الحافظة فارغة' : 'Clipboard is empty', true); return; }
    if (state.inputMode === 'batch') {
      const ta = document.getElementById('batchInput');
      ta.value = ta.value ? ta.value + '\\n' + text : text;
    } else {
      urlInput.value = text; clearUrlBtn.style.display = 'inline-flex'; updatePlatformBadge();
      if (autoAnalyze && /^https?:\\/\\//i.test(text)) analyzeCurrentUrl();
    }
  } catch { toast('Ctrl+V', true); }
}
document.getElementById('pasteBtn').addEventListener('click', () => pasteToInput(false));

function renderAnalyzeSkeleton(preview = null) {
  const isAr = state.lang === 'ar';
  const area = document.getElementById('previewArea');
  area.innerHTML =
    '<div class="media-stage">' +
      (preview && preview.thumbnail ? '<div class="ambient-glow" style="background-image:url(\\'' + esc(preview.thumbnail) + '\\')"></div>' : '') +
      '<div class="media-card">' +
        '<div class="media-head">' +
          '<div class="thumb-frame">' +
            (preview && preview.thumbnail ? '<img src="' + esc(preview.thumbnail) + '" alt="" />' : '<div class="skel" style="width:100%;height:100%"></div>') +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
              '<span class="tag t-accent" style="display:inline-flex;align-items:center;gap:6px"><span class="spin" style="width:10px;height:10px;border-width:1.5px"></span>' + (isAr ? 'جاري استخراج الجودات...' : 'Extracting formats...') + '</span>' +
              '<button class="btn btn-ghost btn-sm" id="cancelAnalyzeBtn">' + SVG.x + ' ' + (isAr ? 'إلغاء' : 'Cancel') + '</button>' +
            '</div>' +
            (preview && preview.title
              ? '<div class="m-title" dir="auto">' + esc(preview.title) + '</div>' + (preview.uploader ? '<div class="m-meta"><span>' + esc(preview.uploader) + '</span></div>' : '')
              : '<div class="skel" style="height:22px;width:85%"></div><div class="skel" style="height:14px;width:45%"></div>') +
          '</div>' +
        '</div>' +
        '<div class="preset-grid">' +
          '<div class="skel" style="height:74px;border-radius:11px"></div>' +
          '<div class="skel" style="height:74px;border-radius:11px"></div>' +
          '<div class="skel" style="height:74px;border-radius:11px"></div>' +
          '<div class="skel" style="height:74px;border-radius:11px"></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  const cb = document.getElementById('cancelAnalyzeBtn');
  if (cb) cb.addEventListener('click', () => {
    if (state.analyzeController) state.analyzeController.abort();
  });
}

async function analyzeCurrentUrl() {
  const url = urlInput.value.trim();
  if (!url) { toast(state.lang === 'ar' ? 'الصق رابط أولًا' : 'Paste a link first', true); return; }
  if (state.analyzeController) state.analyzeController.abort();
  const ctrl = new AbortController();
  state.analyzeController = ctrl;
  state.customPrefix = '';
  state.showInlineTrim = false;
  state.pro.clipStart = '';
  state.pro.clipEnd = '';
  saveProPrefs();
  syncProDrawerInputs();

  analyzeBtn.disabled = true;
  analyzeBtn.innerHTML = '<span class="spin"></span>';
  document.getElementById('view-download').classList.add('has-preview');
  const ps = document.getElementById('platformsStrip'), hf = document.getElementById('homeFooter');
  if (ps) ps.style.display = 'none';
  if (hf) hf.style.display = 'none';
  renderAnalyzeSkeleton(null);

  // Fire fast oEmbed instant preview in parallel (~250ms)
  api('/api/quick-preview', { method: 'POST', body: JSON.stringify({ url }), signal: ctrl.signal })
    .then(({ preview }) => {
      if (preview && state.analyzeController === ctrl && !ctrl.signal.aborted) {
        renderAnalyzeSkeleton(preview);
      }
    })
    .catch(() => {});

  try {
    const { info, cached } = await api('/api/analyze', { method: 'POST', body: JSON.stringify({ url }), signal: ctrl.signal });
    if (state.analyzeController !== ctrl) return;
    state.media = info; state.media._cached = Boolean(cached);
    state.formatFilter = 'all'; state.showAllFormats = false; state.playlistSearch = '';
    if (info.isPlaylist && Array.isArray(info.playlistItems)) {
      state.selectedPlaylistIds = new Set(info.playlistItems.map(i => i.id));
      state.playlistReverse = false;
      state.playlistFolderName = info.title || '';
      state.playlistRangeFrom = 1;
      state.playlistRangeTo = info.playlistItems.length;
      renderPlaylistCard();
    } else {
      renderVideoCard();
    }
  } catch (err) {
    if (err && err.name === 'AbortError') {
      document.getElementById('previewArea').innerHTML = '';
      document.getElementById('view-download').classList.remove('has-preview');
      const ps2 = document.getElementById('platformsStrip'), hf2 = document.getElementById('homeFooter');
      if (ps2) ps2.style.display = 'flex';
      if (hf2) hf2.style.display = 'flex';
      toast(state.lang === 'ar' ? 'تم إلغاء التحليل' : 'Analysis cancelled');
    } else {
      document.getElementById('previewArea').innerHTML = '';
      document.getElementById('view-download').classList.remove('has-preview');
      const ps2 = document.getElementById('platformsStrip'), hf2 = document.getElementById('homeFooter');
      if (ps2) ps2.style.display = 'flex';
      if (hf2) hf2.style.display = 'flex';
      toast(err.message || 'Analysis failed', true);
    }
  } finally {
    if (state.analyzeController === ctrl) state.analyzeController = null;
    analyzeBtn.disabled = false;
    analyzeBtn.innerHTML = '<span data-i18n="analyze">' + esc(t('analyze')) + '</span>';
  }
}
analyzeBtn.addEventListener('click', analyzeCurrentUrl);
document.getElementById('openDownloadsBtn').addEventListener('click', () => api('/api/open-downloads', { method: 'POST' }));

async function triggerDownload({ url, formatId, audioOnly = false, title, thumbnail }) {
  if (!url) { toast(state.lang === 'ar' ? 'الصق رابط أولًا' : 'Paste a link first', true); return; }
  try {
    await api('/api/download', {
      method: 'POST',
      body: JSON.stringify({ url, formatId, audioOnly, title: title || state.media?.title || url, thumbnail: thumbnail || state.media?.thumbnail, ...getProPayload() })
    });
    toast(state.lang === 'ar' ? 'بدأ التحميل' : 'Download queued');
    switchView('queue');
  } catch (err) { toast(err.message, true); }
}

document.getElementById('batchStartBtn').addEventListener('click', async () => {
  const lines = document.getElementById('batchInput').value.split(/\\r?\\n/).map(s => s.trim()).filter(Boolean);
  if (!lines.length) { toast(state.lang === 'ar' ? 'أضف رابط واحد على الأقل' : 'Paste at least one URL', true); return; }
  const preset = document.getElementById('batchPreset').value;
  const audioOnly = preset === 'audio';
  const formatId = preset === '1080p' ? 'bestvideo[height<=1080]+bestaudio/best[height<=1080]' : preset === '720p' ? 'bestvideo[height<=720]+bestaudio/best[height<=720]' : audioOnly ? 'bestaudio/best' : 'bestvideo+bestaudio/best';
  try {
    const res = await api('/api/download-batch', { method: 'POST', body: JSON.stringify({ urls: lines, formatId, audioOnly, ...getProPayload() }) });
    document.getElementById('batchInput').value = '';
    toast((state.lang === 'ar' ? 'تمت إضافة ' : 'Queued ') + res.count);
    switchView('queue');
  } catch (err) { toast(err.message, true); }
});

function formatBytesFromMeta(f) {
  if (!f) return { bytes: 0, exact: false };
  if (typeof f.filesize === 'number' && f.filesize > 0) return { bytes: f.filesize, exact: true };
  return { bytes: 0, exact: false };
}

function parseHeight(f) {
  if (!f || f.isAudioOnly) return 0;
  const res = String(f.resolution || '');
  const parts = res.split('x');
  if (parts.length === 2) {
    const h = Number(parts[1]);
    if (Number.isFinite(h) && h > 0) return h;
  }
  const m = String(f.note || '').match(/(\d{3,4})p/i);
  return m ? Number(m[1]) : 0;
}

function buildVideoQualityTiers(formats, durationSec, isAr) {
  void durationSec;
  // Prefer audio streams with exact server-reported filesize so displayed MB matches downloaded MB
  const bestAudio = formats
    .filter(f => f.isAudioOnly)
    .sort((a, b) => {
      const aHas = a.filesize > 0 ? 1 : 0;
      const bHas = b.filesize > 0 ? 1 : 0;
      if (bHas !== aHas) return bHas - aHas;
      return (b.tbr || 0) - (a.tbr || 0);
    })[0];
  const audioMeta = formatBytesFromMeta(bestAudio);

  const tierDefs = [
    { h: 2160, tag: '4K', cls: 't-accent', title: '4K Ultra HD', sub: '2160p' },
    { h: 1440, tag: '2K', cls: 't-accent', title: '2K Quad HD', sub: '1440p' },
    { h: 1080, tag: '1080P', cls: 't-ok', title: 'Full HD', sub: '1080p' },
    { h: 720, tag: '720P', cls: 't-ok', title: 'HD', sub: '720p' },
    { h: 480, tag: '480P', cls: 't-neutral', title: isAr ? 'متوسطة' : 'Standard', sub: '480p' },
    { h: 360, tag: '360P', cls: 't-neutral', title: isAr ? 'اقتصادية' : 'Data Saver', sub: '360p' },
    { h: 240, tag: '240P', cls: 't-neutral', title: isAr ? 'صغيرة جدًا' : 'Compact', sub: '240p' }
  ];

  const videoFormats = formats.filter(f => !f.isAudioOnly && parseHeight(f) > 0);
  const tiers = [];

  for (const def of tierDefs) {
    const exact = videoFormats
      .filter(f => {
        const h = parseHeight(f);
        return h >= def.h - 40 && h <= def.h + 60;
      })
      .sort((a, b) => {
        const aHas = a.filesize > 0 ? 1 : 0;
        const bHas = b.filesize > 0 ? 1 : 0;
        if (bHas !== aHas) return bHas - aHas;
        return (b.fps || 0) - (a.fps || 0) || (b.tbr || 0) - (a.tbr || 0);
      });

    if (exact.length > 0) {
      const top = exact[0];
      const vMeta = formatBytesFromMeta(top);
      // Only show size when we have exact server-reported bytes for all parts being downloaded
      const hasExactTotal = vMeta.exact && (!top.isVideoOnly || audioMeta.exact);
      const totalBytes = hasExactTotal ? (top.isVideoOnly ? vMeta.bytes + audioMeta.bytes : vMeta.bytes) : 0;
      const fpsStr = top.fps && top.fps >= 50 ? ' · ' + Math.round(top.fps) + 'fps' : '';
      const codecStr = top.vcodec ? ' · ' + String(top.vcodec).split('.')[0].toUpperCase() : '';
      // Download the exact stream whose size we measured, with safe fallback
      const fallbackSel = 'bestvideo[height<=' + def.h + ']+bestaudio/best[height<=' + def.h + ']';
      const exactSel = top.isVideoOnly && bestAudio
        ? top.formatId + '+' + bestAudio.formatId + '/' + fallbackSel
        : top.formatId + '/' + fallbackSel;
      tiers.push({
        formatId: exactSel,
        audioOnly: false,
        tag: def.tag,
        cls: def.cls,
        title: def.title,
        sub: def.sub + fpsStr + codecStr,
        size: totalBytes > 0 ? fmtBytes(totalBytes) : ''
      });
    }
  }

  if (!tiers.length) {
    tiers.push(
      { formatId: 'bestvideo+bestaudio/best', audioOnly: false, tag: 'MAX', cls: 't-accent', title: isAr ? 'أعلى جودة' : 'Best Quality', sub: 'Auto', size: '' },
      { formatId: 'bestvideo[height<=1080]+bestaudio/best[height<=1080]', audioOnly: false, tag: '1080P', cls: 't-ok', title: 'Full HD', sub: '1080p', size: '' },
      { formatId: 'bestvideo[height<=720]+bestaudio/best[height<=720]', audioOnly: false, tag: '720P', cls: 't-ok', title: 'HD', sub: '720p', size: '' }
    );
  }

  tiers.push({
    formatId: bestAudio ? bestAudio.formatId + '/bestaudio/best' : 'bestaudio/best',
    audioOnly: true,
    tag: (state.pro.audioFormat || 'mp3').toUpperCase(),
    cls: 't-warn',
    title: isAr ? 'صوت فقط' : 'Audio Only',
    sub: bestAudio && bestAudio.tbr ? Math.round(bestAudio.tbr) + ' kbps' : (isAr ? 'أعلى نقاء' : 'Best audio'),
    size: audioMeta.exact ? fmtBytes(audioMeta.bytes) : ''
  });

  return tiers;
}

// Analyzed Single Video Card
function renderVideoCard() {
  const area = document.getElementById('previewArea');
  const m = state.media;
  if (!m) { area.innerHTML = ''; return; }
  const isAr = state.lang === 'ar';
  const formats = [...(m.formats || [])].sort((a, b) => {
    const ah = parseHeight(a), bh = parseHeight(b);
    if (bh !== ah) return bh - ah;
    return (b.tbr || 0) - (a.tbr || 0);
  });
  const filtered = formats.filter(f => state.formatFilter === 'audio' ? f.isAudioOnly : state.formatFilter === 'video' ? !f.isAudioOnly : true);
  const tiers = buildVideoQualityTiers(formats, m.duration, isAr);
  const folderShort = state.customOutputDir ? (state.customOutputDir.split(/[\\\\/]/).pop() || state.customOutputDir) : (isAr ? 'المجلد الافتراضي' : 'Default folder');

  area.innerHTML =
    '<div class="media-stage">' +
      (m.thumbnail ? '<div class="ambient-glow" style="background-image:url(\\'' + esc(m.thumbnail) + '\\')"></div>' : '') +
      '<div class="media-card">' +
        '<div class="media-head">' +
          '<div class="thumb-frame">' + (m.thumbnail ? '<img src="' + esc(m.thumbnail) + '" alt="" />' : '') + '<span class="thumb-time">' + fmtDur(m.duration) + '</span></div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
              '<span class="tag t-neutral">' + esc(m.extractor || 'media') + '</span>' +
              (tiers[0]?.size ? '<span class="tag t-accent">' + esc(tiers[0].tag) + ' · ' + esc(tiers[0].size) + '</span>' : '') +
              (m._cached ? '<span class="tag t-ok">' + (isAr ? 'فوري' : 'Instant') + '</span>' : '') +
            '</div>' +
            '<div class="m-title" dir="auto">' + esc(m.title) + '</div>' +
            '<div class="m-meta">' + (m.uploader ? '<span>' + esc(m.uploader) + '</span>' : '') + (m.viewCount ? '<span>' + Number(m.viewCount).toLocaleString() + (isAr ? ' مشاهدة' : ' views') + '</span>' : '') + '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button class="btn btn-cta btn-sm" data-pick="bestvideo+bestaudio/best" data-aud="0">' + SVG.download + ' ' + (isAr ? 'تحميل بأعلى جودة' : 'Download Best') + '</button>' +
              '<button class="btn btn-sm" id="toggleStreamsBtn">' + (state.showAllFormats ? (isAr ? 'إخفاء الجودات الإضافية' : 'Hide raw streams') : (isAr ? 'كل الجودات المتاحة (' + formats.length + ')' : 'Raw streams (' + formats.length + ')')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="preset-grid">' +
          tiers.map(tr =>
            '<button class="preset-box" data-pick="' + esc(tr.formatId) + '" data-aud="' + (tr.audioOnly ? '1' : '0') + '">' +
              '<div class="preset-top"><span class="tag ' + tr.cls + '">' + esc(tr.tag) + '</span>' + (tr.size ? '<span class="preset-size">' + esc(tr.size) + '</span>' : '') + '</div>' +
              '<div class="preset-title">' + esc(tr.title) + '</div>' +
              '<div class="preset-sub">' + esc(tr.sub) + '</div>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div class="card-ctrl-bar">' +
          '<div class="card-ctrl-group">' +
            '<button class="pill-toggle ' + (state.customOutputDir ? 'on' : '') + '" id="cardPickFolderBtn">' + SVG.folder + ' <span>' + esc(folderShort) + '</span></button>' +
            '<button class="pill-toggle ' + (state.pro.embedSubtitles ? 'on' : '') + '" id="cardSubToggle" title="' + (isAr ? 'تحميل ودمج ملفات الترجمة المتاحة داخل الفيديو' : 'Download and embed available video captions') + '">' + (isAr ? 'إضافة الترجمة (عربي/إنجليزي)' : 'Include Captions (AR/EN)') + '</button>' +
            '<button class="pill-toggle ' + (state.pro.sponsorBlock ? 'on' : '') + '" id="cardSponsorToggle" title="' + (isAr ? 'حذف مقاطع إعلانات الرعاة من الفيديو تلقائيًا عبر SponsorBlock' : 'Automatically cut in-video sponsor segments via SponsorBlock') + '">' + (isAr ? 'حذف إعلانات الرعاة تلقائيًا' : 'Auto-Cut Sponsor Ads') + '</button>' +
            '<button class="pill-toggle ' + (state.pro.splitChapters ? 'on' : '') + '" id="cardChaptersToggle" title="' + (isAr ? 'تقسيم الفيديو الطويل إلى ملفات منفصلة حسب فصول يوتيوب' : 'Split long video into separate files by YouTube chapters') + '">' + (isAr ? 'تقسيم حسب الفصول' : 'Split Chapters') + '</button>' +
            '<button class="pill-toggle ' + ((state.showInlineTrim || state.pro.clipStart || state.pro.clipEnd) ? 'on' : '') + '" id="cardTrimToggle" title="' + (isAr ? 'قص وتحميل مقطع محدد بالثانية بدون تحميل الفيديو كله' : 'Download only a specific clip segment (Start -> End)') + '">' + (isAr ? 'قصّ مقطع' : 'Trim Clip') + ((state.pro.clipStart || state.pro.clipEnd) ? ' (' + esc(state.pro.clipStart || '0:00') + '→' + esc(state.pro.clipEnd || 'End') + ')' : '') + '</button>' +
          '</div>' +
          '<input id="cardPrefixInput" type="text" value="' + esc(state.customPrefix) + '" placeholder="' + (isAr ? 'اسم إضافي قبل الملف (اختياري)...' : 'Optional filename prefix...') + '" style="height:28px;padding:0 10px;font-size:12px;width:215px" />' +
        '</div>' +
        ((state.showInlineTrim || state.pro.clipStart || state.pro.clipEnd) ?
          (() => {
            const totalSec = Math.max(1, Math.floor(Number(m.duration) || 0));
            const parseTimeToSec = (str, fallback) => {
              if (!str) return fallback;
              const p = String(str).trim().split(':').map(Number);
              if (p.some(isNaN)) return fallback;
              if (p.length === 2) return Math.max(0, Math.min(totalSec, p[0] * 60 + p[1]));
              if (p.length === 3) return Math.max(0, Math.min(totalSec, p[0] * 3600 + p[1] * 60 + p[2]));
              return fallback;
            };
            const sSec = parseTimeToSec(state.pro.clipStart, 0);
            const eSec = Math.max(sSec + 1, parseTimeToSec(state.pro.clipEnd, totalSec));
            const leftPct = totalSec > 0 ? (sSec / totalSec) * 100 : 0;
            const widthPct = totalSec > 0 ? Math.max(1, ((eSec - sSec) / totalSec) * 100) : 100;
            const clipDur = Math.max(1, eSec - sSec);
            return '<div class="trim-bar">' +
              '<div class="trim-top-row">' +
                '<div style="display:flex;align-items:center;gap:8px">' +
                  '<span style="font-size:12.5px;font-weight:700;color:var(--accent)">' + (isAr ? 'قصّ المقطع بدقة الثانية' : 'Frame-Accurate Clip Trimmer') + '</span>' +
                  '<span class="tag t-accent" id="trimDurBadge">' + (isAr ? 'المدة: ' : 'Length: ') + fmtLongDur(clipDur) + '</span>' +
                '</div>' +
                '<div class="trim-presets">' +
                  '<button class="btn btn-sm" style="height:26px;font-size:11px" data-trim-preset="first30">' + (isAr ? 'أول 30ث' : 'First 30s') + '</button>' +
                  '<button class="btn btn-sm" style="height:26px;font-size:11px" data-trim-preset="first60">' + (isAr ? 'أول دقيقة' : 'First 1m') + '</button>' +
                  '<button class="btn btn-sm" style="height:26px;font-size:11px" data-trim-preset="last30">' + (isAr ? 'آخر 30ث' : 'Last 30s') + '</button>' +
                  '<button class="btn btn-ghost btn-sm" id="inlineClipClearBtn" style="height:26px;font-size:11px">' + (isAr ? 'إلغاء القص' : 'Reset') + '</button>' +
                '</div>' +
              '</div>' +
              (m.duration > 1 ?
                '<div class="trim-slider-wrap">' +
                  '<div class="trim-track"><div class="trim-fill" id="trimFill" style="left:' + leftPct.toFixed(2) + '%;width:' + widthPct.toFixed(2) + '%"></div></div>' +
                  '<input class="trim-range" id="trimRangeStart" type="range" min="0" max="' + totalSec + '" step="1" value="' + sSec + '" />' +
                  '<input class="trim-range" id="trimRangeEnd" type="range" min="1" max="' + totalSec + '" step="1" value="' + Math.min(totalSec, eSec) + '" />' +
                '</div>' : '') +
              '<div class="trim-bottom-row">' +
                '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
                  '<span style="font-size:11.5px;color:var(--muted);font-weight:600">' + (isAr ? 'البداية:' : 'Start:') + '</span>' +
                  '<input id="inlineClipStart" type="text" dir="ltr" value="' + esc(state.pro.clipStart || fmtDur(sSec)) + '" placeholder="0:00" style="width:82px;height:30px;padding:0 9px;font-size:12px;text-align:center" />' +
                  '<span class="rtl-flip" style="color:var(--dim)">→</span>' +
                  '<span style="font-size:11.5px;color:var(--muted);font-weight:600">' + (isAr ? 'النهاية:' : 'End:') + '</span>' +
                  '<input id="inlineClipEnd" type="text" dir="ltr" value="' + esc(state.pro.clipEnd || fmtDur(Math.min(totalSec, eSec))) + '" placeholder="' + fmtDur(totalSec) + '" style="width:82px;height:30px;padding:0 9px;font-size:12px;text-align:center" />' +
                '</div>' +
                '<button class="btn btn-cta btn-sm" id="inlineClipDownloadBtn" style="height:30px;padding:0 14px">' + SVG.download + ' ' + (isAr ? 'تحميل المقطع المقصوص' : 'Download Trimmed Clip') + '</button>' +
              '</div>' +
            '</div>';
          })() : '') +
        (state.showAllFormats ?
          '<div class="streams-reveal">' +
          '<div style="padding:10px 18px 0;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">' +
            '<div class="seg">' +
              '<button class="seg-item ' + (state.formatFilter==='all'?'active':'') + '" data-sf="all">' + (isAr ? 'الكل' : 'All') + '</button>' +
              '<button class="seg-item ' + (state.formatFilter==='video'?'active':'') + '" data-sf="video">' + (isAr ? 'فيديو' : 'Video') + '</button>' +
              '<button class="seg-item ' + (state.formatFilter==='audio'?'active':'') + '" data-sf="audio">' + (isAr ? 'صوت' : 'Audio') + '</button>' +
            '</div>' +
            '<span style="font-size:11.5px;color:var(--muted)">' + filtered.length + (isAr ? ' صيغة' : ' streams') + '</span>' +
          '</div>' +
          '<div class="stream-grid" style="border-top:none">' + filtered.slice(0, 48).map(f => {
            const tag = f.isAudioOnly ? '<span class="tag t-warn">AUD</span>' : f.isVideoOnly ? '<span class="tag t-neutral">VID</span>' : '<span class="tag t-ok">MIX</span>';
            const lbl = f.isAudioOnly ? (f.tbr ? Math.round(f.tbr) + 'k' : 'Audio') : ((f.resolution || f.note || f.formatId) + (f.fps && f.fps >= 50 ? ' ' + Math.round(f.fps) + 'fps' : ''));
            const estMeta = formatBytesFromMeta(f, m.duration);
            return '<div class="stream-row" data-pick="' + esc(f.formatId) + '" data-aud="' + (f.isAudioOnly ? '1' : '0') + '"><div style="display:flex;align-items:center;gap:8px">' + tag + '<strong style="font-size:12.5px">' + esc(lbl) + '</strong><span style="font-size:11px;color:var(--muted)">' + esc((f.ext||'').toUpperCase()) + '</span></div><span style="font-size:11.5px;color:var(--text-2);font-weight:600;font-variant-numeric:tabular-nums">' + (estMeta.bytes ? (estMeta.exact ? '' : '~') + fmtBytes(estMeta.bytes) : '—') + '</span></div>';
          }).join('') + '</div></div>' : '') +
      '</div>' +
    '</div>';

  area.querySelectorAll('[data-pick]').forEach(el => el.addEventListener('click', () => triggerDownload({ url: m.url || urlInput.value.trim(), formatId: el.dataset.pick, audioOnly: el.dataset.aud === '1', title: m.title, thumbnail: m.thumbnail })));
  area.querySelectorAll('[data-sf]').forEach(el => el.addEventListener('click', () => { state.formatFilter = el.dataset.sf; renderVideoCard(); }));
  const tb = document.getElementById('toggleStreamsBtn');
  if (tb) tb.addEventListener('click', () => { state.showAllFormats = !state.showAllFormats; renderVideoCard(); });
  document.getElementById('cardPickFolderBtn').addEventListener('click', async () => {
    const p = await pickFolderDialog();
    if (p) { state.customOutputDir = p; renderVideoCard(); toast(isAr ? 'تم تحديد مجلد الحفظ' : 'Save folder updated'); }
  });
  document.getElementById('cardSubToggle').addEventListener('click', () => { state.pro.embedSubtitles = !state.pro.embedSubtitles; saveProPrefs(); syncProDrawerInputs(); renderVideoCard(); });
  document.getElementById('cardSponsorToggle').addEventListener('click', () => { state.pro.sponsorBlock = !state.pro.sponsorBlock; saveProPrefs(); syncProDrawerInputs(); renderVideoCard(); });
  document.getElementById('cardChaptersToggle').addEventListener('click', () => { state.pro.splitChapters = !state.pro.splitChapters; saveProPrefs(); syncProDrawerInputs(); renderVideoCard(); });
  document.getElementById('cardTrimToggle').addEventListener('click', () => { state.showInlineTrim = !state.showInlineTrim; renderVideoCard(); });
  const ics = document.getElementById('inlineClipStart');
  const ice = document.getElementById('inlineClipEnd');
  const icc = document.getElementById('inlineClipClearBtn');
  const rStart = document.getElementById('trimRangeStart');
  const rEnd = document.getElementById('trimRangeEnd');
  const tFill = document.getElementById('trimFill');
  const tDur = document.getElementById('trimDurBadge');
  const totalDurSec = Math.max(1, Math.floor(Number(m.duration) || 0));

  const syncTrimFromSliders = () => {
    if (!rStart || !rEnd) return;
    let s = Number(rStart.value) || 0;
    let e = Number(rEnd.value) || totalDurSec;
    if (s >= e) {
      s = Math.max(0, e - 1);
      rStart.value = String(s);
    }
    state.pro.clipStart = fmtDur(s);
    state.pro.clipEnd = fmtDur(e);
    if (ics) ics.value = state.pro.clipStart;
    if (ice) ice.value = state.pro.clipEnd;
    if (tFill) {
      tFill.style.left = ((s / totalDurSec) * 100).toFixed(2) + '%';
      tFill.style.width = Math.max(1, ((e - s) / totalDurSec) * 100).toFixed(2) + '%';
    }
    if (tDur) tDur.textContent = (isAr ? 'المدة: ' : 'Length: ') + fmtLongDur(Math.max(1, e - s));
    saveProPrefs();
    syncProDrawerInputs();
  };
  if (rStart) rStart.addEventListener('input', syncTrimFromSliders);
  if (rEnd) rEnd.addEventListener('input', syncTrimFromSliders);

  area.querySelectorAll('[data-trim-preset]').forEach(btn => btn.addEventListener('click', () => {
    const p = btn.dataset.trimPreset;
    let s = 0, e = totalDurSec;
    if (p === 'first30') { s = 0; e = Math.min(totalDurSec, 30); }
    else if (p === 'first60') { s = 0; e = Math.min(totalDurSec, 60); }
    else if (p === 'last30') { s = Math.max(0, totalDurSec - 30); e = totalDurSec; }
    state.pro.clipStart = fmtDur(s);
    state.pro.clipEnd = fmtDur(e);
    saveProPrefs();
    syncProDrawerInputs();
    renderVideoCard();
  }));

  if (ics) ics.addEventListener('input', (e) => { state.pro.clipStart = e.target.value.trim(); saveProPrefs(); syncProDrawerInputs(); });
  if (ice) ice.addEventListener('input', (e) => { state.pro.clipEnd = e.target.value.trim(); saveProPrefs(); syncProDrawerInputs(); });
  if (icc) icc.addEventListener('click', () => { state.pro.clipStart = ''; state.pro.clipEnd = ''; state.showInlineTrim = false; saveProPrefs(); syncProDrawerInputs(); renderVideoCard(); });
  const icd = document.getElementById('inlineClipDownloadBtn');
  if (icd) icd.addEventListener('click', () => {
    if (ics && ics.value.trim()) state.pro.clipStart = ics.value.trim();
    if (ice && ice.value.trim()) state.pro.clipEnd = ice.value.trim();
    saveProPrefs();
    triggerDownload({ url: m.url || urlInput.value.trim(), formatId: tiers[0]?.formatId || 'bestvideo+bestaudio/best', audioOnly: false, title: m.title, thumbnail: m.thumbnail });
  });
  document.getElementById('cardPrefixInput').addEventListener('input', (e) => { state.customPrefix = e.target.value.trim(); });
}

// Analyzed Playlist Card (Power-User Playlist Manager)
function renderPlaylistCard() {
  const area = document.getElementById('previewArea');
  const m = state.media;
  if (!m || !m.isPlaylist) return;
  const isAr = state.lang === 'ar';
  const baseAll = m.playlistItems || [];
  const all = state.playlistReverse ? [...baseAll].reverse() : baseAll;
  const q = state.playlistSearch.trim().toLowerCase();
  const visible = all.filter(it => !q || (it.title || '').toLowerCase().includes(q));
  const selectedItems = all.filter(it => state.selectedPlaylistIds.has(it.id));
  const selCount = selectedItems.length;
  const selDuration = selectedItems.reduce((s, it) => s + (typeof it.duration === 'number' && it.duration > 0 ? it.duration : 0), 0);
  const firstThumb = (all.find(it => it.thumbnail) || {}).thumbnail || m.thumbnail || '';
  const folderShort = state.customOutputDir ? (state.customOutputDir.split(/[\\\\/]/).pop() || state.customOutputDir) : (isAr ? 'المجلد الافتراضي' : 'Default folder');
  const padLen = Math.max(2, String(all.length).length);
  const folderPreviewName = (state.playlistFolderName || m.title || 'Playlist').trim();
  const sampleTitle = (visible[0]?.title || 'Video').slice(0, 38);
  const extPreview = state.playlistPreset === 'audio' ? (state.pro.audioFormat || 'mp3') : (state.pro.containerFormat || 'mp4');
  const liveSavePath = state.pro.autoFolder
    ? folderShort + ' / ' + folderPreviewName + ' / ' + String(1).padStart(padLen, '0') + ' - ' + sampleTitle + '.' + extPreview
    : folderShort + ' / ' + sampleTitle + '.' + extPreview;

  const plQualities = [
    { id: 'best', lbl: isAr ? 'أعلى جودة' : 'Best' },
    { id: '2160p', lbl: '4K' },
    { id: '1440p', lbl: '2K' },
    { id: '1080p', lbl: '1080p' },
    { id: '720p', lbl: '720p' },
    { id: '480p', lbl: '480p' },
    { id: '360p', lbl: '360p' },
    { id: 'audio', lbl: (state.pro.audioFormat || 'mp3').toUpperCase() }
  ];

  area.innerHTML =
    '<div class="media-stage">' +
      (firstThumb ? '<div class="ambient-glow" style="background-image:url(\\'' + esc(firstThumb) + '\\')"></div>' : '') +
      '<div class="media-card">' +
        '<div style="padding:18px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">' +
          '<div style="min-width:0;flex:1">' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
              '<span class="tag t-accent">' + (isAr ? 'بلاي ليست · ' : 'PLAYLIST · ') + selCount + ' / ' + all.length + '</span>' +
              (selDuration > 0 ? '<span class="tag t-neutral">' + fmtLongDur(selDuration) + '</span>' : '') +
              (m._cached ? '<span class="tag t-ok">' + (isAr ? 'فوري' : 'Instant') + '</span>' : '') +
            '</div>' +
            '<div class="m-title" dir="auto">' + esc(m.title) + '</div>' +
            (m.uploader ? '<div style="font-size:12.5px;color:var(--muted)">' + esc(m.uploader) + '</div>' : '') +
          '</div>' +
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
            '<button class="btn btn-ghost btn-sm" id="plWatchlistBtn" title="' + (isAr ? 'حفظ البلاي ليست لمزامنة الحلقات الجديدة تلقائيًا لاحقًا' : 'Save playlist to Watchlist to sync only new videos later') + '">' + (isAr ? 'متابعة التحديثات' : 'Watchlist Sync') + '</button>' +
            '<button class="btn btn-ghost btn-sm" id="plCopyUrlsBtn" title="' + (isAr ? 'نسخ روابط الفيديوهات المحددة' : 'Copy selected video URLs') + '">' + SVG.copy + ' ' + (isAr ? 'نسخ الروابط' : 'Copy URLs') + '</button>' +
            '<button class="btn btn-ghost btn-sm" id="plOpenCalcBtn" title="' + (isAr ? 'حساب مدة البلاي ليست بالسرعات المختلفة' : 'Open playlist duration & study calculator') + '">' + (isAr ? 'حاسبة المدة' : 'Duration Calc') + '</button>' +
            '<button class="btn btn-cta btn-sm" style="height:36px;padding:0 16px" id="plDownloadBtn" ' + (selCount===0?'disabled':'') + '>' + SVG.download + ' ' + (isAr ? 'تحميل المحدد (' + selCount + ')' : 'Download Selected (' + selCount + ')') + '</button>' +
          '</div>' +
        '</div>' +

        '<!-- Row 1: Quality Ladder -->' +
        '<div class="pl-quality-bar">' +
          '<span class="pl-bar-lbl">' + (isAr ? 'الجودة:' : 'Quality:') + '</span>' +
          plQualities.map(pq => '<button class="q-pill ' + (state.playlistPreset===pq.id?'active':'') + '" data-pl-q="' + pq.id + '">' + esc(pq.lbl) + '</button>').join('') +
        '</div>' +

        '<!-- Row 2: Save Destination & Options -->' +
        '<div class="card-ctrl-bar">' +
          '<div class="card-ctrl-group">' +
            '<span class="pl-bar-lbl">' + (isAr ? 'الحفظ:' : 'Save to:') + '</span>' +
            '<button class="pill-toggle ' + (state.customOutputDir ? 'on' : '') + '" id="plPickFolderBtn">' + SVG.folder + ' <span>' + esc(folderShort) + '</span></button>' +
            '<button class="pill-toggle ' + (state.pro.autoFolder ? 'on' : '') + '" id="plAutoFolderToggle" title="' + (isAr ? 'حفظ الفيديوهات في مجلد خاص بأسماء مرقّمة 01، 02...' : 'Create a subfolder with numbered files 01, 02...') + '">' + (isAr ? 'مجلد مرقّم (01, 02)' : 'Numbered Folder (01, 02)') + '</button>' +
            '<button class="pill-toggle ' + (state.pro.embedSubtitles ? 'on' : '') + '" id="plSubToggle" title="' + (isAr ? 'تحميل ودمج ملفات الترجمة المتاحة داخل الفيديو' : 'Download and embed available video captions') + '">' + (isAr ? 'إضافة الترجمة (عربي/إنجليزي)' : 'Include Captions (AR/EN)') + '</button>' +
            '<button class="pill-toggle ' + (state.pro.sponsorBlock ? 'on' : '') + '" id="plSponsorToggle" title="' + (isAr ? 'حذف مقاطع إعلانات الرعاة من الفيديو تلقائيًا عبر SponsorBlock' : 'Automatically cut in-video sponsor segments via SponsorBlock') + '">' + (isAr ? 'حذف إعلانات الرعاة تلقائيًا' : 'Auto-Cut Sponsor Ads') + '</button>' +
          '</div>' +
          (state.pro.autoFolder ? '<input id="plFolderNameInput" type="text" value="' + esc(state.playlistFolderName || m.title || '') + '" placeholder="' + (isAr ? 'اسم مجلد البلاي ليست...' : 'Playlist folder name...') + '" style="height:28px;padding:0 10px;font-size:12px;width:210px" />' : '') +
        '</div>' +

        '<!-- Live Save Path Preview (updates immediately when toggling Numbered Folder!) -->' +
        '<div class="save-preview-strip" dir="ltr">' + SVG.folder + '<span id="plSavePreview">' + esc(liveSavePath) + '</span></div>' +

        '<!-- Row 3: Selection, Range & Filter -->' +
        '<div class="pl-toolbar">' +
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
            '<span class="pl-bar-lbl">' + (isAr ? 'تحديد:' : 'Select:') + '</span>' +
            '<div class="seg">' +
              '<button class="seg-item" id="plAllBtn">' + (isAr ? 'الكل' : 'All') + '</button>' +
              '<button class="seg-item" id="plNoneBtn">' + (isAr ? 'لا شيء' : 'None') + '</button>' +
              '<button class="seg-item" id="plInvertBtn">' + (isAr ? 'عكس' : 'Invert') + '</button>' +
            '</div>' +
            '<button class="btn btn-sm ' + (state.playlistReverse ? 'btn-active' : '') + '" id="plReverseBtn">' + (isAr ? 'عكس الترتيب' : 'Reverse Order') + '</button>' +
          '</div>' +
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
            '<div class="pl-range-box">' +
              '<input id="plRangeFrom" type="number" min="1" max="' + all.length + '" value="' + state.playlistRangeFrom + '" />' +
              '<span class="rtl-flip" style="color:var(--dim);font-size:11px">→</span>' +
              '<input id="plRangeTo" type="number" min="1" max="' + all.length + '" value="' + state.playlistRangeTo + '" />' +
              '<button class="btn btn-ghost btn-sm" style="height:26px;padding:0 8px" id="plApplyRangeBtn">' + (isAr ? 'تحديد النطاق' : 'Apply Range') + '</button>' +
            '</div>' +
            '<input id="plSearchInput" type="text" style="width:170px;height:32px;padding:0 10px;font-size:12px" placeholder="' + (isAr ? 'بحث بالعنوان...' : 'Filter by title...') + '" value="' + esc(state.playlistSearch) + '" />' +
          '</div>' +
        '</div>' +

        '<div class="pl-list">' +
          visible.map((it, idx) => {
            const chk = state.selectedPlaylistIds.has(it.id);
            const numBadge = state.pro.autoFolder ? '<span class="pl-idx-badge">' + String(idx + 1).padStart(padLen, '0') + '</span>' : '';
            return '<div class="pl-item ' + (chk ? 'selected' : '') + '" data-pl-id="' + esc(it.id) + '">' +
              '<div class="pl-box">' + (chk ? SVG.check : '') + '</div>' +
              (it.thumbnail ? '<img class="pl-thumb" src="' + esc(it.thumbnail) + '" alt="" />' : '') +
              '<div style="min-width:0;flex:1"><div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" dir="auto">' + numBadge + esc(it.title) + '</div><div style="font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums">' + fmtDur(it.duration) + (it.uploader ? ' · ' + esc(it.uploader) : '') + '</div></div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';

  area.querySelectorAll('[data-pl-q]').forEach(b => b.addEventListener('click', () => { state.playlistPreset = b.dataset.plQ; renderPlaylistCard(); }));
  const fnInput = document.getElementById('plFolderNameInput');
  if (fnInput) fnInput.addEventListener('input', (e) => {
    state.playlistFolderName = e.target.value;
    const prev = document.getElementById('plSavePreview');
    if (prev) prev.textContent = folderShort + ' / ' + (state.playlistFolderName.trim() || m.title || 'Playlist') + ' / ' + String(1).padStart(padLen, '0') + ' - ' + sampleTitle + '.' + extPreview;
  });
  document.getElementById('plPickFolderBtn').addEventListener('click', async () => {
    const p = await pickFolderDialog();
    if (p) { state.customOutputDir = p; renderPlaylistCard(); toast(isAr ? 'تم تحديد مجلد الحفظ' : 'Save folder updated'); }
  });
  document.getElementById('plAutoFolderToggle').addEventListener('click', () => { state.pro.autoFolder = !state.pro.autoFolder; saveProPrefs(); syncProDrawerInputs(); renderPlaylistCard(); });
  document.getElementById('plSubToggle').addEventListener('click', () => { state.pro.embedSubtitles = !state.pro.embedSubtitles; saveProPrefs(); syncProDrawerInputs(); renderPlaylistCard(); });
  document.getElementById('plSponsorToggle').addEventListener('click', () => { state.pro.sponsorBlock = !state.pro.sponsorBlock; saveProPrefs(); syncProDrawerInputs(); renderPlaylistCard(); });

  document.getElementById('plSearchInput').addEventListener('input', (e) => { state.playlistSearch = e.target.value; renderPlaylistCard(); const i = document.getElementById('plSearchInput'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } });
  document.getElementById('plAllBtn').addEventListener('click', () => { visible.forEach(it => state.selectedPlaylistIds.add(it.id)); renderPlaylistCard(); });
  document.getElementById('plNoneBtn').addEventListener('click', () => { state.selectedPlaylistIds.clear(); renderPlaylistCard(); });
  document.getElementById('plInvertBtn').addEventListener('click', () => {
    visible.forEach(it => { if (state.selectedPlaylistIds.has(it.id)) state.selectedPlaylistIds.delete(it.id); else state.selectedPlaylistIds.add(it.id); });
    renderPlaylistCard();
  });
  document.getElementById('plReverseBtn').addEventListener('click', () => { state.playlistReverse = !state.playlistReverse; renderPlaylistCard(); });
  document.getElementById('plApplyRangeBtn').addEventListener('click', () => {
    const f = Math.max(1, Math.min(all.length, Number(document.getElementById('plRangeFrom').value) || 1));
    const to = Math.max(f, Math.min(all.length, Number(document.getElementById('plRangeTo').value) || all.length));
    state.playlistRangeFrom = f; state.playlistRangeTo = to;
    state.selectedPlaylistIds = new Set(all.slice(f - 1, to).map(it => it.id));
    renderPlaylistCard();
    toast((isAr ? 'تم تحديد النطاق ' : 'Selected range ') + f + '–' + to);
  });
  document.getElementById('plCopyUrlsBtn').addEventListener('click', async () => {
    if (!selectedItems.length) { toast(isAr ? 'لم يتم تحديد أي فيديو' : 'No videos selected', true); return; }
    await navigator.clipboard.writeText(selectedItems.map(i => i.url).join('\\n')).catch(() => {});
    toast((isAr ? 'تم نسخ ' : 'Copied ') + selectedItems.length + (isAr ? ' رابط' : ' URLs'));
  });
  document.getElementById('plWatchlistBtn').addEventListener('click', async () => {
    try {
      const res = await api('/api/watchlist', {
        method: 'POST',
        body: JSON.stringify({ url: m.url || urlInput.value.trim(), title: m.title, syncedIds: all.map(i => i.id).filter(Boolean) })
      });
      state.watchlist = res.items || [];
      renderWatchlist();
      toast(isAr ? 'تمت إضافة البلاي ليست لقائمة المتابعة في الانتظار' : 'Saved to Watchlist in Queue');
    } catch (err) { toast(err.message, true); }
  });
  document.getElementById('plOpenCalcBtn').addEventListener('click', () => {
    state.calcPlaylist = { title: m.title, items: all };
    state.calcFrom = 1; state.calcTo = all.length;
    switchView('tools');
    document.querySelector('[data-tool-tab="calc"]')?.click();
    renderCalcResult();
  });

  area.querySelectorAll('[data-pl-id]').forEach(row => row.addEventListener('click', () => { const id = row.dataset.plId; if (state.selectedPlaylistIds.has(id)) state.selectedPlaylistIds.delete(id); else state.selectedPlaylistIds.add(id); renderPlaylistCard(); }));
  document.getElementById('plDownloadBtn').addEventListener('click', async () => {
    const chosen = all.filter(it => state.selectedPlaylistIds.has(it.id));
    if (!chosen.length) return;
    const p = state.playlistPreset, audioOnly = p === 'audio';
    const formatMap = {
      '2160p': 'bestvideo[height<=2160]+bestaudio/best[height<=2160]',
      '1440p': 'bestvideo[height<=1440]+bestaudio/best[height<=1440]',
      '1080p': 'bestvideo[height<=1080]+bestaudio/best[height<=1080]',
      '720p': 'bestvideo[height<=720]+bestaudio/best[height<=720]',
      '480p': 'bestvideo[height<=480]+bestaudio/best[height<=480]',
      '360p': 'bestvideo[height<=360]+bestaudio/best[height<=360]',
      audio: 'bestaudio/best',
      best: 'bestvideo+bestaudio/best'
    };
    const formatId = formatMap[p] || 'bestvideo+bestaudio/best';
    const folderTitle = (state.playlistFolderName || m.title || '').trim();
    try {
      const res = await api('/api/download-batch', { method: 'POST', body: JSON.stringify({ items: chosen.map(c => ({ url: c.url, title: c.title, thumbnail: c.thumbnail })), playlistTitle: folderTitle, formatId, audioOnly, ...getProPayload() }) });
      toast((isAr ? 'تمت إضافة ' : 'Queued ') + res.count);
      switchView('queue');
    } catch (err) { toast(err.message, true); }
  });
}

// Floating Mini-Bar
function renderMiniBar() {
  const bar = document.getElementById('miniBar');
  if (!bar) return;
  const active = state.jobs.filter(j => ['queued','downloading','merging','verifying'].includes(j.status));
  if (!active.length || state.view === 'queue') {
    bar.classList.remove('show');
    return;
  }
  const avgPct = active.reduce((s, j) => s + (Number(j.percent) || 0), 0) / active.length;
  const mbps = active.reduce((s, j) => s + (j.speedMbps || 0), 0);
  const isAr = state.lang === 'ar';
  document.getElementById('miniBarText').textContent = active.length + (isAr ? ' جاري · ' : ' active · ') + avgPct.toFixed(0) + '%';
  document.getElementById('miniBarFill').style.width = Math.max(2, Math.min(100, avgPct)).toFixed(1) + '%';
  document.getElementById('miniBarSpeed').textContent = mbps > 0 ? mbps.toFixed(1) + ' MB/s' : '';
  bar.classList.add('show');
}
document.getElementById('miniBarOpenBtn').addEventListener('click', () => switchView('queue'));

// Queue View
function renderJobs() {
  const active = state.jobs.filter(j => ['queued','downloading','merging','verifying'].includes(j.status));
  const paused = state.jobs.filter(j => j.status === 'paused');
  const failed = state.jobs.filter(j => j.status === 'failed' || j.status === 'cancelled');
  const pill = document.getElementById('queuePill');
  pill.textContent = String(active.length);
  pill.style.display = active.length > 0 ? 'grid' : 'none';
  document.getElementById('pauseAllBtn').style.display = active.length > 0 ? 'inline-flex' : 'none';
  document.getElementById('resumeAllBtn').style.display = paused.length > 0 ? 'inline-flex' : 'none';
  document.getElementById('retryFailedBtn').style.display = failed.length > 0 ? 'inline-flex' : 'none';
  document.getElementById('cancelAllBtn').style.display = (active.length + paused.length) > 0 ? 'inline-flex' : 'none';
  renderMiniBar();
  const mbps = active.reduce((s, j) => s + (j.speedMbps || 0), 0);
  const isAr = state.lang === 'ar';
  document.getElementById('queueThroughput').textContent = active.length > 0
    ? active.length + (isAr ? ' نشط · ' : ' active · ') + mbps.toFixed(2) + ' MB/s'
    : (isAr ? 'جاهز لاستقبال التحميلات' : 'Idle · Ready for downloads');

  const wrap = document.getElementById('queueList');
  if (!state.jobs.length) {
    wrap.innerHTML = '<div class="list-frame"><div class="empty"><strong style="color:var(--text)">' + (isAr ? 'لا توجد تحميلات حاليًا' : 'Queue is empty') + '</strong><div>' + (isAr ? 'الصق رابط فيديو أو بلاي ليست للبدء.' : 'Paste a video or playlist link to begin.') + '</div><button class="btn btn-cta btn-sm" style="margin-top:6px;height:32px" id="eqGo">' + (isAr ? 'اذهب للتحميل' : 'Start Download') + '</button></div></div>';
    document.getElementById('eqGo').addEventListener('click', () => switchView('download'));
    return;
  }

  // Keep exact FIFO order within each priority bucket:
  // 1) Actively downloading/merging/verifying at the very top
  // 2) Queued items in exact requested order (#1, #2, #3...)
  // 3) Paused items
  // 4) Completed / Failed / Cancelled at the bottom
  const rank = (s) => (['downloading','merging','verifying'].includes(s) ? 0 : s === 'queued' ? 1 : s === 'paused' ? 2 : 3);
  const indexed = state.jobs.map((j, idx) => ({ j, idx }));
  indexed.sort((a, b) => rank(a.j.status) - rank(b.j.status) || a.idx - b.idx);

  function formatJobError(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (/no space left on device|errno 28|enospc/i.test(s)) {
      return isAr
        ? 'القرص ممتلئ! لا توجد مساحة كافية في مجلد الحفظ — غيّر مجلد الحفظ إلى قرص آخر (مثل D: أو G:) من الإعدادات.'
        : 'Disk is full! Not enough free space in the save folder — choose another drive in Settings.';
    }
    const errIdx = s.lastIndexOf('ERROR:');
    if (errIdx >= 0) return s.slice(errIdx).trim();
    return s;
  }

  wrap.innerHTML = '<div class="list-frame">' + indexed.map(({ j, idx }) => {
    const tc = j.status === 'completed' ? 't-ok' : j.status === 'failed' ? 't-err' : (j.status === 'paused' || j.status === 'cancelled') ? 't-warn' : 't-accent';
    const fc = j.status === 'completed' ? 'ok' : j.status === 'failed' ? 'err' : '';
    const pct = Math.max(0, Math.min(100, Number(j.percent || 0)));
    const isAct = ['queued','downloading','merging','verifying'].includes(j.status);
    const isP = j.status === 'paused', canR = j.status === 'failed' || j.status === 'cancelled';
    const isIndeterminate = (j.status === 'downloading' || j.status === 'merging' || j.status === 'verifying') && pct < 1;
    const isClipJob = Boolean(j.proOpts && (j.proOpts.clipStart || j.proOpts.clipEnd));
    const phaseNote = isIndeterminate
      ? (isClipJob
          ? (isAr ? 'جاري قصّ وتحميل المقطع بدقة...' : 'Trimming & downloading clip...')
          : (isAr ? 'جاري الاتصال وتجهيز البث...' : 'Connecting & preparing stream...'))
      : (j.status === 'merging'
          ? (isAr ? 'جاري الدمج والمعالجة...' : 'Merging & processing...')
          : (j.status === 'verifying' ? (isAr ? 'جاري التحقق من الملف...' : 'Verifying file...') : ''));
    const friendlyErr = j.errorMessage ? formatJobError(j.errorMessage) : '';

    return '<div class="q-row">' +
      '<div class="q-top">' +
        '<div class="q-left">' +
          '<span class="pl-idx-badge" dir="ltr">#' + (idx + 1) + '</span>' +
          (j.thumbnail ? '<img class="q-thumb" src="' + esc(j.thumbnail) + '" alt="" />' : '') +
          '<div style="min-width:0;flex:1"><div style="display:flex;align-items:center;gap:8px"><span class="tag ' + tc + '">' + esc(j.status) + '</span>' + (isClipJob ? '<span class="tag t-neutral" dir="ltr">' + esc(j.proOpts.clipStart || '0:00') + '→' + esc(j.proOpts.clipEnd || 'End') + '</span>' : '') + '<span class="q-title" dir="auto">' + esc(j.title) + '</span></div><div class="q-sub" dir="ltr">' + esc(j.filePath || j.proOpts?.outputDir || j.url) + '</div></div>' +
        '</div>' +
        '<div style="display:flex;gap:5px">' +
          (isAct ? '<button class="btn btn-icon" data-pause="' + esc(j.downloadId) + '" title="Pause">' + SVG.pause + '</button>' : '') +
          (isAct ? '<button class="btn btn-danger btn-icon" data-cancel="' + esc(j.downloadId) + '" title="Cancel">' + SVG.x + '</button>' : '') +
          (isP ? '<button class="btn btn-cta btn-sm" style="height:31px" data-resume="' + esc(j.downloadId) + '">' + SVG.play + '</button>' : '') +
          (canR ? '<button class="btn btn-icon" data-retry="' + esc(j.downloadId) + '" title="Retry">' + SVG.retry + '</button>' : '') +
          (j.status === 'completed' && j.filePath ? '<button class="btn btn-cta btn-icon" style="height:31px;width:31px" data-play="' + esc(j.filePath) + '" title="Play">' + SVG.play + '</button>' : '') +
          (j.status === 'completed' && j.filePath ? '<button class="btn btn-icon" data-open="' + esc(j.filePath) + '" title="Folder">' + SVG.folder + '</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="q-mid">' +
        '<div><div class="p-track"><div class="p-fill ' + fc + (isIndeterminate ? ' indeterminate' : '') + '" style="width:' + (isIndeterminate ? '38' : pct.toFixed(1)) + '%"></div></div>' +
        '<div class="q-stats">' + (phaseNote ? '<span style="color:var(--accent);font-weight:600">' + esc(phaseNote) + '</span>' : '<span dir="ltr"><strong>' + pct.toFixed(1) + '%</strong></span>') + '<span dir="ltr">' + esc(j.speed || '—') + '</span><span dir="ltr">' + fmtBytes(j.downloaded || j.fileSize) + ' / ' + fmtBytes(j.total || j.fileSize) + '</span><span dir="ltr">ETA ' + (j.eta != null ? fmtDur(j.eta) : '—') + '</span></div></div>' +
        '<div>' + buildSparklineSvg(j.speedHistory) + '</div>' +
      '</div>' +
      (friendlyErr ? '<div style="margin-top:8px;font-size:12px;color:var(--danger)" dir="auto">' + esc(friendlyErr) + '</div>' : '') +
    '</div>';
  }).join('') + '</div>';

  wrap.querySelectorAll('[data-pause]').forEach(b => b.addEventListener('click', () => { api('/api/pause', { method: 'POST', body: JSON.stringify({ downloadId: b.dataset.pause }) }); toast(isAr ? 'تم الإيقاف المؤقت' : 'Paused'); }));
  wrap.querySelectorAll('[data-resume]').forEach(b => b.addEventListener('click', () => { api('/api/resume', { method: 'POST', body: JSON.stringify({ downloadId: b.dataset.resume }) }); toast(isAr ? 'جاري الاستكمال...' : 'Resuming...'); }));
  wrap.querySelectorAll('[data-cancel]').forEach(b => b.addEventListener('click', () => api('/api/cancel', { method: 'POST', body: JSON.stringify({ downloadId: b.dataset.cancel }) })));
  wrap.querySelectorAll('[data-retry]').forEach(b => b.addEventListener('click', () => api('/api/retry', { method: 'POST', body: JSON.stringify({ downloadId: b.dataset.retry }) })));
  wrap.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => api('/api/open-file', { method: 'POST', body: JSON.stringify({ filePath: b.dataset.play }) })));
  wrap.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => api('/api/open-folder', { method: 'POST', body: JSON.stringify({ filePath: b.dataset.open }) })));
}
document.getElementById('afterQueueSelect').addEventListener('change', async (e) => {
  const action = e.target.value;
  await api('/api/after-queue', { method: 'POST', body: JSON.stringify({ action }) }).catch(() => {});
  toast(state.lang === 'ar' ? 'تم ضبط إجراء ما بعد الانتظار' : 'After-queue action updated');
});
document.getElementById('pauseAllBtn').addEventListener('click', () => { api('/api/pause-all', { method: 'POST' }); toast(state.lang === 'ar' ? 'تم إيقاف الكل مؤقتًا' : 'Paused all'); });
document.getElementById('resumeAllBtn').addEventListener('click', () => { api('/api/resume-all', { method: 'POST' }); toast(state.lang === 'ar' ? 'جاري استئناف الكل...' : 'Resuming all...'); });
document.getElementById('retryFailedBtn').addEventListener('click', () => { api('/api/retry-failed', { method: 'POST' }); toast(state.lang === 'ar' ? 'إعادة المحاولة...' : 'Retrying failed...'); });
document.getElementById('cancelAllBtn').addEventListener('click', () => { api('/api/cancel-all', { method: 'POST' }); toast(state.lang === 'ar' ? 'تم إلغاء الكل' : 'Cancelled all'); });
document.getElementById('clearFinishedBtn').addEventListener('click', () => api('/api/clear-finished', { method: 'POST' }));

// Schedule Queue Controls
function renderScheduleBanner() {
  const b = document.getElementById('scheduleBanner');
  const clr = document.getElementById('scheduleClearBtn');
  if (!b) return;
  const isAr = state.lang === 'ar';
  if (!state.scheduledStartAt) {
    b.classList.remove('show');
    if (clr) clr.style.display = 'none';
    return;
  }
  if (clr) clr.style.display = 'inline-grid';
  b.innerHTML =
    '<div style="display:flex;align-items:center;gap:10px"><span class="tag t-accent">' + (isAr ? 'مجدول' : 'SCHEDULED') + '</span><span style="font-size:12.5px;font-weight:600">' + (isAr ? 'سيبدأ التحميل تلقائيًا الساعة ' : 'Queue will automatically start at ') + '<strong dir="ltr">' + esc(state.scheduledStartAt) + '</strong></span></div>' +
    '<button class="btn btn-sm" id="schedBannerCancel">' + (isAr ? 'إلغاء الجدولة' : 'Cancel Schedule') + '</button>';
  b.classList.add('show');
  document.getElementById('schedBannerCancel')?.addEventListener('click', () => clearScheduleQueue());
}
async function clearScheduleQueue() {
  await api('/api/schedule-queue', { method: 'POST', body: JSON.stringify({ startAt: null }) }).catch(() => {});
  state.scheduledStartAt = null;
  renderScheduleBanner();
  toast(state.lang === 'ar' ? 'تم إلغاء الجدولة' : 'Schedule cleared');
}
document.getElementById('scheduleSetBtn')?.addEventListener('click', async () => {
  const val = (document.getElementById('scheduleTimeInput')?.value || '').trim();
  if (!val) { toast(state.lang === 'ar' ? 'اختر وقت البدء أولًا' : 'Pick a start time first', true); return; }
  try {
    const res = await api('/api/schedule-queue', { method: 'POST', body: JSON.stringify({ startAt: val }) });
    state.scheduledStartAt = res.startAt;
    renderScheduleBanner();
    toast((state.lang === 'ar' ? 'تمت الجدولة للساعة ' : 'Scheduled for ') + val);
  } catch (err) { toast(err.message, true); }
});
document.getElementById('scheduleClearBtn')?.addEventListener('click', clearScheduleQueue);

// Smart Playlist Watchlist (Sync New Videos Only)
async function loadWatchlist() {
  try {
    const { items } = await api('/api/watchlist');
    state.watchlist = items || [];
    renderWatchlist();
  } catch {}
}
function renderWatchlist() {
  const area = document.getElementById('watchlistArea');
  if (!area) return;
  if (!state.watchlist.length) { area.innerHTML = ''; return; }
  const isAr = state.lang === 'ar';
  area.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">' +
      '<span style="font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.6px">' + (isAr ? 'قوائم التشغيل المتابَعة (مزامنة الجديد فقط)' : 'Playlist Watchlist (Sync New Only)') + '</span>' +
    '</div>' +
    '<div class="list-frame">' + state.watchlist.map(w =>
      '<div class="recent-item">' +
        '<div style="min-width:0;flex:1"><div class="recent-name" dir="auto">' + esc(w.title) + '</div><div class="recent-meta">' + (w.syncedIds?.length || 0) + (isAr ? ' فيديو متابَع · آخر مزامنة ' : ' tracked · synced ') + new Date(w.lastSyncedAt).toLocaleDateString() + '</div></div>' +
        '<div style="display:flex;gap:6px"><button class="btn btn-cta btn-sm" style="height:30px" data-wl-sync="' + esc(w.url) + '">' + (isAr ? 'مزامنة الجديد' : 'Sync New') + '</button><button class="btn btn-danger btn-icon" style="width:30px;height:30px" data-wl-del="' + esc(w.url) + '">' + SVG.x + '</button></div>' +
      '</div>'
    ).join('') + '</div>';

  area.querySelectorAll('[data-wl-sync]').forEach(btn => btn.addEventListener('click', async () => {
    const url = btn.dataset.wlSync;
    btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
    try {
      const res = await api('/api/watchlist/sync', { method: 'POST', body: JSON.stringify({ url }) });
      state.watchlist = res.items || state.watchlist;
      renderWatchlist();
      toast(res.added > 0
        ? (isAr ? 'تمت إضافة ' + res.added + ' فيديو جديد للانتظار!' : 'Queued ' + res.added + ' new videos!')
        : (isAr ? 'لا توجد فيديوهات جديدة حاليًا' : 'Already up to date (0 new videos)'));
    } catch (err) { toast(err.message, true); }
    finally { btn.disabled = false; renderWatchlist(); }
  }));
  area.querySelectorAll('[data-wl-del]').forEach(btn => btn.addEventListener('click', async () => {
    const res = await api('/api/watchlist', { method: 'DELETE', body: JSON.stringify({ url: btn.dataset.wlDel }) });
    state.watchlist = res.items || [];
    renderWatchlist();
  }));
}

// Tools Hub
document.querySelectorAll('[data-tool-tab]').forEach(btn => btn.addEventListener('click', () => {
  const tab = btn.dataset.toolTab;
  document.querySelectorAll('[data-tool-tab]').forEach(b => b.classList.toggle('active', b.dataset.toolTab === tab));
  document.querySelectorAll('.tool-pane').forEach(p => p.classList.toggle('active', p.id === 'tool-' + tab));
}));

document.getElementById('calcPasteBtn').addEventListener('click', async () => { try { const tx = (await navigator.clipboard.readText()).trim(); if (tx) document.getElementById('calcUrlInput').value = tx; } catch {} });
async function runPlaylistCalc() {
  const url = document.getElementById('calcUrlInput').value.trim();
  if (!url) { toast(state.lang === 'ar' ? 'الصق رابط البلاي ليست أولًا' : 'Paste a playlist URL first', true); return; }
  const btn = document.getElementById('calcRunBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
  try {
    const { info } = await api('/api/analyze', { method: 'POST', body: JSON.stringify({ url }) });
    const items = info.isPlaylist && Array.isArray(info.playlistItems) ? info.playlistItems : [{ id: info.id, title: info.title, url: info.url, duration: info.duration, thumbnail: info.thumbnail, uploader: info.uploader }];
    state.calcPlaylist = { title: info.title, items }; state.calcFrom = 1; state.calcTo = items.length;
    renderCalcResult();
  } catch (err) { toast(err.message, true); }
  finally { btn.disabled = false; btn.textContent = t('calcBtn'); }
}
document.getElementById('calcRunBtn').addEventListener('click', runPlaylistCalc);
document.getElementById('calcUrlInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runPlaylistCalc(); });

function renderCalcResult() {
  const wrap = document.getElementById('calcResultArea'), pl = state.calcPlaylist;
  if (!pl) return;
  const isAr = state.lang === 'ar', n = pl.items.length;
  const from = Math.max(1, Math.min(state.calcFrom, n)), to = Math.max(from, Math.min(state.calcTo, n));
  const slice = pl.items.slice(from - 1, to);
  const durs = slice.map(v => typeof v.duration === 'number' && v.duration > 0 ? v.duration : 0);
  const totalSec = durs.reduce((a, b) => a + b, 0);
  const valid = durs.filter(d => d > 0);
  const avg = valid.length ? totalSec / valid.length : 0;
  const max = valid.length ? Math.max(...valid) : 0;
  const min = valid.length ? Math.min(...valid) : 0;
  const days = Math.max(1, Math.ceil((totalSec / (state.calcStudySpeed || 1)) / (Math.max(5, state.calcDailyMins || 60) * 60)));
  const finish = new Date(Date.now() + days * 86400 * 1000).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' });

  wrap.innerHTML =
    '<div class="panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">' +
        '<div><span class="tag t-accent">' + slice.length + ' / ' + n + (isAr ? ' فيديو' : ' videos') + '</span><div class="m-title" dir="auto">' + esc(pl.title) + '</div></div>' +
        '<button class="btn btn-cta btn-sm" style="height:34px" id="calcDlBtn">' + SVG.download + ' ' + (isAr ? 'تحميل النطاق (' + slice.length + ')' : 'Download Range (' + slice.length + ')') + '</button>' +
      '</div>' +
      '<div class="metrics-bar" style="margin-bottom:14px">' +
        '<div class="metric-cell"><div class="metric-k">' + (isAr ? 'المدة الإجمالية' : 'Total') + '</div><div class="metric-v" style="font-size:17px">' + fmtLongDur(totalSec) + '</div></div>' +
        '<div class="metric-cell"><div class="metric-k">' + (isAr ? 'المتوسط' : 'Average') + '</div><div class="metric-v" style="font-size:17px">' + fmtLongDur(avg) + '</div></div>' +
        '<div class="metric-cell"><div class="metric-k">' + (isAr ? 'أطول فيديو' : 'Longest') + '</div><div class="metric-v" style="font-size:17px">' + fmtLongDur(max) + '</div></div>' +
        '<div class="metric-cell"><div class="metric-k">' + (isAr ? 'أقصر فيديو' : 'Shortest') + '</div><div class="metric-v" style="font-size:17px">' + fmtLongDur(min) + '</div></div>' +
      '</div>' +
      '<div class="speed-row">' + [1, 1.25, 1.5, 1.75, 2].map(s => '<div class="speed-cell ' + (s===1.5?'hi':'') + '"><div class="speed-x">' + s + 'x</div><div class="speed-t">' + fmtLongDur(totalSec/s) + '</div></div>').join('') + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">' +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
          '<span style="font-size:12px;color:var(--muted)">' + (isAr ? 'النطاق:' : 'Range:') + '</span>' +
          '<input id="cFrom" type="number" min="1" max="' + n + '" value="' + from + '" style="width:68px" />' +
          '<input id="cTo" type="number" min="1" max="' + n + '" value="' + to + '" style="width:68px" />' +
          '<span style="font-size:12px;color:var(--muted);margin-inline-start:8px">' + (isAr ? 'دقيقة/يوم:' : 'Min/day:') + '</span>' +
          '<input id="cDay" type="number" min="5" max="1440" value="' + state.calcDailyMins + '" style="width:74px" />' +
          '<select id="cSpd"><option value="1" '+(state.calcStudySpeed===1?'selected':'')+'>1x</option><option value="1.25" '+(state.calcStudySpeed===1.25?'selected':'')+'>1.25x</option><option value="1.5" '+(state.calcStudySpeed===1.5?'selected':'')+'>1.5x</option><option value="2" '+(state.calcStudySpeed===2?'selected':'')+'>2x</option></select>' +
        '</div>' +
        '<strong style="font-size:13.5px">' + days + (isAr ? ' يوم (ينتهي ' : ' days (est. ') + finish + ')</strong>' +
      '</div>' +
    '</div>';

  document.getElementById('cFrom').addEventListener('change', (e) => { state.calcFrom = Number(e.target.value) || 1; renderCalcResult(); });
  document.getElementById('cTo').addEventListener('change', (e) => { state.calcTo = Number(e.target.value) || n; renderCalcResult(); });
  document.getElementById('cDay').addEventListener('change', (e) => { state.calcDailyMins = Math.max(5, Number(e.target.value) || 60); renderCalcResult(); });
  document.getElementById('cSpd').addEventListener('change', (e) => { state.calcStudySpeed = Number(e.target.value) || 1; renderCalcResult(); });
  document.getElementById('calcDlBtn').addEventListener('click', async () => {
    try {
      const res = await api('/api/download-batch', { method: 'POST', body: JSON.stringify({ items: slice.map(c => ({ url: c.url, title: c.title, thumbnail: c.thumbnail })), playlistTitle: pl.title, formatId: 'bestvideo+bestaudio/best', audioOnly: false, ...getProPayload() }) });
      toast((isAr ? 'تمت إضافة ' : 'Queued ') + res.count); switchView('queue');
    } catch (err) { toast(err.message, true); }
  });
}

// Transcript & Captions Extractor
document.getElementById('trPasteBtn').addEventListener('click', async () => { try { const tx = (await navigator.clipboard.readText()).trim(); if (tx) document.getElementById('trUrlInput').value = tx; } catch {} });
async function runTranscript() {
  const url = document.getElementById('trUrlInput').value.trim();
  if (!url) { toast(state.lang === 'ar' ? 'الصق رابط الفيديو أولًا' : 'Paste a video URL first', true); return; }
  const btn = document.getElementById('trRunBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
  try {
    const data = await api('/api/transcript', { method: 'POST', body: JSON.stringify({ url, lang: document.getElementById('trLangSelect').value }) });
    state.transcriptData = data; state.transcriptView = 'plain';
    renderTranscriptResult();
    toast(state.lang === 'ar' ? 'تم استخراج النص بنجاح' : 'Transcript extracted');
  } catch (err) { toast(err.message, true); }
  finally { btn.disabled = false; btn.textContent = t('trRunBtn'); }
}
document.getElementById('trRunBtn').addEventListener('click', runTranscript);
document.getElementById('trUrlInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runTranscript(); });

function renderTranscriptResult() {
  const wrap = document.getElementById('trResultArea'), d = state.transcriptData;
  if (!d) { wrap.innerHTML = ''; return; }
  const isAr = state.lang === 'ar';
  const text = state.transcriptView === 'srt' ? d.srt : d.plainText;
  wrap.innerHTML =
    '<div class="panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<div class="seg"><button class="seg-item ' + (state.transcriptView==='plain'?'active':'') + '" id="trViewPlain">' + (isAr ? 'نص نظيف (AI)' : 'Clean Text') + '</button><button class="seg-item ' + (state.transcriptView==='srt'?'active':'') + '" id="trViewSrt">SRT</button></div>' +
          '<span class="tag t-neutral">' + d.wordCount + (isAr ? ' كلمة' : ' words') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:6px">' +
          '<button class="btn btn-cta btn-sm" id="trCopyBtn">' + SVG.copy + ' ' + (isAr ? 'نسخ النص' : 'Copy Text') + '</button>' +
          '<button class="btn btn-sm" id="trSaveTxtBtn">.TXT</button>' +
          '<button class="btn btn-sm" id="trSaveSrtBtn">.SRT</button>' +
        '</div>' +
      '</div>' +
      '<div class="ai-prompt-bar">' +
        '<span style="font-size:11.5px;font-weight:700;color:var(--accent)">' + (isAr ? 'نسخ جاهز للذكاء الاصطناعي (ChatGPT / Gemini):' : 'Copy AI-Ready Prompt:') + '</span>' +
        '<button class="btn btn-sm" style="height:28px" id="trAiSumBtn">' + (isAr ? 'تلخيص شامل' : 'Summarize') + '</button>' +
        '<button class="btn btn-sm" style="height:28px" id="trAiKeyBtn">' + (isAr ? 'أهم النقاط' : 'Key Takeaways') + '</button>' +
        '<button class="btn btn-sm" style="height:28px" id="trAiQuizBtn">' + (isAr ? 'أسئلة مراجعة' : 'Study Quiz') + '</button>' +
      '</div>' +
      '<textarea class="transcript-box" dir="auto" readonly>' + esc(text) + '</textarea>' +
    '</div>';

  document.getElementById('trViewPlain').addEventListener('click', () => { state.transcriptView = 'plain'; renderTranscriptResult(); });
  document.getElementById('trViewSrt').addEventListener('click', () => { state.transcriptView = 'srt'; renderTranscriptResult(); });
  document.getElementById('trCopyBtn').addEventListener('click', async () => { await navigator.clipboard.writeText(text).catch(() => {}); toast(isAr ? 'تم النسخ للحافظة' : 'Copied to clipboard'); });
  const copyPrompt = async (prefix) => {
    await navigator.clipboard.writeText(prefix + '\\n\\n---\\n' + d.plainText).catch(() => {});
    toast(isAr ? 'تم نسخ الأمر + النص! الصقه في ChatGPT أو Gemini' : 'Copied prompt + transcript! Paste in ChatGPT or Gemini');
  };
  document.getElementById('trAiSumBtn').addEventListener('click', () => copyPrompt(isAr ? 'لخّص نص الفيديو التالي بوضوح في فقرات منظمة وأهم الأفكار العملية:' : 'Summarize the following video transcript clearly into structured sections and actionable takeaways:'));
  document.getElementById('trAiKeyBtn').addEventListener('click', () => copyPrompt(isAr ? 'استخرج أهم 10 نقاط ومعلومات أساسية من نص الفيديو التالي في قائمة نقطية مرتبة:' : 'Extract the top 10 key takeaways and core insights from the following video transcript as concise bullet points:'));
  document.getElementById('trAiQuizBtn').addEventListener('click', () => copyPrompt(isAr ? 'أنشئ 10 أسئلة مراجعة (اختيار من متعدد مع الإجابات الصحيحة) بناءً على نص المحاضرة/الفيديو التالي:' : 'Create a 10-question multiple-choice study quiz with an answer key based on the following video transcript:'));
  const dlBlob = (content, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  document.getElementById('trSaveTxtBtn').addEventListener('click', () => dlBlob(d.plainText, 'transcript.txt'));
  document.getElementById('trSaveSrtBtn').addEventListener('click', () => dlBlob(d.srt, 'subtitles.srt'));
}

// FFmpeg Converter
document.querySelectorAll('.tool-op').forEach(b => b.addEventListener('click', () => {
  state.toolOp = b.dataset.toolOp;
  document.querySelectorAll('.tool-op').forEach(x => x.classList.toggle('active', x.dataset.toolOp === state.toolOp));
  document.getElementById('targetSizeBar')?.classList.toggle('show', state.toolOp === 'target-size');
}));
document.querySelectorAll('[data-target-mb]').forEach(b => b.addEventListener('click', () => {
  document.getElementById('toolTargetMb').value = b.dataset.targetMb;
}));
document.getElementById('browseToolFileBtn').addEventListener('click', async () => {
  const p = await pickFileDialog();
  if (p) {
    document.getElementById('toolInputPath').value = p;
    const base = p.split(/[\\\\/]/).pop() || p;
    document.getElementById('toolFileTitle').textContent = base;
    document.getElementById('toolFileSub').textContent = p;
    document.getElementById('browseToolFileBtn').classList.add('has-file');
  }
});
document.getElementById('runMediaToolBtn').addEventListener('click', async () => {
  const inputPath = document.getElementById('toolInputPath').value.trim();
  if (!inputPath) { toast(state.lang === 'ar' ? 'اختار ملف أولًا' : 'Choose a file first', true); return; }
  const btn = document.getElementById('runMediaToolBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
  try {
    const targetSizeMb = state.toolOp === 'target-size' ? Number(document.getElementById('toolTargetMb').value) || 10 : undefined;
    const { result } = await api('/api/media-tool', { method: 'POST', body: JSON.stringify({ inputPath, operation: state.toolOp, startTime: document.getElementById('toolStart').value.trim(), endTime: document.getElementById('toolEnd').value.trim(), targetSizeMb }) });
    toast(state.lang === 'ar' ? 'تم التحويل بنجاح' : 'Conversion complete');
    document.getElementById('toolResultArea').innerHTML = '<div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div style="min-width:0;flex:1"><span class="tag t-ok">DONE</span> <strong style="margin-inline-start:8px">' + fmtBytes(result.fileSize) + '</strong><div style="font-size:12px;color:var(--muted);margin-top:4px;overflow:hidden;text-overflow:ellipsis">' + esc(result.outputPath) + '</div></div><div style="display:flex;gap:6px"><button class="btn btn-cta btn-sm" style="height:31px" id="tPlay">' + SVG.play + '</button><button class="btn btn-sm" id="tFold">' + SVG.folder + '</button></div></div>';
    document.getElementById('tPlay').addEventListener('click', () => api('/api/open-file', { method: 'POST', body: JSON.stringify({ filePath: result.outputPath }) }));
    document.getElementById('tFold').addEventListener('click', () => api('/api/open-folder', { method: 'POST', body: JSON.stringify({ filePath: result.outputPath }) }));
  } catch (err) { toast(err.message, true); }
  finally { btn.disabled = false; btn.textContent = t('runConvert'); }
});

// Lossless Video Merger
function renderMergeList() {
  const wrap = document.getElementById('mergeFilesList');
  if (!wrap) return;
  const isAr = state.lang === 'ar';
  if (!state.mergeFiles.length) {
    wrap.innerHTML = '<div style="margin-top:14px;padding:24px;border-radius:12px;border:1.5px dashed var(--border-strong);text-align:center;color:var(--muted);font-size:12.5px">' + (isAr ? 'أضف فيديوهين أو أكثر لدمجهم بنفس الترتيب بدون فقدان جودة' : 'Add 2 or more videos to merge them in order with zero quality loss') + '</div>';
    return;
  }
  wrap.innerHTML = '<div class="merge-list">' + state.mergeFiles.map((p, i) => {
    const base = p.split(/[\\\\/]/).pop() || p;
    return '<div class="merge-row">' +
      '<div style="min-width:0;flex:1;display:flex;align-items:center;gap:8px"><span class="pl-idx-badge">' + String(i + 1).padStart(2, '0') + '</span><span style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" dir="auto">' + esc(base) + '</span></div>' +
      '<div style="display:flex;gap:4px">' +
        (i > 0 ? '<button class="btn btn-icon" data-m-up="' + i + '" title="Up">↑</button>' : '') +
        (i < state.mergeFiles.length - 1 ? '<button class="btn btn-icon" data-m-dn="' + i + '" title="Down">↓</button>' : '') +
        '<button class="btn btn-danger btn-icon" data-m-rm="' + i + '" title="Remove">' + SVG.x + '</button>' +
      '</div></div>';
  }).join('') + '</div>';
  wrap.querySelectorAll('[data-m-up]').forEach(b => b.addEventListener('click', () => { const i = Number(b.dataset.mUp); [state.mergeFiles[i-1], state.mergeFiles[i]] = [state.mergeFiles[i], state.mergeFiles[i-1]]; renderMergeList(); }));
  wrap.querySelectorAll('[data-m-dn]').forEach(b => b.addEventListener('click', () => { const i = Number(b.dataset.mDn); [state.mergeFiles[i+1], state.mergeFiles[i]] = [state.mergeFiles[i], state.mergeFiles[i+1]]; renderMergeList(); }));
  wrap.querySelectorAll('[data-m-rm]').forEach(b => b.addEventListener('click', () => { state.mergeFiles.splice(Number(b.dataset.mRm), 1); renderMergeList(); }));
}
renderMergeList();
document.getElementById('mergeAddFilesBtn').addEventListener('click', async () => {
  const picked = await pickMultipleFilesDialog();
  if (picked && picked.length) { state.mergeFiles.push(...picked); renderMergeList(); }
});
document.getElementById('mergeClearBtn').addEventListener('click', () => { state.mergeFiles = []; renderMergeList(); document.getElementById('mergeResultArea').innerHTML = ''; });
document.getElementById('mergeRunBtn').addEventListener('click', async () => {
  if (state.mergeFiles.length < 2) { toast(state.lang === 'ar' ? 'أضف فيديوهين على الأقل' : 'Add at least 2 videos', true); return; }
  const btn = document.getElementById('mergeRunBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
  try {
    const { result } = await api('/api/merge-videos', { method: 'POST', body: JSON.stringify({ inputPaths: state.mergeFiles }) });
    toast(state.lang === 'ar' ? 'تم الدمج بنجاح' : 'Videos merged!');
    document.getElementById('mergeResultArea').innerHTML = '<div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div style="min-width:0;flex:1"><span class="tag t-ok">MERGED</span> <strong style="margin-inline-start:8px">' + fmtBytes(result.fileSize) + '</strong><div style="font-size:12px;color:var(--muted);margin-top:4px;overflow:hidden;text-overflow:ellipsis">' + esc(result.outputPath) + '</div></div><div style="display:flex;gap:6px"><button class="btn btn-cta btn-sm" id="mPlay">' + SVG.play + '</button><button class="btn btn-sm" id="mFold">' + SVG.folder + '</button></div></div>';
    document.getElementById('mPlay').addEventListener('click', () => api('/api/open-file', { method: 'POST', body: JSON.stringify({ filePath: result.outputPath }) }));
    document.getElementById('mFold').addEventListener('click', () => api('/api/open-folder', { method: 'POST', body: JSON.stringify({ filePath: result.outputPath }) }));
  } catch (err) { toast(err.message, true); }
  finally { btn.disabled = false; btn.textContent = t('mergeRunBtn'); }
});

// HD Cover Grabber
document.getElementById('thumbPasteBtn').addEventListener('click', async () => { try { const tx = (await navigator.clipboard.readText()).trim(); if (tx) document.getElementById('thumbUrlInput').value = tx; } catch {} });
document.getElementById('thumbUrlInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('thumbFetchBtn').click(); });
document.getElementById('thumbFetchBtn').addEventListener('click', async () => {
  const url = document.getElementById('thumbUrlInput').value.trim();
  if (!url) { toast(state.lang === 'ar' ? 'الصق رابط الفيديو' : 'Paste a video URL', true); return; }
  const btn = document.getElementById('thumbFetchBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
  try {
    const { info } = await api('/api/analyze', { method: 'POST', body: JSON.stringify({ url }) });
    if (!info.thumbnail) { toast('No thumbnail', true); return; }
    const isAr = state.lang === 'ar';
    document.getElementById('thumbResultArea').innerHTML = '<div class="media-card" style="margin-top:0"><div class="media-head"><div class="thumb-frame"><img src="' + esc(info.thumbnail) + '" alt="" /></div><div><span class="tag t-accent">HD COVER</span><div class="m-title" dir="auto">' + esc(info.title) + '</div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-cta btn-sm" style="height:34px" id="saveThumbBtn">' + SVG.download + ' ' + (isAr ? 'حفظ الصورة' : 'Save Image') + '</button><button class="btn btn-sm" id="copyThumbBtn">' + SVG.copy + ' ' + (isAr ? 'نسخ الرابط' : 'Copy URL') + '</button></div></div></div></div>';
    document.getElementById('copyThumbBtn').addEventListener('click', async () => { await navigator.clipboard.writeText(info.thumbnail).catch(() => {}); toast('Copied'); });
    document.getElementById('saveThumbBtn').addEventListener('click', async () => { const { filePath } = await api('/api/download-thumbnail', { method: 'POST', body: JSON.stringify({ thumbnailUrl: info.thumbnail, title: info.title }) }); toast(isAr ? 'تم حفظ الصورة' : 'Saved!'); api('/api/open-folder', { method: 'POST', body: JSON.stringify({ filePath }) }); });
  } catch (err) { toast(err.message, true); }
  finally { btn.disabled = false; btn.textContent = t('fetchThumb'); }
});

// FFprobe Inspector
document.getElementById('browseProbeBtn').addEventListener('click', async (e) => {
  if (e.target && e.target.closest('#runProbeBtn')) return;
  const p = await pickFileDialog();
  if (p) {
    document.getElementById('probeFilePath').value = p;
    const base = p.split(/[\\\\/]/).pop() || p;
    document.getElementById('probeFileTitle').textContent = base;
    document.getElementById('probeFileSub').textContent = p;
    document.getElementById('browseProbeBtn').classList.add('has-file');
  }
});
document.getElementById('runProbeBtn').addEventListener('click', async (e) => {
  e.stopPropagation();
  const filePath = document.getElementById('probeFilePath').value.trim();
  if (!filePath) { toast(state.lang === 'ar' ? 'اختار ملف أولًا' : 'Choose a file', true); return; }
  try {
    const { probe } = await api('/api/probe-file', { method: 'POST', body: JSON.stringify({ filePath }) });
    const v = (probe.streams || []).find(s => s.codecType === 'video'), a = (probe.streams || []).find(s => s.codecType === 'audio');
    const isAr = state.lang === 'ar';
    document.getElementById('probeResultArea').innerHTML = '<div class="panel"><div class="probe-grid">' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'الصيغة' : 'Format') + '</div><div class="probe-v">' + esc(probe.formatName) + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'المدة' : 'Duration') + '</div><div class="probe-v">' + fmtLongDur(probe.duration) + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'الحجم' : 'Size') + '</div><div class="probe-v">' + fmtBytes(probe.size) + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'معدل البيانات' : 'Bitrate') + '</div><div class="probe-v">' + (probe.bitRate ? Math.round(probe.bitRate/1000)+' kbps' : '—') + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'الدقة' : 'Resolution') + '</div><div class="probe-v">' + (v && v.width ? v.width+'×'+v.height : 'Audio') + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'الفيديو' : 'Video') + '</div><div class="probe-v">' + esc(v ? v.codecName.toUpperCase() : '—') + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'الصوت' : 'Audio') + '</div><div class="probe-v">' + esc(a ? a.codecName.toUpperCase() : '—') + '</div></div>' +
      '<div class="probe-cell"><div class="probe-k">' + (isAr ? 'عدد المسارات' : 'Streams') + '</div><div class="probe-v">' + (probe.streams ? probe.streams.length : 0) + '</div></div>' +
    '</div></div>';
  } catch (err) { toast(err.message, true); }
});

// Stats & History
async function loadStats() {
  try {
    const { stats } = await api('/api/stats');
    document.getElementById('statTotal').textContent = String(stats.totalDownloads);
    document.getElementById('statSaved').textContent = fmtBytes(stats.totalBytesSaved);
    document.getElementById('statActive').textContent = String(stats.activeCount);
    document.getElementById('statRate').textContent = stats.totalDownloads > 0 ? stats.successRate + '%' : '—';
  } catch {}
}

async function loadHistory() { try { const { history } = await api('/api/history'); state.history = history || []; renderHistory(); } catch {} }
function renderHistory() {
  const q = document.getElementById('historySearch').value.trim().toLowerCase(), isAr = state.lang === 'ar';
  const list = state.history.filter(h => (state.historyFilter === 'all' || h.status === state.historyFilter) && (!q || (h.title||'').toLowerCase().includes(q) || (h.url||'').toLowerCase().includes(q)));
  const wrap = document.getElementById('historyList');
  if (!list.length) {
    wrap.innerHTML = '<div class="empty"><div>' + (isAr ? 'لا توجد تحميلات في السجل بعد' : 'No downloads in history yet') + '</div><button class="btn btn-cta btn-sm" style="margin-top:6px;height:32px" id="ehGo">' + (isAr ? 'ابدأ أول تحميل' : 'Start Downloading') + '</button></div>';
    document.getElementById('ehGo').addEventListener('click', () => switchView('download'));
    return;
  }
  wrap.innerHTML = list.slice(0, 80).map(h => {
    const tc = h.status === 'completed' ? 't-ok' : h.status === 'failed' ? 't-err' : 't-warn';
    const title = h.title && h.title !== 'Metadata Resolution Pending' ? h.title : h.url;
    return '<div class="recent-item"><div style="min-width:0;flex:1"><div style="display:flex;align-items:center;gap:8px"><span class="tag ' + tc + '">' + esc(h.status) + '</span><span class="recent-name" dir="auto">' + esc(title) + '</span></div><div class="recent-meta">' + new Date(h.timestamp).toLocaleString() + ' · ' + fmtBytes(h.fileSize) + '</div></div>' +
      '<div style="display:flex;gap:5px">' +
        (h.filePath ? '<button class="btn btn-icon" data-h-play="' + esc(h.filePath) + '">' + SVG.play + '</button>' : '') +
        (h.filePath ? '<button class="btn btn-icon" data-h-open="' + esc(h.filePath) + '">' + SVG.folder + '</button>' : '') +
        '<button class="btn btn-icon" data-h-copy="' + esc(h.url) + '">' + SVG.copy + '</button>' +
        '<button class="btn btn-sm" data-h-again="' + esc(h.url) + '">' + SVG.download + '</button>' +
      '</div></div>';
  }).join('');
  wrap.querySelectorAll('[data-h-play]').forEach(b => b.addEventListener('click', () => api('/api/open-file', { method: 'POST', body: JSON.stringify({ filePath: b.dataset.hPlay }) })));
  wrap.querySelectorAll('[data-h-open]').forEach(b => b.addEventListener('click', () => api('/api/open-folder', { method: 'POST', body: JSON.stringify({ filePath: b.dataset.hOpen }) })));
  wrap.querySelectorAll('[data-h-copy]').forEach(b => b.addEventListener('click', async () => { await navigator.clipboard.writeText(b.dataset.hCopy).catch(() => {}); toast('Copied'); }));
  wrap.querySelectorAll('[data-h-again]').forEach(b => b.addEventListener('click', () => { urlInput.value = b.dataset.hAgain; clearUrlBtn.style.display = 'inline-flex'; updatePlatformBadge(); switchView('download'); analyzeCurrentUrl(); }));
}
document.getElementById('historySearch').addEventListener('input', renderHistory);
document.querySelectorAll('[data-hf]').forEach(b => b.addEventListener('click', () => { state.historyFilter = b.dataset.hf; document.querySelectorAll('[data-hf]').forEach(x => x.classList.toggle('active', x.dataset.hf === state.historyFilter)); renderHistory(); }));
document.getElementById('clearHistoryBtn').addEventListener('click', async () => { await api('/api/history', { method: 'DELETE' }); state.history = []; renderHistory(); loadStats(); toast('Cleared'); });

// Settings & Doctor
function syncSettingsSegs() {
  const cVal = String(document.getElementById('cfgConcurrency').value || '2');
  document.querySelectorAll('[data-conc]').forEach(b => b.classList.toggle('active', b.dataset.conc === cVal));
  const rVal = String(document.getElementById('cfgMaxRetries').value || '3');
  document.querySelectorAll('[data-ret]').forEach(b => b.classList.toggle('active', b.dataset.ret === rVal));
}
document.querySelectorAll('[data-conc]').forEach(b => b.addEventListener('click', () => { document.getElementById('cfgConcurrency').value = b.dataset.conc; syncSettingsSegs(); }));
document.querySelectorAll('[data-ret]').forEach(b => b.addEventListener('click', () => { document.getElementById('cfgMaxRetries').value = b.dataset.ret; syncSettingsSegs(); }));

async function loadConfig() {
  try {
    const { config } = await api('/api/config');
    document.getElementById('cfgOutputDir').value = config.outputDir || '';
    document.getElementById('cfgConcurrency').value = config.concurrency ?? 2;
    document.getElementById('cfgMaxRetries').value = config.maxRetries ?? 3;
    document.getElementById('cfgPreferredFormat').value = config.preferredFormat || 'bestvideo+bestaudio/best';
    syncSettingsSegs();
  } catch {}
}
document.getElementById('browseFolderBtn').addEventListener('click', async () => { const p = await pickFolderDialog(); if (p) document.getElementById('cfgOutputDir').value = p; });
document.getElementById('resetDefaultsBtn').addEventListener('click', () => {
  localStorage.removeItem('nazzel-pro-v1');
  toast(state.lang === 'ar' ? 'تمت إعادة الضبط الافتراضي' : 'Defaults restored');
  location.reload();
});
document.getElementById('settingsOpenFolderBtn').addEventListener('click', () => api('/api/open-downloads', { method: 'POST' }));
document.getElementById('saveConfigBtn').addEventListener('click', async () => {
  try {
    await api('/api/config', { method: 'PATCH', body: JSON.stringify({ outputDir: document.getElementById('cfgOutputDir').value.trim(), concurrency: Number(document.getElementById('cfgConcurrency').value), maxRetries: Number(document.getElementById('cfgMaxRetries').value), preferredFormat: document.getElementById('cfgPreferredFormat').value }) });
    toast(state.lang === 'ar' ? 'تم حفظ الإعدادات' : 'Settings saved');
  } catch (err) { toast(err.message, true); }
});

function appendRepairLog(line) {
  const box = document.getElementById('repairLog');
  if (!box) return;
  box.classList.add('show');
  box.textContent += (box.textContent ? '\\n' : '') + '[' + new Date().toLocaleTimeString() + '] ' + line;
  box.scrollTop = box.scrollHeight;
}

async function loadDoctor() {
  try {
    const { report } = await api('/api/doctor');
    const ok = Boolean(report?.isHealthy || report?.dependencies?.allOk);
    document.getElementById('healthDot').className = 'h-dot ' + (ok ? 'ok' : 'warn');
    document.getElementById('healthText').textContent = ok ? t('engineHealthy') : t('needsRepair');
    const banner = document.getElementById('engineBanner');
    if (banner) banner.className = 'engine-banner ' + (ok ? 'ok' : 'warn');
    const deps = report?.dependencies?.deps || [];
    const isAr = state.lang === 'ar';
    const grid = document.getElementById('depsGrid');
    grid.innerHTML = deps.map(d => {
      const canInstall = ['yt-dlp', 'ffmpeg', 'ffprobe', 'deno'].includes(d.name);
      const stCls = d.status === 'ok' ? 't-ok' : d.status === 'outdated' ? 't-warn' : 't-err';
      const btnLbl = d.status === 'ok' ? (isAr ? 'إعادة تثبيت' : 'Reinstall') : (isAr ? 'تثبيت الآن' : 'Install Now');
      return '<div class="dep-list-row">' +
        '<div class="dep-info">' +
          '<div class="dep-name-line"><strong style="font-size:13.5px">' + esc(d.name) + '</strong><span class="tag ' + stCls + '">' + esc(d.status) + '</span><span style="font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + esc(d.version || (isAr ? 'غير مثبت' : 'Missing')) + '</span></div>' +
          '<div class="dep-path" dir="ltr">' + esc(d.path || (isAr ? 'غير موجود على الجهاز' : 'Not installed')) + '</div>' +
        '</div>' +
        (canInstall ? '<button class="btn ' + (d.status === 'ok' ? 'btn-sm' : 'btn-cta btn-sm') + '" style="height:30px" data-install-dep="' + esc(d.name) + '">' + btnLbl + '</button>' : '<span class="tag t-neutral">' + (isAr ? 'مدمج' : 'Built-in') + '</span>') +
      '</div>';
    }).join('');

    grid.querySelectorAll('[data-install-dep]').forEach(btn => btn.addEventListener('click', async () => {
      const depName = btn.dataset.installDep;
      btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
      appendRepairLog((isAr ? 'جاري تثبيت/تحديث ' : 'Installing/verifying ') + depName + '...');
      try {
        const res = await api('/api/install-dep', { method: 'POST', body: JSON.stringify({ name: depName }) });
        appendRepairLog(depName + ': ' + (res.ok ? 'OK' : 'Failed'));
        await loadDoctor();
        toast((isAr ? 'تم تحديث ' : 'Installed ') + depName);
      } catch (err) {
        appendRepairLog(depName + ' ERROR: ' + err.message);
        toast(err.message, true);
      } finally { btn.disabled = false; }
    }));
  } catch {}
}
document.getElementById('refreshDoctorBtn').addEventListener('click', loadDoctor);
document.getElementById('updateYtdlpBtn').addEventListener('click', async () => {
  const b = document.getElementById('updateYtdlpBtn');
  b.disabled = true; b.innerHTML = '<span class="spin"></span>';
  const isAr = state.lang === 'ar';
  appendRepairLog(isAr ? 'جاري تحديث yt-dlp إلى أحدث إصدار...' : 'Updating yt-dlp to latest release...');
  try {
    await api('/api/install-dep', { method: 'POST', body: JSON.stringify({ name: 'yt-dlp' }) });
    appendRepairLog('✓ yt-dlp updated');
    await loadDoctor();
    toast(isAr ? 'تم تحديث yt-dlp بنجاح' : 'yt-dlp updated!');
  } catch (err) {
    appendRepairLog('yt-dlp ERROR: ' + err.message);
    toast(err.message, true);
  } finally {
    b.disabled = false;
    b.textContent = t('updateYtdlpBtn');
  }
});
document.getElementById('clearCacheBtn').addEventListener('click', async () => {
  try {
    const { cleared } = await api('/api/clear-cache', { method: 'POST' });
    toast((state.lang === 'ar' ? 'تم مسح الكاش (' : 'Cache cleared (') + cleared + ')');
  } catch (err) { toast(err.message, true); }
});
document.getElementById('repairBtn').addEventListener('click', async () => {
  const b = document.getElementById('repairBtn'); b.disabled = true; b.innerHTML = '<span class="spin"></span>';
  appendRepairLog(state.lang === 'ar' ? 'بدء الفحص والإصلاح التلقائي الشامل...' : 'Starting automatic engine repair...');
  try {
    const { actions } = await api('/api/repair', { method: 'POST' });
    (actions || []).forEach(a => appendRepairLog('✓ ' + a));
    await loadDoctor();
    toast(state.lang === 'ar' ? 'تم إصلاح المحرك بالكامل' : 'Engine repaired');
  } catch (err) { appendRepairLog('ERROR: ' + err.message); toast(err.message, true); }
  finally { b.disabled = false; b.textContent = t('autoFixBtn'); }
});
document.getElementById('checkUpdateBtn').addEventListener('click', async () => {
  try { const { update } = await api('/api/check-update'); toast(update.hasUpdate ? 'v' + update.latestVersion + ' available' : 'Up to date (v' + update.currentVersion + ')'); }
  catch (err) { toast(err.message, true); }
});
document.getElementById('createShortcutBtn').addEventListener('click', async () => {
  try { await api('/api/create-shortcut', { method: 'POST' }); toast(state.lang === 'ar' ? 'تم إنشاء أيقونة على سطح المكتب' : 'Desktop shortcut created'); }
  catch (err) { toast(err.message, true); }
});
document.getElementById('enableNotifBtn').addEventListener('click', async () => {
  if (!('Notification' in window)) return;
  const p = await Notification.requestPermission();
  toast(p === 'granted' ? (state.lang === 'ar' ? 'تم تفعيل الإشعارات' : 'Notifications enabled') : p);
});

// Command Palette
const cmdBg = document.getElementById('cmdBackdrop'), cmdIn = document.getElementById('cmdInput'), cmdList = document.getElementById('cmdList');
function getCommands() {
  const ar = state.lang === 'ar';
  return [
    { l: ar ? 'لصق من الحافظة وتحليل' : 'Paste & Analyze', h: 'Action', f: () => { switchView('download'); pasteToInput(true); } },
    { l: ar ? 'فتح مجلد التحميلات' : 'Open Downloads Folder', h: 'Folder', f: () => api('/api/open-downloads', { method: 'POST' }) },
    { l: ar ? 'فتح قواعد التحميل' : 'Open Download Rules', h: 'Settings', f: () => { switchView('settings'); switchSettingsTab('rules'); } },
    { l: ar ? 'فحص وإصلاح المحرك' : 'Engine & Auto-Repair', h: 'Settings', f: () => { switchView('settings'); switchSettingsTab('engine'); } },
    { l: ar ? 'حاسبة مدة البلاي ليست' : 'Playlist Length Calculator', h: 'Tool', f: () => { switchView('tools'); document.querySelector('[data-tool-tab="calc"]').click(); } },
    { l: ar ? 'محول FFmpeg بدون إنترنت' : 'Offline FFmpeg Converter', h: 'Tool', f: () => { switchView('tools'); document.querySelector('[data-tool-tab="ffmpeg"]').click(); } },
    { l: ar ? 'المظهر: Obsidian داكن' : 'Theme: Obsidian', h: 'Theme', f: () => applyTheme('obsidian') },
    { l: ar ? 'المظهر: Midnight أزرق' : 'Theme: Midnight', h: 'Theme', f: () => applyTheme('midnight') },
    { l: ar ? 'المظهر: Snow Light فاتح' : 'Theme: Snow Light', h: 'Theme', f: () => applyTheme('snow') },
    { l: ar ? 'تبديل اللغة (عربي / English)' : 'Toggle Language (AR / EN)', h: 'Lang', f: () => applyLang(state.lang === 'en' ? 'ar' : 'en') }
  ];
}
function renderCmds() {
  const q = cmdIn.value.trim().toLowerCase(), list = getCommands().filter(c => !q || c.l.toLowerCase().includes(q));
  cmdList.innerHTML = list.map((c, i) => '<button class="cmd-row" data-ci="' + i + '"><span>' + esc(c.l) + '</span><span class="kbd">' + esc(c.h) + '</span></button>').join('');
  cmdList.querySelectorAll('.cmd-row').forEach((el, i) => el.addEventListener('click', () => { closeCmd(); list[i].f(); }));
}
function openCmd() { cmdBg.classList.add('open'); cmdIn.value = ''; renderCmds(); requestAnimationFrame(() => cmdIn.focus()); }
function closeCmd() { cmdBg.classList.remove('open'); }
document.getElementById('openCmdBtn').addEventListener('click', openCmd);
cmdBg.addEventListener('click', (e) => { if (e.target === cmdBg) closeCmd(); });
cmdIn.addEventListener('input', renderCmds);
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
  if (e.key === 'Escape') { closeCmd(); }
});

// Global Ctrl+V Anywhere: paste a URL anywhere in the app to auto-analyze
window.addEventListener('paste', (e) => {
  if (!state.pro.autoPasteAnalyze) return;
  const tag = (document.activeElement?.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const text = (e.clipboardData?.getData('text/plain') || '').trim();
  if (/^https?:\\/\\//i.test(text)) {
    e.preventDefault();
    urlInput.value = text;
    clearUrlBtn.style.display = 'inline-flex';
    const kbd = document.getElementById('urlKbdHint');
    if (kbd) kbd.style.display = 'none';
    updatePlatformBadge();
    switchView('download');
    analyzeCurrentUrl();
  }
});

// Drag & Drop
const dropVeil = document.getElementById('dropVeil');
window.addEventListener('dragover', (e) => { e.preventDefault(); dropVeil.classList.add('show'); });
window.addEventListener('dragleave', (e) => { if (e.relatedTarget === null) dropVeil.classList.remove('show'); });
window.addEventListener('drop', (e) => {
  e.preventDefault(); dropVeil.classList.remove('show');
  const tx = (e.dataTransfer?.getData('text/uri-list') || e.dataTransfer?.getData('text/plain') || '').trim();
  if (/^https?:\\/\\//i.test(tx)) { urlInput.value = tx; clearUrlBtn.style.display = 'inline-flex'; updatePlatformBadge(); switchView('download'); analyzeCurrentUrl(); }
});

// Live SSE
const es = new EventSource('/api/events?token=' + encodeURIComponent(TOKEN));
es.addEventListener('init', (e) => { state.jobs = JSON.parse(e.data).jobs || []; renderJobs(); });
es.addEventListener('jobs_update', (e) => { state.jobs = JSON.parse(e.data).jobs || []; renderJobs(); loadStats(); });
es.addEventListener('after_queue_triggered', (e) => {
  const d = JSON.parse(e.data);
  document.getElementById('afterQueueSelect').value = 'none';
  toast(state.lang === 'ar' ? 'انتهت قائمة الانتظار: ' + d.action : 'Queue finished: ' + d.action);
  notifyDesktop('Nazzel', 'Queue finished (' + d.action + ')');
});
es.addEventListener('schedule_update', (e) => {
  const d = JSON.parse(e.data);
  state.scheduledStartAt = d.startAt || null;
  renderScheduleBanner();
});
es.addEventListener('schedule_triggered', (e) => {
  const d = JSON.parse(e.data);
  toast(state.lang === 'ar' ? 'بدأ التحميل المجدول (' + (d.resumed || 0) + ')' : 'Scheduled queue started (' + (d.resumed || 0) + ')');
  notifyDesktop('Nazzel', 'Scheduled downloads started');
});
es.addEventListener('extension_url', (e) => {
  const d = JSON.parse(e.data);
  if (!d || !d.url) return;
  urlInput.value = d.url;
  clearUrlBtn.style.display = 'inline-flex';
  const kbd = document.getElementById('urlKbdHint');
  if (kbd) kbd.style.display = 'none';
  updatePlatformBadge();
  switchView('download');
  if (d.mode === 'best') {
    triggerDownload({ url: d.url, formatId: 'bestvideo+bestaudio/best', audioOnly: false });
  } else if (d.mode === 'audio') {
    triggerDownload({ url: d.url, formatId: 'bestaudio/best', audioOnly: true });
  } else {
    analyzeCurrentUrl();
  }
});
es.addEventListener('app_event', (e) => {
  const data = JSON.parse(e.data);
  state.jobs = data.jobs || []; renderJobs();
  if (data.event?.type === 'DOWNLOAD_COMPLETED') { toast(state.lang === 'ar' ? 'اكتمل التحميل' : 'Download complete'); notifyDesktop('Nazzel', data.event.result?.filePath || 'Done'); loadStats(); }
  else if (data.event?.type === 'DOWNLOAD_FAILED') { toast(data.event.error?.message || 'Failed', true); loadStats(); }
});

applyLang(state.lang);
loadDoctor();
loadWatchlist();
renderJobs();
requestAnimationFrame(() => syncAllSliders(true));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => syncAllSliders(true));
}

// Quiet In-App Update Notification (once per session, non-intrusive)
document.getElementById('dismissUpdateBtn')?.addEventListener('click', () => {
  document.getElementById('updateBanner')?.classList.remove('show');
});
setTimeout(async () => {
  try {
    const { update } = await api('/api/check-update');
    if (update && update.hasUpdate && update.latestVersion) {
      const txt = document.getElementById('updateBannerText');
      if (txt) {
        txt.textContent = state.lang === 'ar'
          ? 'تحديث جديد متاح: Nazzel v' + update.latestVersion + ' (الحالي v' + update.currentVersion + ')'
          : 'Update available: Nazzel v' + update.latestVersion + ' (current v' + update.currentVersion + ')';
      }
      document.getElementById('updateBanner')?.classList.add('show');
    }
  } catch {}
}, 4500);

// Optional Smart Clipboard Watcher (100% opt-in via Settings -> General)
let lastSeenClipUrl = '';
let pendingClipUrl = '';
const MEDIA_CLIP_RE = /^https?:\\/\\/(www\\.|m\\.)?(youtube\\.com|youtu\\.be|tiktok\\.com|vm\\.tiktok\\.com|x\\.com|twitter\\.com|instagram\\.com|facebook\\.com|fb\\.watch|vimeo\\.com|soundcloud\\.com)\\//i;

document.getElementById('clipBarDismissBtn')?.addEventListener('click', () => {
  document.getElementById('clipBar')?.classList.remove('show');
  pendingClipUrl = '';
});
document.getElementById('clipBarAnalyzeBtn')?.addEventListener('click', () => {
  const u = pendingClipUrl;
  document.getElementById('clipBar')?.classList.remove('show');
  if (!u) return;
  urlInput.value = u;
  clearUrlBtn.style.display = 'inline-flex';
  const kbd = document.getElementById('urlKbdHint');
  if (kbd) kbd.style.display = 'none';
  updatePlatformBadge();
  switchView('download');
  analyzeCurrentUrl();
});

setInterval(async () => {
  if (!state.pro.clipboardWatcher) return;
  try {
    const { text } = await api('/api/clipboard');
    if (!text || text === lastSeenClipUrl || !MEDIA_CLIP_RE.test(text)) return;
    lastSeenClipUrl = text;
    if (urlInput.value.trim() === text) return;
    pendingClipUrl = text;
    const urlEl = document.getElementById('clipBarUrl');
    if (urlEl) urlEl.textContent = text;
    document.getElementById('clipBar')?.classList.add('show');
  } catch {}
}, 2600);
`;
}
