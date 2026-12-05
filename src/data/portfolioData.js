// Centralized, bilingual content. Add new copy here — components never hard-code text.

// ── Easy-to-edit links ─────────────────────────────────────────────
// Paste your real URLs / email here (shared by English and Arabic).
const links = {
  github: 'https://github.com/yousefhussein77',
  linkedin: 'https://www.linkedin.com/in/yousefhussein77',
  email: 'mailto:yousefhussein779590@gmail.com',
  phone: 'tel:+967779590403',
  whatsapp: 'https://wa.me/967779590403',
}

// ── Assets (files live in /public) ─────────────────────────────────
const contactValues = {
  github: 'github.com/yousefhussein77',
  linkedin: 'linkedin.com/in/yousefhussein77',
  email: 'yousefhussein779590@gmail.com',
  phone: '+967 779590403',
  whatsapp: '+967 779590403',
}

const assets = {
  photo: '/profile.jpg',
  cutout: '/profile-cutout.webp',
  cv: {
    en: '/Yousef_Hussein_CV_2026_EN.pdf',
    ar: '/Yousef_Hussein_CV_2026_AR.pdf',
  },
}

// Language-independent project facts (names, URLs, images, tech stacks).
const projectBase = [
  {
    id: 'victoria',
    category: 'web',
    url: 'https://victoria-land.com',
    domain: 'victoria-land.com',
    image: '/projects/victoria-land-full.jpg',
    imageWidth: 1152,
    imageHeight: 4126,
    scrollDuration: '28s',
    badge: 'Grade A Security',
    stack: ['Laravel', 'Filament', 'PHP', 'Tailwind CSS', 'Cloudflare'],
  },
  {
    id: 'himam',
    category: 'web',
    url: 'https://himamye.org',
    domain: 'himamye.org',
    image: '/projects/himamye-full.jpg',
    imageWidth: 1152,
    imageHeight: 3383,
    scrollDuration: '24s',
    badge: null,
    stack: ['Laravel', 'Filament', 'PHP', 'MySQL', 'Cloudflare'],
  },
  {
    id: 'almorisi',
    category: 'enterprise',
    url: null, // private — shows the "Enterprise / Internal" badge instead of a link
    domain: null,
    logo: '/projects/almorisi-logo.png',
    modules: ['HR', 'ERP', 'E-Commerce', 'Delivery'],
    stack: ['Laravel', 'PHP (Blade)', 'Python (Flask)', 'Flutter', 'REST APIs'],
  },
]

const skillGroupsBase = {
  backend: ['PHP', 'Laravel', 'Filament', 'Python', 'Flask', 'C# (.NET)', 'REST APIs'],
  frontend: ['Flutter', 'React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Blade'],
  databases: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite'],
  devops: ['Git', 'GitHub', 'Docker', 'Cloudflare', 'Web Security Headers', 'Linux/cPanel'],
}

