export type Language = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';

export const TELEGRAM_CHANNEL_URL = 'https://t.me/langab1';

export interface ScreenshotItem {
  id: string;
  src: string;
  fit: 'cover' | 'contain';
  title: { ar: string; en: string };
  caption: { ar: string; en: string };
  alt: { ar: string; en: string };
}

export const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'learning-path',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-10-48-21_fdec9c7bed9646191da8d3462a941d61_781590a8.jpg',
    fit: 'cover',
    title: {
      ar: 'لوحة اليوم ومسار التعلّم',
      en: 'Daily Dashboard & Path',
    },
    caption: {
      ar: 'خطة واضحة من القصص والقاموس والجمل إلى القواعد.',
      en: 'A clear daily flow across stories, dictionary, sentences, and grammar.',
    },
    alt: {
      ar: 'لقطة شاشة من تطبيق نيرفا توضح لوحة التحكم ومسار التعلّم اليومي',
      en: 'nearfa app screenshot showing the daily dashboard and structured learning path',
    },
  },
  {
    id: 'conversations',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-10-41-49_fdec9c7bed9646191da8d3462a941d61_be037869.jpg',
    fit: 'cover',
    title: {
      ar: 'المحادثات والتعابير والملاحظات',
      en: 'Conversations, Idioms & Notes',
    },
    caption: {
      ar: 'مواقف حوار واقعية، 440+ تعبير شائع، ودفتر كلماتك الخاص.',
      en: 'Real-life dialogue practice, 440+ daily idioms, and your personal notebook.',
    },
    alt: {
      ar: 'لقطة شاشة من تطبيق نيرفا لقسم المحادثات والتعابير الاصطلاحية وملاحظاتي',
      en: 'nearfa app screenshot showing conversations, idioms, and personal notes',
    },
  },
  {
    id: 'stories',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-09-58-27_fdec9c7bed9646191da8d3462a941d61_8bc6a46b.jpg',
    fit: 'contain',
    title: {
      ar: 'القصص التفاعلية والصوتية',
      en: 'Interactive & Audio Stories',
    },
    caption: {
      ar: 'مكتبة قصص متدرجة المستويات مع مشغّل استماع مدمج.',
      en: 'Graded storybooks with an integrated calm audio player.',
    },
    alt: {
      ar: 'لقطة شاشة لقسم القصص ومشغل الاستماع في تطبيق نيرفا',
      en: 'nearfa app screenshot showing the graded stories library and audio player',
    },
  },
  {
    id: 'podcasts',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-10-04-35_fdec9c7bed9646191da8d3462a941d61_f6750b63.jpg',
    fit: 'contain',
    title: {
      ar: 'البودكاست اليومي',
      en: 'Daily Podcasts',
    },
    caption: {
      ar: 'حلقات قصيرة مناسبة لمستواك لتقوية الاستماع والنطق الطبيعي.',
      en: 'Level-matched episodes that sharpen listening and natural pronunciation.',
    },
    alt: {
      ar: 'لقطة شاشة لقسم البودكاست ومشغل الصوت في تطبيق نيرفا',
      en: 'nearfa app screenshot showing daily podcast episodes and player',
    },
  },
  {
    id: 'extra-tracks',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-10-26-63_fdec9c7bed9646191da8d3462a941d61_11aabb5a.jpg',
    fit: 'cover',
    title: {
      ar: 'تخصصات ومزايا إضافية',
      en: 'Specializations & Near Pass',
    },
    caption: {
      ar: 'تخصصات مهنية، مفردات الأماكن، وتحديات نير باس المجانية.',
      en: 'Career vocabularies, place guides, kids mode, and free Near Pass rewards.',
    },
    alt: {
      ar: 'لقطة شاشة للمزايا الإضافية والتخصصات المهنية ونير باس في تطبيق نيرفا',
      en: 'nearfa app screenshot showing extra features, career tracks, and Near Pass',
    },
  },
  {
    id: 'cartoons',
    src: '/assets/aistudio/Screenshot_2026-12-24-00-10-12-03_fdec9c7bed9646191da8d3462a941d61_e046013b.jpg',
    fit: 'contain',
    title: {
      ar: 'المقاطع المرئية وتدريب الكتابة',
      en: 'Visual Clips & Writing Practice',
    },
    caption: {
      ar: 'محتوى مرئي ممتع مع تدريب الكتابة ومسار خاص للأطفال.',
      en: 'Engaging visual scenes paired with writing drills and a kids track.',
    },
    alt: {
      ar: 'لقطة شاشة لقسم المقاطع الكرتونية وتدريب الكتابة في تطبيق نيرفا',
      en: 'nearfa app screenshot showing cartoon clips, writing practice, and kids learning',
    },
  },
];