export const portfolioData = {
  // ───────────────────────────── English ─────────────────────────────
  en: {
    meta: { lang: 'en', dir: 'ltr', switchLabel: 'العربية', switchAria: 'Switch language to Arabic' },
    name: 'Yousef Hussein',
    title: 'Full Stack Web & Mobile Developer',
    valueProp:
      'I build scalable web and mobile systems — from custom admin dashboards to high-performance digital platforms — that businesses can rely on.',
    bio: 'Full Stack Developer specializing in building scalable enterprise web & mobile systems, custom administrative dashboards, and high-performance digital platforms using Laravel, PHP, Python (Flask), and Flutter.',
    location: "Sana'a, Yemen",
    availability: 'Available for Remote & On-site opportunities',
    photo: { src: assets.photo, cutout: assets.cutout, alt: 'Portrait of Yousef Hussein' },
    cv: { url: assets.cv.en, fileName: 'Yousef_Hussein_CV_EN.pdf' },
    nav: {
      home: 'Home',
      about: 'About me',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Portfolio',
      contact: 'CONTACT ME',
      brandAria: 'Yousef Hussein — back to top',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      mainNavAria: 'Main navigation',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
    },
    hero: {
      greeting: 'Hi, I am',
      status: 'Available for new projects',
      bandTitle: 'FULL STACK ARCHITECTURE',
      readMore: 'READ MORE',
      ctaPrimary: 'View Projects',
      ctaSecondary: 'Download CV',
      codeCardLabel: 'Developer profile snippet',
      codeCard: {
        file: 'developer.js',
        name: 'Yousef Hussein',
        role: 'Full Stack Web & Mobile',
        stack: ['Laravel', 'PHP', 'Flask', 'Flutter'],
        location: "Sana'a, Yemen",
        remote: true,
      },
    },
    about: {
      eyebrow: '01 — About',
      title: 'ABOUT ME',
      exploreCta: 'EXPLORE',
      services: [
        {
          title: 'ARCHITECTURE & BACKEND',
          text: 'Designing secure, scalable enterprise systems, REST APIs, and custom Filament dashboards with Laravel, PHP, and Python (Flask).',
        },
        {
          title: 'WEB & MOBILE APPS',
          text: 'Building responsive web platforms and cross-platform Flutter mobile apps with clean UX and fast performance.',
        },
        {
          title: 'SECURITY & OPERATIONS',
          text: 'Hardening HTTP security headers (Grade A), Cloudflare edge caching, database optimization, and reliable production deployments.',
        },
      ],
      factsLabel: 'Quick facts',
      stats: {
        gpa: 'GPA — First Class Honors',
        projects: 'Featured platforms built',
        tech: 'Technologies in my toolkit',
      },
      facts: [
        { label: 'Location', value: "Sana'a, Yemen" },
        { label: 'Availability', value: 'Remote & On-site' },
        { label: 'Focus', value: 'Enterprise web & mobile systems' },
        { label: 'Education', value: 'B.Sc. Business Information Technology' },
      ],
    },
    projects: {
      eyebrow: '02 — Projects',
      title: 'PORTFOLIO',
      outro: 'And many more enterprise modules & custom dashboards built in production!',
      intro: 'Case studies of production systems I designed and built.',
      filters: [
        { id: 'all', label: 'ALL' },
        { id: 'web', label: 'WEB PLATFORMS' },
        { id: 'enterprise', label: 'ENTERPRISE & MOBILE' },
      ],
      labels: {
        challenge: 'Challenge',
        solution: 'Technical solution',
        stack: 'Tech stack',
        liveDemo: 'Live demo',
        enterprise: 'Enterprise / Internal',
        enterpriseNote: 'Private system — no public URL',
        liveScroll: 'Live Scroll Preview',
        pausedOnHover: 'Paused',
        visit: 'Visit',
      },
      items: [
        {
          title: 'Victoria Land Corporate Platform',
          summary:
            'Corporate web presence and custom CMS featuring hardened HTTP security headers (Grade A), responsive UI, and fast edge caching.',
          challenge:
            'The company needed a credible, secure, fast web presence that its team could keep up to date on their own.',
          solution:
            'A Laravel and Filament content management system with a responsive Tailwind CSS interface, hardened HTTP security headers (Grade A), and fast edge caching through Cloudflare.',
        },
        {
          title: 'Himam Community Development Initiative',
          summary:
            'Full-stack web platform and custom administrative dashboard built for community development programs, event management, and automated content publishing.',
          challenge:
            'Programs, events, and announcements needed one reliable home, with a team able to publish and update content without developer help.',
          solution:
            'A Laravel application with a custom Filament admin dashboard for programs, events, and automated content publishing, backed by MySQL and delivered through Cloudflare.',
        },
        {
          title: 'Enterprise Group Management Systems (Almorisi Group)',
          summary:
            'End-to-end internal web and mobile ecosystem covering HR, ERP inventory, e-commerce, and delivery operations across multiple group companies.',
          challenge:
            'Several group companies needed their HR, inventory, e-commerce, and delivery operations connected in one consistent ecosystem.',
          solution:
            'Laravel (Blade) web systems and Python (Flask) services, with Flutter mobile apps, all connected through REST APIs.',
        },
      ],
    },
    experience: {
      eyebrow: '03 — Experience',
      title: 'EXPERIENCE',
      workLabel: 'Experience',
      educationLabel: 'Education',
      presentLabel: 'Present',
      items: [
        {
          type: 'work',
          role: 'Full Stack Web & Mobile Developer',
          org: 'Almorisi Exchange Company',
          period: 'Feb 2026 – Present',
          location: "Sana'a, Yemen",
          description:
            'Developing internal enterprise web & mobile systems (HR, ERP inventory, e-commerce, delivery), designing REST APIs, and mentoring junior frontend developers.',
        },
        {
          type: 'work',
          role: 'Technical Support Specialist',
          org: 'Almorisi Exchange Company',
          period: 'Dec 2025 – Feb 2026',
          location: "Sana'a, Yemen",
          description:
            'Diagnosed and resolved software, network, and system issues while maintaining operational uptime.',
        },
        {
          type: 'education',
          role: 'B.Sc. in Business Information Technology',
          org: 'International University of Technology Twintech (IUTT)',
          period: '2021 – 2025',
          location: '',
          description: 'First Class Honors, GPA 3.76/4.00.',
        },
      ],
    },
    skills: {
      eyebrow: '04 — Skills',
      title: 'SKILLS',
      usingNow: 'USING NOW:',
      databasesHeading: 'DATABASES:',
      devopsHeading: 'DEVOPS & SECURITY:',
      groups: [
        { id: 'backend', title: 'Backend & APIs', items: skillGroupsBase.backend },
        { id: 'frontend', title: 'Frontend & Mobile', items: skillGroupsBase.frontend },
        { id: 'databases', title: 'Databases', items: skillGroupsBase.databases },
        { id: 'devops', title: 'DevOps, Security & Tools', items: skillGroupsBase.devops },
      ],
    },
    contact: {
      eyebrow: '05 — Contact',
      title: 'CONTACT',
      text: "Have a project in mind or an opportunity to discuss? Feel free to reach out directly or send a message below.",
      emailCta: 'Send me an email',
      form: {
        name: 'ENTER YOUR NAME*',
        email: 'ENTER YOUR EMAIL*',
        phone: 'PHONE NUMBER',
        message: 'YOUR MESSAGE*',
        send: 'SUBMIT',
        subject: 'Portfolio inquiry from',
        hint: 'Opens your email app with the message ready to send.',
      },
    },
    socials: [
      { id: 'email', label: 'Email', href: links.email, value: contactValues.email },
      { id: 'whatsapp', label: 'WhatsApp', href: links.whatsapp, value: contactValues.whatsapp },
      { id: 'phone', label: 'Phone', href: links.phone, value: contactValues.phone },
      { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, value: contactValues.linkedin },
      { id: 'github', label: 'GitHub', href: links.github, value: contactValues.github },
    ],
    footer: {
      backToTop: 'BACK TO TOP',
      rights: 'All Rights Reserved.',
      built: 'Built with React, Vite & Tailwind CSS.',
      socialsAria: 'Social links',
    },
  },

  // ───────────────────────────── Arabic ─────────────────────────────
  ar: {
    meta: { lang: 'ar', dir: 'rtl', switchLabel: 'English', switchAria: 'تغيير اللغة إلى الإنجليزية' },
    name: 'يوسف حسين',
    title: 'مطور ويب وتطبيقات موبايل متكامل',
    valueProp:
      'أبني أنظمة ويب وتطبيقات جوال قابلة للتوسع — من لوحات التحكم الإدارية المخصّصة إلى المنصات الرقمية عالية الأداء — يمكن للشركات الاعتماد عليها.',
    bio: 'مطوّر Full Stack متخصص في بناء أنظمة ويب وتطبيقات جوال مؤسسية قابلة للتوسع، ولوحات تحكم إدارية مخصّصة، ومنصات رقمية عالية الأداء باستخدام Laravel وPHP وPython (Flask) وFlutter.',
    location: 'صنعاء، اليمن',
    availability: 'متاح للعمل عن بُعد أو في المقرّ',
    photo: { src: assets.photo, cutout: assets.cutout, alt: 'صورة شخصية ليوسف حسين' },
    cv: { url: assets.cv.ar, fileName: 'Yousef_Hussein_CV_AR.pdf' },
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      skills: 'المهارات',
      experience: 'الخبرات',
      projects: 'الأعمال',
      contact: 'تواصل معي',
      brandAria: 'يوسف حسين — العودة للأعلى',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      mainNavAria: 'التنقل الرئيسي',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeToDark: 'التبديل إلى الوضع الداكن',
    },
    hero: {
      greeting: 'مرحباً، أنا',
      status: 'متاح لمشاريع جديدة',
      bandTitle: 'هندسة وتطوير الأنظمة',
      readMore: 'اقرأ المزيد',
      ctaPrimary: 'عرض المشاريع',
      ctaSecondary: 'تحميل السيرة الذاتية',
      codeCardLabel: 'مقتطف من الملف المهني للمطوّر',
      codeCard: {
        file: 'developer.js',
        name: 'Yousef Hussein',
        role: 'Full Stack Web & Mobile',
        stack: ['Laravel', 'PHP', 'Flask', 'Flutter'],
        location: "Sana'a, Yemen",
        remote: true,
      },
    },
    about: {
      eyebrow: '01 — نبذة',
      title: 'نبذة عني',
      exploreCta: 'استكشف أعمالي',
      services: [
        {
          title: 'تطوير الأنظمة والـ Backend',
          text: 'تصميم وبناء أنظمة مؤسسية قابلة للتوسع، واجهات REST APIs، ولوحات تحكم Filament مخصّصة باستخدام Laravel وPHP وPython (Flask).',
        },
        {
          title: 'منصات الويب وتطبيقات الموبايل',
          text: 'تطوير منصات ويب متجاوبة وتطبيقات موبايل متعددة المنصات بـ Flutter بتجربة مستخدم نظيفة وأداء عالٍ.',
        },
        {
          title: 'الأمان والبنية التشغيلية',
          text: 'تحصين ترويسات أمان الويب (Grade A)، التسريع عبر Cloudflare، تحسين قواعد البيانات، واستمرارية التشغيل.',
        },
      ],
      factsLabel: 'معلومات سريعة',
      stats: {
        gpa: 'المعدل التراكمي — مرتبة الشرف الأولى',
        projects: 'منصات مميزة تم بناؤها',
        tech: 'تقنية ضمن أدواتي',
      },
      facts: [
        { label: 'الموقع', value: 'صنعاء، اليمن' },
        { label: 'التوفر', value: 'عن بُعد أو في المقرّ' },
        { label: 'التركيز', value: 'أنظمة ويب وجوال مؤسسية' },
        { label: 'التعليم', value: 'بكالوريوس تكنولوجيا المعلومات في الأعمال' },
      ],
    },
    projects: {
      eyebrow: '02 — المشاريع',
      title: 'معرض الأعمال',
      outro: 'بالإضافة إلى العديد من الوحدات المؤسسية ولوحات التحكم المبنية في بيئة الإنتاج.',
      intro: 'دراسات حالة لأنظمة فعلية قمت بتصميمها وبنائها.',
      filters: [
        { id: 'all', label: 'الكل' },
        { id: 'web', label: 'منصات الويب' },
        { id: 'enterprise', label: 'الأنظمة المؤسسية والجوال' },
      ],
      labels: {
        challenge: 'التحدي',
        solution: 'الحل التقني',
        stack: 'التقنيات المستخدمة',
        liveDemo: 'معاينة مباشرة',
        enterprise: 'مؤسسي / داخلي',
        enterpriseNote: 'نظام خاص — لا يوجد رابط عام',
        liveScroll: 'معاينة تمرير كاملة',
        pausedOnHover: 'متوقف مؤقتاً',
        visit: 'زيارة',
      },
      items: [
        {
          title: 'المنصة المؤسسية لشركة فيكتوريا لاند',
          summary:
            'حضور رقمي مؤسسي ونظام إدارة محتوى مخصّص بترويسات أمان HTTP مُحصَّنة (تقييم A)، وواجهة متجاوبة، وتخزين مؤقت سريع على الحافة.',
          challenge:
            'احتاجت الشركة إلى حضور رقمي موثوق وآمن وسريع، يستطيع فريقها تحديثه بنفسه.',
          solution:
            'نظام إدارة محتوى مبني بـ Laravel وFilament مع واجهة Tailwind CSS متجاوبة، وترويسات أمان HTTP مُحصَّنة (تقييم A)، وتخزين مؤقت سريع على الحافة عبر Cloudflare.',
        },
        {
          title: 'مبادرة همم للتنمية المجتمعية',
          summary:
            'منصة ويب متكاملة ولوحة تحكم إدارية مخصّصة، صُمّمت لبرامج التنمية المجتمعية وإدارة الفعاليات والنشر الآلي للمحتوى.',
          challenge:
            'احتاجت البرامج والفعاليات والإعلانات إلى منصة واحدة موثوقة، مع فريق قادر على نشر المحتوى وتحديثه دون الاعتماد على مطوّر.',
          solution:
            'تطبيق Laravel بلوحة إدارة Filament مخصّصة للبرامج والفعاليات والنشر الآلي للمحتوى، مدعوم بقاعدة بيانات MySQL ويُقدَّم عبر Cloudflare.',
        },
        {
          title: 'أنظمة إدارة مجموعة شركات (مجموعة المريسي)',
          summary:
            'منظومة داخلية متكاملة للويب والجوال تغطي الموارد البشرية ومخزون ERP والتجارة الإلكترونية وعمليات التوصيل عبر عدة شركات في المجموعة.',
          challenge:
            'احتاجت عدة شركات في المجموعة إلى ربط الموارد البشرية والمخزون والتجارة الإلكترونية والتوصيل في منظومة واحدة متسقة.',
          solution:
            'أنظمة ويب بـ Laravel (Blade) وخدمات Python (Flask)، مع تطبيقات Flutter للجوال، تتصل جميعها عبر واجهات REST.',
        },
      ],
    },
    experience: {
      eyebrow: '03 — الخبرات',
      title: 'الخبرات والتعليم',
      workLabel: 'الخبرة العملية',
      educationLabel: 'التعليم',
      presentLabel: 'الآن',
      items: [
        {
          type: 'work',
          role: 'مطوّر ويب وتطبيقات جوال متكامل',
          org: 'شركة المريسي للصرافة',
          period: 'فبراير 2026 – الآن',
          location: 'صنعاء، اليمن',
          description:
            'تطوير أنظمة ويب وجوال مؤسسية داخلية (الموارد البشرية، مخزون ERP، التجارة الإلكترونية، التوصيل)، وتصميم واجهات REST، وتوجيه مطوّري الواجهات الأمامية المبتدئين.',
        },
        {
          type: 'work',
          role: 'أخصائي دعم فني',
          org: 'شركة المريسي للصرافة',
          period: 'ديسمبر 2025 – فبراير 2026',
          location: 'صنعاء، اليمن',
          description:
            'تشخيص وحل مشكلات البرمجيات والشبكات والأنظمة مع الحفاظ على استمرارية التشغيل.',
        },
        {
          type: 'education',
          role: 'بكالوريوس في تكنولوجيا المعلومات في الأعمال',
          org: 'الجامعة الدولية للتكنولوجيا (تونتك) IUTT',
          period: '2021 – 2025',
          location: '',
          description: 'مرتبة الشرف الأولى، المعدل التراكمي 3.76 من 4.00.',
        },
      ],
    },
    skills: {
      eyebrow: '04 — المهارات',
      title: 'المهارات التقنية',
      usingNow: 'التقنيات الأساسية:',
      databasesHeading: 'قواعد البيانات:',
      devopsHeading: 'الأمان وأدوات التشغيل:',
      groups: [
        { id: 'backend', title: 'الواجهات الخلفية وواجهات API', items: skillGroupsBase.backend },
        { id: 'frontend', title: 'الواجهات الأمامية والجوال', items: skillGroupsBase.frontend },
        { id: 'databases', title: 'قواعد البيانات', items: skillGroupsBase.databases },
        { id: 'devops', title: 'DevOps والأمان والأدوات', items: skillGroupsBase.devops },
      ],
    },
    contact: {
      eyebrow: '05 — تواصل',
      title: 'تواصل معي',
      text: 'لديك مشروع أو فرصة عمل تودّ مناقشتها؟ تواصل معي مباشرة أو أرسل رسالتك عبر النموذج أدناه.',
      emailCta: 'راسلني عبر البريد',
      form: {
        name: 'أدخل اسمك*',
        email: 'أدخل بريدك الإلكتروني*',
        phone: 'رقم الهاتف',
        message: 'اكتب رسالتك*',
        send: 'إرسال',
        subject: 'استفسار من الموقع من',
        hint: 'سيفتح تطبيق البريد لديك والرسالة جاهزة للإرسال.',
      },
    },
    socials: [
      { id: 'email', label: 'البريد الإلكتروني', href: links.email, value: contactValues.email },
      { id: 'whatsapp', label: 'واتساب', href: links.whatsapp, value: contactValues.whatsapp },
      { id: 'phone', label: 'الهاتف', href: links.phone, value: contactValues.phone },
      { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, value: contactValues.linkedin },
      { id: 'github', label: 'GitHub', href: links.github, value: contactValues.github },
    ],
    footer: {
      backToTop: 'العودة إلى الأعلى',
      rights: 'جميع الحقوق محفوظة.',
      built: 'تم البناء باستخدام React وVite وTailwind CSS.',
      socialsAria: 'روابط التواصل',
    },
  },
}

// Language-independent project facts, indexed in the same order as `projects.items`.
export const projectMeta = projectBase

// Section order drives both the Navbar links and the page layout.
export const navIds = ['about', 'skills', 'experience', 'projects', 'contact']