export const TRANSLATIONS = {
  ar: {
    brand: 'nearfa | نيرفا',
    nav: {
      features: 'المميزات',
      screenshots: 'لقطات التطبيق',
      install: 'طريقة التثبيت',
      about: 'عن التطبيق',
      cta: 'حمّل التطبيق',
      telegram: 'تيليجرام',
      telegramAria: 'قناة نيرفا على تيليجرام',
      switchLang: 'EN',
      switchLangAria: 'التبديل إلى اللغة الإنجليزية',
      toDarkAria: 'تفعيل الوضع الليلي',
      toLightAria: 'تفعيل الوضع النهاري',
    },
    hero: {
      badgeLeft: 'الإصدار',
      badgeRight: 'أندرويد وآيفون',
      title: 'nearfa | نيرفا',
      subtitle: 'تعلّم اللغات بذكاء وهدوء، خطوة بخطوة.',
      description:
        'مساحة تعليمية هادئة تجمع بين المسارات التعليمية المتدرجة، القصص التفاعلية، وحلقات البودكاست اليومية لتبني عادتك اللغوية بثبات دون تشتيت.',
      androidBtn: 'تحميل للأندرويد (APK)',
      iosBtn: 'تثبيت للآيفون (iOS)',
      meta1: 'مجاني للاستخدام',
      meta2: 'تحديثات مباشرة',
      meta3: 'بدون إعلانات مزعجة',
      heroAlt: 'مساحة تعلّم هادئة مع هاتف نيرفا ودفتر ملاحظات وسماعات وكوب دافئ',
    },
    features: {
      kicker: 'أبرز المميزات',
      heading: 'أربع ركائز تجعل التعلّم جزءاً طبيعياً من يومك',
      subheading:
        'صُمّمت كل تجربة داخل نيرفا لتمنحك وضوحاً في المسار ومتعة في القراءة والاستماع دون تعقيد.',
      items: [
        {
          num: '01',
          title: 'المسارات التعليمية',
          desc: 'دروس متسلسلة تأخذك من الحروف والمفردات الأساسية إلى الجمل والمحادثة بثقة، مع مراجعة ذكية تتكيّف مع وتيرتك.',
        },
        {
          num: '02',
          title: 'القصص التفاعلية',
          desc: 'اقرأ قصصاً قصيرة في سياق واقعي واضغط على أي كلمة لفهم معناها ونطقها فوراً دون الخروج من النص.',
        },
        {
          num: '03',
          title: 'البودكاست',
          desc: 'حلقات صوتية قصيرة وواضحة تدرّب أذنك على النطق الطبيعي أثناء تنقلك أو استراحتك اليومية.',
        },
        {
          num: '04',
          title: 'التنافس والتقدم',
          desc: 'تابع أيام التزامك وتقدّمك الأسبوعي بوضوح، وشارك في تحديات ودّية خفيفة تُبقي دافعيتك مستمرة بهدوء.',
        },
      ],
      storiesAlt: 'كتب قراءة هادئة بغطاء قماشي دافئ ترمز للقصص التفاعلية',
      podcastAlt: 'سماعات رأس بلون بيج هادئ على سطح خشبي دافئ',
      pathMapTitle: 'خريطة المستوى',
      pathMilestones: ['الأساسيات', 'المحادثة', 'القراءة', 'الطلاقة'],
      weeklyTitle: 'وتيرة التعلم الأسبوعية',
      weeklyStreak: '6 أيام متتالية',
      weekdays: ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'],
    },
    screenshots: {
      kicker: 'جولة داخل التطبيق',
      heading: 'تصميم هادئ من الداخل يضع تركيزك أولاً',
      subheading:
        'شاشات حقيقية من تطبيق نيرفا تجمع بين دفء الألوان وسهولة التنقل بين الدروس، القصص، والبودكاست.',
      hint: 'اسحب أفقياً للاستكشاف أو اضغط لتكبير الشاشة',
      closePreview: 'إغلاق المعاينة',
    },
    install: {
      kicker: 'دليل البدء السريع',
      heading: 'طريقة التثبيت على هاتفك',
      androidLabel: 'Android',
      androidTitle: 'التثبيت المباشر عبر APK',
      androidSteps: [
        'اضغط على زر «تحميل للأندرويد (APK)» لتنزيل أحدث إصدار مباشرة.',
        'افتح الملف بعد اكتمال التحميل، واسمح بالتثبيت من هذا المصدر عند الطلب.',
        'افتح تطبيق نيرفا وابدأ مسارك اللغوي الأول بهدوء.',
      ],
      androidBtn: 'تنزيل الإصدار',
      iosLabel: 'iPhone & iPad',
      iosTitle: 'التثبيت كتطبيق ويب (iOS PWA)',
      iosSteps: [
        'افتح رابط التطبيق على جهاز الآيفون باستخدام متصفح Safari.',
        'اضغط على أيقونة المشاركة (Share) أسفل الشاشة.',
        'اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
      ],
      iosBtn: 'فتح خطوات تثبيت الآيفون',
      latestRelease: 'آخر إصدار:',
    },
    cta: {
      emblemAlt: 'شعار تطبيق nearfa نيرفا',
      heading: 'ابدأ رحلتك مع nearfa | نيرفا اليوم',
      subheading: 'دقائق هادئة يومياً كافية لتكوين حصيلة لغوية حقيقية تدوم معك.',
      androidBtn: 'تحميل للأندرويد (APK)',
      iosBtn: 'تثبيت للآيفون (iOS)',
    },
    footer: {
      tagline: 'تطبيق تعلّم اللغات بذكاء وهدوء',
      features: 'المميزات',
      screenshots: 'لقطات التطبيق',
      install: 'طريقة التثبيت',
      telegram: 'قناة تيليجرام',
      devPanel: 'لوحة المطوّر',
    },
    notices: {
      updatedPrefix: 'تم حفظ ونشر التحديث',
      updatedSuffix: 'للجميع بنجاح.',
      reset: 'تمت استعادة الإعدادات الافتراضية.',
      placeholderApk: 'رابط ملف APK قيد التجهيز حالياً. يرجى المحاولة لاحقاً أو متابعة قناة تيليجرام.',
      downloadStarted: 'بدأ تحميل نيرفا للأندرويد',
      closeToast: 'إغلاق التنبيه',
    },
    iosModal: {
      kickerPrefix: 'تطبيق الويب للآيفون · الإصدار',
      title: 'تثبيت نيرفا على iOS',
      closeAria: 'إغلاق النافذة',
      intro:
        'يمكنك تثبيت nearfa | نيرفا مباشرة على الشاشة الرئيسية لجهاز الآيفون بدون متجر تطبيقات، خلال ثوانٍ معدودة وبحجم خفيف جداً.',
      steps: [
        {
          number: '01',
          title: 'افتح الرابط في متصفح Safari',
          description: 'تأكد من فتح رابط التطبيق مباشرة عبر سفاري على جهاز الآيفون أو الآيباد.',
        },
        {
          number: '02',
          title: 'اضغط على أيقونة المشاركة (Share)',
          description: 'ستجد مربع المشاركة بسهم متجه للأعلى في الشريط السفلي لمتصفح Safari.',
        },
        {
          number: '03',
          title: 'اختر «إضافة إلى الشاشة الرئيسية»',
          description:
            'اضغط «Add to Home Screen» ثم «إضافة» ليظهر تطبيق نيرفا كأيقونة مباشرة على جهازك.',
        },
      ],
      directLinkLabel: 'رابط التثبيت المباشر',
      openLink: 'فتح رابط الآيفون',
      unconfigured: 'الرابط غير مهيأ بعد',
      copyLink: 'نسخ الرابط لـ Safari',
      copied: 'تم نسخ الرابط',
    },
    adminModal: {
      kicker: 'إدارة روابط الإصدار · وصول محصور للمطوّر',
      title: 'لوحة المطوّر',
      signOut: 'تسجيل الخروج',
      closeAria: 'إغلاق لوحة المطوّر',
      authIntro:
        'هذه اللوحة مخصصة لمالك التطبيق فقط. سجّل الدخول بحساب Google المصرّح له لتحديث رابط الأندرويد (APK)، رابط الآيفون (iOS)، ورقم الإصدار مباشرة لجميع الزوار.',
      googleSignInBtn: 'تسجيل الدخول بحساب Google',
      signingInBtn: 'جاري تسجيل الدخول...',
      authErrorFallback: 'تعذر إتمام تسجيل الدخول. تأكد من السماح بالنوافذ المنبثقة.',
      unauthorizedTitle: 'حساب غير مصرّح له',
      unauthorizedDesc: 'البريد الإلكتروني الحالي غير مخوّل للتحكم في إعدادات الموقع:',
      switchAccountBtn: 'التبديل إلى حساب آخر',
      signedInAs: 'مسجّل الدخول بصفتك مطوّراً:',
      cloudBanner: 'التعديلات تُحفظ مباشرة في قاعدة البيانات وتنعكس فوراً لجميع زوار الموقع.',
      versionLabel: 'رقم الإصدار',
      releaseDateLabel: 'تاريخ الإصدار',
      apkUrlLabel: 'رابط تحميل الأندرويد (APK)',
      iosUrlLabel: 'رابط تطبيق الويب للآيفون (iOS PWA)',
      canonicalLabel: 'الرابط الرسمي (Canonical URL)',
      noteLabel: 'ملاحظة التحديث المختصرة',
      notePlaceholder: 'مثال: إضافة قصص جديدة وتحسين أداء الصوت.',
      urlError: 'يرجى إدخال رابط يبدأ بـ https:// أو http://',
      canonicalError: 'أدخل رابط موقع صالح',
      versionError: 'أدخل رقم إصدار صحيح بالأحرف الإنجليزية والأرقام فقط (مثل v1.2)',
      saveError: 'تعذر حفظ التعديلات. تحقق من الصلاحيات وحاول مجدداً.',
      applyBtn: 'حفظ ونشر التحديث فوراً',
      savingBtn: 'جاري الحفظ...',
      appliedBtn: 'تم النشر بنجاح',
      resetBtn: 'تعبئة القيم الافتراضية',
      jsonTitle: 'نسخة JSON احتياطية للمستودع',
      jsonHintPrefix: 'اختياري: يمكنك أيضاً تحديث',
      jsonHintSuffix: 'بنفس القيم.',
      copyJson: 'نسخ JSON',
      copiedJson: 'تم النسخ',
      downloadJson: 'تنزيل',
    },
  },
  en: {
    brand: 'nearfa | نيرفا',
    nav: {
      features: 'Highlights',
      screenshots: 'Screens',
      install: 'Install Guide',
      about: 'About',
      cta: 'Get App',
      telegram: 'Telegram',
      telegramAria: 'nearfa Telegram channel',
      switchLang: 'عربي',
      switchLangAria: 'Switch language to Arabic',
      toDarkAria: 'Enable dark mode',
      toLightAria: 'Enable light mode',
    },
    hero: {
      badgeLeft: 'Version',
      badgeRight: 'Android & iOS',
      title: 'nearfa | نيرفا',
      subtitle: 'Learn languages smartly and calmly, step by step.',
      description:
        'A focused learning companion bringing together structured language paths, interactive graded stories, and daily podcasts so you build lasting fluency without clutter.',
      androidBtn: 'Download for Android (APK)',
      iosBtn: 'Install for iPhone (iOS)',
      meta1: 'Free to use',
      meta2: 'Direct updates',
      meta3: 'No distracting ads',
      heroAlt: 'Calm study desk with smartphone running nearfa, notebook, earbuds, and warm cup',
    },
    features: {
      kicker: 'App Highlights',
      heading: 'Four pillars that make language learning part of your day',
      subheading:
        'Every section inside nearfa is crafted to give you clear direction and effortless reading and listening practice.',
      items: [
        {
          num: '01',
          title: 'Structured Paths',
          desc: 'Step-by-step lessons guiding you from essentials and core vocabulary to natural sentences and conversation with adaptive review.',
        },
        {
          num: '02',
          title: 'Interactive Stories',
          desc: 'Read short stories in everyday context and tap any word for instant meaning and pronunciation without leaving the page.',
        },
        {
          num: '03',
          title: 'Daily Podcasts',
          desc: 'Clear, bite-sized audio episodes that train your ear on natural rhythm and pronunciation during your daily routine.',
        },
        {
          num: '04',
          title: 'Progress & Friendly Competition',
          desc: 'Track your daily streak and weekly consistency at a glance, with gentle challenges that keep momentum steady.',
        },
      ],
      storiesAlt: 'Calm linen-bound hardcover books representing interactive reading',
      podcastAlt: 'Matte warm-beige wireless headphones on pale oak wood',
      pathMapTitle: 'Level Roadmap',
      pathMilestones: ['Basics', 'Speaking', 'Reading', 'Fluency'],
      weeklyTitle: 'Weekly Study Rhythm',
      weeklyStreak: '6-day streak',
      weekdays: ['S', 'S', 'M', 'T', 'W', 'T', 'F'],
    },
    screenshots: {
      kicker: 'Inside the App',
      heading: 'A warm, distraction-free interface built for focus',
      subheading:
        'Real screens from nearfa blending soothing cream surfaces with clear navigation across lessons, stories, and podcasts.',
      hint: 'Swipe horizontally or tap any screen to inspect',
      closePreview: 'Close preview',
    },
    install: {
      kicker: 'Quick Start Guide',
      heading: 'How to install on your phone',
      androidLabel: 'Android',
      androidTitle: 'Direct APK Installation',
      androidSteps: [
        'Tap "Download for Android (APK)" to get the latest release directly.',
        'Open the downloaded APK file and allow installation from this source if prompted.',
        'Launch nearfa and begin your first guided learning path.',
      ],
      androidBtn: 'Download Release',
      iosLabel: 'iPhone & iPad',
      iosTitle: 'Install as Web App (iOS PWA)',
      iosSteps: [
        'Open the nearfa web app link on your iPhone using Safari.',
        'Tap the Share icon at the bottom of the Safari toolbar.',
        'Choose "Add to Home Screen" and tap Add to place nearfa on your device.',
      ],
      iosBtn: 'View iPhone Install Guide',
      latestRelease: 'Latest release:',
    },
    cta: {
      emblemAlt: 'nearfa app emblem',
      heading: 'Start your journey with nearfa today',
      subheading: 'A few calm minutes each day are enough to build lasting language fluency.',
      androidBtn: 'Download for Android (APK)',
      iosBtn: 'Install for iPhone (iOS)',
    },
    footer: {
      tagline: 'Learn languages smartly and calmly',
      features: 'Highlights',
      screenshots: 'Screens',
      install: 'Install Guide',
      telegram: 'Telegram Channel',
      devPanel: 'Developer Panel',
    },
    notices: {
      updatedPrefix: 'Release',
      updatedSuffix: 'published live for all visitors.',
      reset: 'Loaded default configuration values.',
      placeholderApk: 'The APK download link is currently being prepared. Please check back soon or follow our Telegram channel.',
      downloadStarted: 'Starting nearfa Android download',
      closeToast: 'Dismiss notification',
    },
    iosModal: {
      kickerPrefix: 'iPhone Web App · Version',
      title: 'Install nearfa on iOS',
      closeAria: 'Close modal',
      intro:
        'You can install nearfa directly onto your iPhone Home Screen in seconds—no App Store download required.',
      steps: [
        {
          number: '01',
          title: 'Open the link in Safari',
          description: 'Make sure to open the app URL in Safari on your iPhone or iPad.',
        },
        {
          number: '02',
          title: 'Tap the Share icon',
          description: 'Find the square Share button with an upward arrow in Safari’s bottom bar.',
        },
        {
          number: '03',
          title: 'Select "Add to Home Screen"',
          description: 'Tap Add to Home Screen, then confirm Add so nearfa appears as an app icon.',
        },
      ],
      directLinkLabel: 'Direct install link',
      openLink: 'Open iPhone Link',
      unconfigured: 'Link not configured yet',
      copyLink: 'Copy Link for Safari',
      copied: 'Link Copied',
    },
    adminModal: {
      kicker: 'Release Manager · Authorized Developer Only',
      title: 'Developer Panel',
      signOut: 'Sign Out',
      closeAria: 'Close Developer Panel',
      authIntro:
        'This panel is restricted to authorized app owners. Sign in with an authorized Google account to publish live Android APK, iOS PWA, and version updates for all visitors.',
      googleSignInBtn: 'Sign in with Google',
      signingInBtn: 'Signing in...',
      authErrorFallback: 'Could not complete Google Sign-In. Please ensure popups are allowed.',
      unauthorizedTitle: 'Unauthorized Account',
      unauthorizedDesc: 'This signed-in email is not permitted to manage site settings:',
      switchAccountBtn: 'Switch Google Account',
      signedInAs: 'Signed in as authorized developer:',
      cloudBanner: 'Updates are saved live to the database and apply immediately for all visitors.',
      versionLabel: 'Version',
      releaseDateLabel: 'Release Date',
      apkUrlLabel: 'Android APK Download URL',
      iosUrlLabel: 'iOS PWA URL',
      canonicalLabel: 'Canonical URL',
      noteLabel: 'Short Release Note',
      notePlaceholder: 'e.g. Added new graded stories and smoother audio playback.',
      urlError: 'Please enter a valid URL starting with https:// or http://',
      canonicalError: 'Please enter a valid website URL',
      versionError: 'Use letters, numbers, dots, underscores, or hyphens only (e.g. v1.2)',
      saveError: 'Unable to save changes. Please verify permissions and try again.',
      applyBtn: 'Save & Publish Live',
      savingBtn: 'Publishing...',
      appliedBtn: 'Published Live',
      resetBtn: 'Fill Default Values',
      jsonTitle: 'Backup JSON for Repository',
      jsonHintPrefix: 'Optional: mirror these values into',
      jsonHintSuffix: 'in your repo.',
      copyJson: 'Copy JSON',
      copiedJson: 'Copied',
      downloadJson: 'Download',
    },
  },
} as const;
