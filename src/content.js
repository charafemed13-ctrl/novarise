/* =========================================================
   NOVARISE — i18n dictionary, seed content & local CMS store
   Plain JS (no build step) exposed as window.NV
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'novarise_cms_v2';
  const DEFAULT_PASSWORD = 'Novarise2026!';
  const BASE = window.NOVARISE_BASE || '';

  const asset = path => BASE + 'assets/' + path;

  const I18N = {
    en: {
      code: 'en', label: 'EN', name: 'English',
      nav: { home: 'Home', services: 'Services', work: 'Work', process: 'Process', reviews: 'Reviews', contact: 'Contact', cta: "Let's Talk", admin: 'Admin', status: 'Available for New Projects' },
      hero: {
        badge: 'NEXT-GEN WEB DEVELOPMENT & DESIGN',
        before: "We Don't Just Build Websites. We Help Your Vision",
        accent: 'Rise.',
        after: '',
        sub: 'High-performance web development, modern UI/UX design, and scalable custom software engineered to turn visitors into clients.',
        primary: 'Launch Your Project',
        secondary: 'Explore Our Work',
        trustRating: '5.0 Rating',
        trustStartups: 'Trusted by startups & brands',
        trustAvailable: 'Available for new projects',
        scroll: 'Scroll to explore'
      },
      metrics: {
        projects: 'Projects Launched',
        speed: 'Speed & Performance',
        tailored: 'Custom Tailored',
        conversion: 'Client Conversion Boost'
      },
      services: {
        eyebrow: 'WHAT WE DO',
        title: 'Services Built to',
        accent: 'Make You Rise.',
        desc: 'Strategy, design, and engineering under one roof — crafted for brands that refuse to blend in.',
        learn: 'Learn More'
      },
      work: {
        eyebrow: 'SELECTED WORKS',
        title: 'Proof in the',
        accent: 'Pixels.',
        desc: 'Real products, measurable outcomes. Explore a selection of launches engineered to perform.',
        filters: { all: 'All', 'web-apps': 'Web Apps', ecommerce: 'E-Commerce', 'ui-ux': 'UI/UX', saas: 'SaaS' },
        live: 'View Live',
        caseStudy: 'Case Study',
        empty: 'No projects in this category yet.'
      },
      process: {
        eyebrow: 'HOW WE RISE',
        title: 'A Proven Process.',
        accent: 'Zero Guesswork.',
        desc: 'Four focused stages that take your idea from conversation to conversion.',
        steps: [
          { title: 'Discovery & Strategy', desc: 'We align on goals, audience, and success metrics before designing a single screen.' },
          { title: 'UI/UX Blueprint', desc: 'Wireframes, visual systems, and interactive prototypes that make your vision tangible.' },
          { title: 'Development & Testing', desc: 'Clean, type-safe engineering with rigorous QA, accessibility, and speed budgets.' },
          { title: 'Launch & Growth', desc: 'Monitored deployment, analytics, SEO, and ongoing iteration as your business scales.' }
        ]
      },
      reviews: {
        eyebrow: 'CLIENT VOICES',
        title: 'Built With Trust.',
        accent: 'Backed by Results.',
        prev: 'Previous review',
        next: 'Next review',
        empty: 'No client reviews yet.'
      },
      contact: {
        eyebrow: 'START A CONVERSATION',
        title: 'Have a Project in Mind?',
        accent: "Let's Build Something Extraordinary.",
        desc: 'Tell us what you are envisioning. We reply within 12 hours with a clear plan and transparent estimate.',
        name: 'Your Name',
        namePh: 'Alex Morgan',
        email: 'Email Address',
        emailPh: 'alex@company.com',
        budget: 'Budget Range',
        budgetPh: 'Select an estimated budget',
        budgets: ['Under $2,000', '$2,000 – $5,000', '$5,000 – $15,000', '$15,000+', "Let's discuss"],
        details: 'Project Details',
        detailsPh: 'What are you building? Share your goals, timeline, and references...',
        submit: 'Send Project Brief',
        sending: 'Sending Brief…',
        book: 'Book a Free 15-Min Consultation',
        reply: 'We reply within 12 hours, guaranteed.',
        emailUs: 'Email us directly',
        successTitle: 'Brief received — we are on it.',
        successBody: 'Thanks for reaching out. A Novarise strategist will reply within 12 hours.',
        errors: { name: 'Please enter your name.', email: 'Please enter a valid email address.', budget: 'Please select a budget range.', details: 'Please share a few details (10+ characters).' }
      },
      footer: {
        tagline: 'Rise Beyond Code. Next-gen web experiences engineered to turn ambitious ideas into measurable growth.',
        navigate: 'Navigate',
        services: 'Services',
        connect: 'Connect',
        made: 'Made for the Future of Web.',
        status: 'All systems operational · Available for New Projects',
        copyright: '© 2026 Novarise.' }
    },
    fr: {
      code: 'fr', label: 'FR', name: 'Français',
      nav: { home: 'Accueil', services: 'Services', work: 'Projets', process: 'Processus', reviews: 'Avis', contact: 'Contact', cta: 'Parlons-en', admin: 'Admin', status: 'Disponible pour nouveaux projets' },
      hero: {
        badge: 'DÉVELOPPEMENT WEB & DESIGN NEXT-GEN',
        before: 'Nous ne créons pas seulement des sites. Nous faisons',
        accent: 'décoller',
        after: 'votre vision.',
        sub: 'Développement web haute performance, design UI/UX moderne et logiciels sur mesure conçus pour transformer vos visiteurs en clients.',
        primary: 'Lancer Votre Projet',
        secondary: 'Découvrir Nos Travaux',
        trustRating: 'Note 5,0',
        trustStartups: 'La confiance de startups & marques',
        trustAvailable: 'Disponible pour nouveaux projets',
        scroll: 'Défiler pour explorer'
      },
      metrics: {
        projects: 'Projets Lancés',
        speed: 'Vitesse & Performance',
        tailored: 'Sur Mesure à 100%',
        conversion: 'Boost de Conversion Client'
      },
      services: {
        eyebrow: 'CE QUE NOUS FAISONS',
        title: 'Des Services Conçus Pour',
        accent: 'Vous Faire Décoller.',
        desc: 'Stratégie, design et ingénierie réunis sous un même toit — pour les marques qui refusent de se fondre dans la masse.',
        learn: 'En Savoir Plus'
      },
      work: {
        eyebrow: 'RÉALISATIONS',
        title: 'La Preuve en',
        accent: 'Pixels.',
        desc: 'Des produits réels, des résultats mesurables. Découvrez une sélection de projets conçus pour performer.',
        filters: { all: 'Tous', 'web-apps': 'Apps Web', ecommerce: 'E-Commerce', 'ui-ux': 'UI/UX', saas: 'SaaS' },
        live: 'Voir le Site',
        caseStudy: 'Étude de Cas',
        empty: 'Aucun projet dans cette catégorie pour le moment.'
      },
      process: {
        eyebrow: 'COMMENT NOUS DÉCOLLONS',
        title: 'Un Processus Éprouvé.',
        accent: 'Zéro Improvisation.',
        desc: 'Quatre étapes ciblées pour transformer votre idée en conversion.',
        steps: [
          { title: 'Découverte & Stratégie', desc: 'Nous alignons objectifs, audience et indicateurs de succès avant toute conception.' },
          { title: 'Blueprint UI/UX', desc: 'Wireframes, systèmes visuels et prototypes interactifs qui rendent votre vision tangible.' },
          { title: 'Développement & Tests', desc: 'Ingénierie propre et typée, avec QA rigoureuse, accessibilité et objectifs de vitesse.' },
          { title: 'Lancement & Croissance', desc: 'Déploiement supervisé, analytics, SEO et itérations continues pour accompagner votre croissance.' }
        ]
      },
      reviews: {
        eyebrow: 'PAROLES DE CLIENTS',
        title: 'Bâti sur la Confiance.',
        accent: 'Validé par les Résultats.',
        prev: 'Avis précédent',
        next: 'Avis suivant',
        empty: 'Aucun avis client pour le moment.'
      },
      contact: {
        eyebrow: 'DÉMARRER UNE CONVERSATION',
        title: 'Un Projet en Tête ?',
        accent: 'Construisons Quelque Chose d’Extraordinaire.',
        desc: 'Parlez-nous de votre vision. Nous répondons sous 12 heures avec un plan clair et une estimation transparente.',
        name: 'Votre Nom',
        namePh: 'Alex Morgan',
        email: 'Adresse E-mail',
        emailPh: 'alex@entreprise.com',
        budget: 'Budget Estimé',
        budgetPh: 'Sélectionnez une fourchette',
        budgets: ['Moins de 2 000 $', '2 000 $ – 5 000 $', '5 000 $ – 15 000 $', 'Plus de 15 000 $', 'À discuter'],
        details: 'Détails du Projet',
        detailsPh: 'Que souhaitez-vous créer ? Objectifs, délais, références...',
        submit: 'Envoyer le Brief',
        sending: 'Envoi en cours…',
        book: 'Réserver une Consultation Gratuite de 15 Min',
        reply: 'Réponse garantie sous 12 heures.',
        emailUs: 'Nous écrire directement',
        successTitle: 'Brief reçu — nous nous en occupons.',
        successBody: 'Merci ! Un stratège Novarise vous répondra dans les 12 heures.',
        errors: { name: 'Veuillez saisir votre nom.', email: 'Veuillez saisir une adresse e-mail valide.', budget: 'Veuillez choisir un budget.', details: 'Décrivez votre projet (10 caractères minimum).' }
      },
      footer: {
        tagline: 'Rise Beyond Code. Des expériences web de nouvelle génération qui transforment vos ambitions en croissance mesurable.',
        navigate: 'Navigation',
        services: 'Services',
        connect: 'Contact',
        made: 'Conçu pour l’Avenir du Web.',
        status: 'Tous les systèmes opérationnels · Disponible pour nouveaux projets',
        copyright: '© 2026 Novarise.' }
    },
    ar: {
      code: 'ar', label: 'AR', name: 'العربية',
      nav: { home: 'الرئيسية', services: 'الخدمات', work: 'الأعمال', process: 'المنهجية', reviews: 'آراء العملاء', contact: 'تواصل معنا', cta: 'لنتحدث', admin: 'الإدارة', status: 'متاحون لمشاريع جديدة' },
      hero: {
        badge: 'تطوير الويب والتصميم من الجيل القادم',
        before: 'لا نبني مجرد مواقع.. بل',
        accent: 'نرتقي',
        after: 'برؤيتك نحو القمة.',
        sub: 'تطوير ويب عالي الأداء، وتصميم واجهات وتجربة مستخدم حديثة، وبرمجيات مخصصة قابلة للتوسع تحوّل الزوار إلى عملاء فعليين.',
        primary: 'ابدأ مشروعك الآن',
        secondary: 'تصفح أعمالنا',
        trustRating: 'تقييم 5.0',
        trustStartups: 'ثقة الشركات الناشئة والعلامات',
        trustAvailable: 'متاحون لمشاريع جديدة',
        scroll: 'مرّر للاستكشاف'
      },
      metrics: {
        projects: 'مشروعاً تم إطلاقه',
        speed: 'السرعة والأداء',
        tailored: 'تصميم مخصص بالكامل',
        conversion: 'مضاعفة معدل التحويل'
      },
      services: {
        eyebrow: 'ماذا نقدم',
        title: 'خدمات تجعل علامتك',
        accent: 'ترتقي إلى الأعلى.',
        desc: 'الاستراتيجية والتصميم والهندسة تحت سقف واحد — لعلامات ترفض أن تكون مجرد نسخة من الآخرين.',
        learn: 'اعرف المزيد'
      },
      work: {
        eyebrow: 'أعمال مختارة',
        title: 'الإثبات في',
        accent: 'التفاصيل.',
        desc: 'منتجات حقيقية ونتائج قابلة للقياس. استكشف مجموعة من الإطلاقات المصممة لتحقق الأداء.',
        filters: { all: 'الكل', 'web-apps': 'تطبيقات الويب', ecommerce: 'التجارة الإلكترونية', 'ui-ux': 'واجهة وتجربة', saas: 'منصات SaaS' },
        live: 'عرض الموقع',
        caseStudy: 'دراسة الحالة',
        empty: 'لا توجد مشاريع في هذه الفئة حالياً.'
      },
      process: {
        eyebrow: 'كيف نرتقي',
        title: 'منهجية واضحة.',
        accent: 'بلا تخمين.',
        desc: 'أربع مراحل مركّزة تنقل فكرتك من الحوار إلى النتائج.',
        steps: [
          { title: 'الاكتشاف والاستراتيجية', desc: 'نتفق على الأهداف والجمهور ومؤشرات النجاح قبل رسم أي شاشة.' },
          { title: 'مخطط UI/UX', desc: 'هياكل أولية وأنظمة بصرية ونماذج تفاعلية تجعل رؤيتك ملموسة.' },
          { title: 'التطوير والاختبار', desc: 'هندسة نظيفة وآمنة مع اختبارات دقيقة ومعايير سرعة وإتاحة عالية.' },
          { title: 'الإطلاق والنمو', desc: 'نشر مُراقب وتحليلات وتحسين محركات بحث وتطوير مستمر مع نمو أعمالك.' }
        ]
      },
      reviews: {
        eyebrow: 'آراء عملائنا',
        title: 'ثقة تُبنى',
        accent: 'بنتائج حقيقية.',
        prev: 'الرأي السابق',
        next: 'الرأي التالي',
        empty: 'لا توجد آراء عملاء حالياً.'
      },
      contact: {
        eyebrow: 'لنبدأ الحوار',
        title: 'لديك مشروع في الذهن؟',
        accent: 'لنصنع شيئاً استثنائياً.',
        desc: 'أخبرنا بما تطمح إليه. نرد خلال 12 ساعة بخطة واضحة وتقدير شفاف للتكلفة.',
        name: 'الاسم الكامل',
        namePh: 'أحمد محمد',
        email: 'البريد الإلكتروني',
        emailPh: 'ahmed@company.com',
        budget: 'الميزانية التقديرية',
        budgetPh: 'اختر نطاق الميزانية',
        budgets: ['أقل من 2,000 $', '2,000 $ – 5,000 $', '5,000 $ – 15,000 $', 'أكثر من 15,000 $', 'لنناقشها معاً'],
        details: 'تفاصيل المشروع',
        detailsPh: 'ما الذي تريد بناءه؟ شارك أهدافك والجدول الزمني والمراجع...',
        submit: 'إرسال طلب المشروع',
        sending: 'جارٍ الإرسال…',
        book: 'احجز استشارة مجانية لمدة 15 دقيقة',
        reply: 'نرد خلال 12 ساعة، بضمان.',
        emailUs: 'راسلنا مباشرة',
        successTitle: 'تم استلام طلبك — نحن على الأمر.',
        successBody: 'شكراً لتواصلك. سيرد عليك أحد استراتيجيي Novarise خلال 12 ساعة.',
        errors: { name: 'يرجى إدخال اسمك.', email: 'يرجى إدخال بريد إلكتروني صحيح.', budget: 'يرجى اختيار الميزانية.', details: 'يرجى كتابة تفاصيل المشروع (10 أحرف على الأقل).' }
      },
      footer: {
        tagline: 'Rise Beyond Code. تجارب ويب من الجيل القادم تحوّل الطموح إلى نمو ملموس.',
        navigate: 'التنقل',
        services: 'الخدمات',
        connect: 'تواصل',
        made: 'صُنع لمستقبل الويب.',
        status: 'جميع الأنظمة تعمل بكفاءة · متاحون لمشاريع جديدة',
        copyright: '© 2026 Novarise.' }
    }
  };

  const ADMIN_I18N = {
    en: {
      dashboard: 'Overview', services: 'Services', projects: 'Projects', reviews: 'Testimonials', leads: 'Leads', settings: 'Settings',
      title: 'Admin Dashboard', subtitle: 'Manage every part of your Novarise portfolio in real time.',
      loginTitle: 'Protected Access', loginDesc: 'Enter your admin password to manage content.', password: 'Password', unlock: 'Unlock Dashboard', wrongPass: 'Incorrect password. Please try again.',
      backSite: 'View Website', logout: 'Lock Panel', stats: { services: 'Active Services', projects: 'Published Projects', reviews: 'Client Reviews', leads: 'New Inquiries' },
      add: 'Add New', edit: 'Edit', delete: 'Delete', save: 'Save Changes', cancel: 'Cancel', confirmDelete: 'Delete this item permanently?',
      fields: { status: 'Status', active: 'Active', draft: 'Draft', icon: 'Icon', tags: 'Tags (comma separated)', title: 'Title', description: 'Description', category: 'Category', image: 'Cover Image URL', upload: 'Upload Image', result: 'Client Result Badge', liveUrl: 'Live Project URL', caseUrl: 'Case Study URL', name: 'Client Name', company: 'Company', role: 'Role', rating: 'Star Rating', quote: 'Review Quote', initials: 'Avatar Initials', color: 'Avatar Color' },
      tabs: { content: 'Content', en: 'English', fr: 'Français', ar: 'العربية' },
      emptyLeads: 'No inquiries yet. Submitted contact forms appear here.',
      settingsTitle: 'Settings & Data', changePass: 'Change Admin Password', currentPass: 'Current Password', newPass: 'New Password', savePass: 'Update Password', passUpdated: 'Password updated.', passMismatch: 'Current password is incorrect.',
      exportData: 'Export JSON Backup', importData: 'Import JSON', resetData: 'Reset Demo Data', resetConfirm: 'Reset all content to demo defaults?',
      saved: 'Saved successfully.', deleted: 'Deleted.', demoNotice: 'Client-side demo authentication — connect to a server for production.',
      noImage: 'No image', leadFrom: 'From', budget: 'Budget', message: 'Message', received: 'Received', noItems: 'Nothing here yet. Add your first item.',
      itemsCount: 'items', liveSync: 'Changes sync instantly across all 3 languages'
    },
    fr: {
      dashboard: 'Vue d’ensemble', services: 'Services', projects: 'Projets', reviews: 'Témoignages', leads: 'Demandes', settings: 'Paramètres',
      title: 'Tableau de Bord Admin', subtitle: 'Gérez tout votre portfolio Novarise en temps réel.',
      loginTitle: 'Accès Protégé', loginDesc: 'Saisissez votre mot de passe administrateur.', password: 'Mot de passe', unlock: 'Déverrouiller', wrongPass: 'Mot de passe incorrect. Réessayez.',
      backSite: 'Voir le Site', logout: 'Verrouiller', stats: { services: 'Services Actifs', projects: 'Projets Publiés', reviews: 'Avis Clients', leads: 'Nouvelles Demandes' },
      add: 'Ajouter', edit: 'Modifier', delete: 'Supprimer', save: 'Enregistrer', cancel: 'Annuler', confirmDelete: 'Supprimer définitivement cet élément ?',
      fields: { status: 'Statut', active: 'Actif', draft: 'Brouillon', icon: 'Icône', tags: 'Tags (séparés par des virgules)', title: 'Titre', description: 'Description', category: 'Catégorie', image: 'URL de l’image', upload: 'Importer une image', result: 'Badge de Résultat', liveUrl: 'URL du Projet', caseUrl: 'URL de l’Étude de Cas', name: 'Nom du Client', company: 'Entreprise', role: 'Fonction', rating: 'Note', quote: 'Citation', initials: 'Initiales', color: 'Couleur de l’Avatar' },
      tabs: { content: 'Contenu', en: 'English', fr: 'Français', ar: 'العربية' },
      emptyLeads: 'Aucune demande pour le moment.',
      settingsTitle: 'Paramètres & Données', changePass: 'Changer le Mot de Passe', currentPass: 'Mot de Passe Actuel', newPass: 'Nouveau Mot de Passe', savePass: 'Mettre à Jour', passUpdated: 'Mot de passe mis à jour.', passMismatch: 'Le mot de passe actuel est incorrect.',
      exportData: 'Exporter JSON', importData: 'Importer JSON', resetData: 'Réinitialiser les Données', resetConfirm: 'Réinitialiser tout le contenu ?',
      saved: 'Enregistré.', deleted: 'Supprimé.', demoNotice: 'Authentification locale de démonstration — connectez un serveur en production.',
      noImage: 'Sans image', leadFrom: 'De', budget: 'Budget', message: 'Message', received: 'Reçu', noItems: 'Aucun élément. Ajoutez le premier.',
      itemsCount: 'éléments', liveSync: 'Les modifications se synchronisent instantanément dans les 3 langues'
    },
    ar: {
      dashboard: 'نظرة عامة', services: 'الخدمات', projects: 'المشاريع', reviews: 'آراء العملاء', leads: 'الاستفسارات', settings: 'الإعدادات',
      title: 'لوحة تحكم الإدارة', subtitle: 'أدر محتوى موقع Novarise بالكامل في الوقت الفعلي.',
      loginTitle: 'دخول محمي', loginDesc: 'أدخل كلمة مرور الإدارة لإدارة المحتوى.', password: 'كلمة المرور', unlock: 'فتح اللوحة', wrongPass: 'كلمة المرور غير صحيحة. حاول مجدداً.',
      backSite: 'عرض الموقع', logout: 'قفل اللوحة', stats: { services: 'الخدمات النشطة', projects: 'المشاريع المنشورة', reviews: 'آراء العملاء', leads: 'الاستفسارات الجديدة' },
      add: 'إضافة جديد', edit: 'تعديل', delete: 'حذف', save: 'حفظ التغييرات', cancel: 'إلغاء', confirmDelete: 'هل تريد حذف هذا العنصر نهائياً؟',
      fields: { status: 'الحالة', active: 'نشط', draft: 'مسودة', icon: 'الأيقونة', tags: 'الوسوم (مفصولة بفاصلة)', title: 'العنوان', description: 'الوصف', category: 'الفئة', image: 'رابط الصورة', upload: 'رفع صورة', result: 'شارة النتيجة', liveUrl: 'رابط المشروع المباشر', caseUrl: 'رابط دراسة الحالة', name: 'اسم العميل', company: 'الشركة', role: 'المنصب', rating: 'التقييم بالنجوم', quote: 'نص الرأي', initials: 'أحرف الاسم', color: 'لون الصورة الرمزية' },
      tabs: { content: 'المحتوى', en: 'English', fr: 'Français', ar: 'العربية' },
      emptyLeads: 'لا توجد استفسارات بعد. تظهر هنا نماذج التواصل المرسلة.',
      settingsTitle: 'الإعدادات والبيانات', changePass: 'تغيير كلمة المرور', currentPass: 'كلمة المرور الحالية', newPass: 'كلمة المرور الجديدة', savePass: 'تحديث كلمة المرور', passUpdated: 'تم تحديث كلمة المرور.', passMismatch: 'كلمة المرور الحالية غير صحيحة.',
      exportData: 'تصدير نسخة JSON', importData: 'استيراد JSON', resetData: 'استعادة البيانات التجريبية', resetConfirm: 'هل تريد استعادة كل المحتوى للوضع الافتراضي؟',
      saved: 'تم الحفظ بنجاح.', deleted: 'تم الحذف.', demoNotice: 'مصادقة محلية للعرض التجريبي — اربطها بخادم في الإنتاج.',
      noImage: 'لا توجد صورة', leadFrom: 'من', budget: 'الميزانية', message: 'الرسالة', received: 'تاريخ الاستلام', noItems: 'لا يوجد شيء بعد. أضف أول عنصر.',
      itemsCount: 'عناصر', liveSync: 'تظهر التعديلات فوراً في اللغات الثلاث'
    }
  };

  const seed = () => ({
    version: 2,
    adminPassword: DEFAULT_PASSWORD,
    services: [
      {
        id: 'svc-1', icon: 'Code2', status: 'active', tags: ['React', 'Next.js', 'Full-Stack'],
        title: { en: 'Web Development', fr: 'Développement Web', ar: 'تطوير الويب' },
        description: {
          en: 'High-performance full-stack applications built with clean architecture, modern frameworks, and pixel-perfect precision.',
          fr: 'Applications full-stack haute performance bâties avec une architecture propre et une précision pixel-perfect.',
          ar: 'تطبيقات متكاملة عالية الأداء مبنية ببنية نظيفة وأطر عمل حديثة ودقة عالية في كل تفصيلة.'
        }
      },
      {
        id: 'svc-2', icon: 'PenTool', status: 'active', tags: ['Figma', 'Prototypes', 'Design Systems'],
        title: { en: 'UI/UX & Digital Product Design', fr: 'Design UI/UX & Produit Digital', ar: 'تصميم الواجهات والمنتجات الرقمية' },
        description: {
          en: 'Intuitive interfaces, scalable design systems, and interactive prototypes that turn complex ideas into effortless journeys.',
          fr: 'Interfaces intuitives, systèmes de design évolutifs et prototypes interactifs pour des parcours fluides.',
          ar: 'واجهات بديهية وأنظمة تصميم قابلة للتوسع ونماذج تفاعلية تحوّل الأفكار المعقدة إلى تجربة سلسة.'
        }
      },
      {
        id: 'svc-3', icon: 'ShoppingBag', status: 'active', tags: ['Stripe', 'Headless', 'SaaS'],
        title: { en: 'E-Commerce & Custom SaaS Platforms', fr: 'E-Commerce & Plateformes SaaS', ar: 'التجارة الإلكترونية ومنصات SaaS' },
        description: {
          en: 'Custom storefronts, subscription platforms, and dashboards with secure payments and infrastructure ready to scale.',
          fr: 'Boutiques sur mesure, plateformes d’abonnement et tableaux de bord avec paiements sécurisés et infrastructure évolutive.',
          ar: 'متاجر مخصصة ومنصات اشتراك ولوحات تحكم بدفع آمن وبنية تحتية جاهزة للنمو.'
        }
      },
      {
        id: 'svc-4', icon: 'Gauge', status: 'active', tags: ['Lighthouse 100', 'SEO', 'Core Web Vitals'],
        title: { en: 'Performance, SEO & Speed Optimization', fr: 'Performance, SEO & Optimisation', ar: 'الأداء والسرعة وتحسين SEO' },
        description: {
          en: 'Sub-second load times, technical SEO, and conversion tuning that turn every visit into measurable revenue.',
          fr: 'Chargement sous une seconde, SEO technique et optimisation de conversion pour chaque visite.',
          ar: 'أوقات تحميل دون الثانية، وتحسين تقني لمحركات البحث، ورفع معدل التحويل لتحقيق عائد ملموس.'
        }
      }
    ],
    projects: [
      {
        id: 'prj-1', category: 'web-apps', image: 'img/work-fintrail.svg',
        tags: ['Next.js', 'TypeScript', 'Node.js'],
        result: { en: '+150% Sales', fr: '+150% de Ventes', ar: '+150% في المبيعات' },
        liveUrl: 'https://example.com/fintrail', caseUrl: 'https://example.com/fintrail-case',
        title: { en: 'Fintrail Analytics Suite', fr: 'Suite Analytics Fintrail', ar: 'منصة فينترايل للتحليلات' },
        description: {
          en: 'A real-time financial dashboard rebuilt for clarity and speed, turning sign-ups into activated accounts.',
          fr: 'Un tableau de bord financier en temps réel repensé pour la clarté et la vitesse.',
          ar: 'لوحة تحليلات مالية فورية أُعيد تصميمها للوضوح والسرعة لرفع تفعيل الحسابات.'
        }
      },
      {
        id: 'prj-2', category: 'ecommerce', image: 'img/work-atelier.svg',
        tags: ['Next.js', 'Stripe', 'Tailwind'],
        result: { en: '0.4s Page Load', fr: 'Chargement 0,4s', ar: 'تحميل خلال 0.4 ث' },
        liveUrl: 'https://example.com/atelier', caseUrl: 'https://example.com/atelier-case',
        title: { en: 'Atelier Nord Storefront', fr: 'Boutique Atelier Nord', ar: 'متجر أتيليه نورد' },
        description: {
          en: 'Editorial headless commerce with instant checkout, sub-second loads, and a 2.3x mobile conversion lift.',
          fr: 'Commerce headless éditorial avec paiement instantané et conversion mobile multipliée par 2,3.',
          ar: 'تجارة إلكترونية تحريرية بدفع فوري وتحميل فائق السرعة وضاعفة تحويل الهاتف 2.3 مرة.'
        }
      },
      {
        id: 'prj-3', category: 'ui-ux', image: 'img/work-orbit.svg',
        tags: ['Figma', 'Design System', 'Prototype'],
        result: { en: '4.9★ User Rating', fr: 'Note Utilisateurs 4,9★', ar: 'تقييم المستخدمين 4.9★' },
        liveUrl: 'https://example.com/orbit', caseUrl: 'https://example.com/orbit-case',
        title: { en: 'Orbit Health App', fr: 'Application Orbit Health', ar: 'تطبيق أوربيت للصحة' },
        description: {
          en: 'End-to-end product design and interactive prototype for a telehealth platform serving 120k+ patients.',
          fr: 'Design produit complet et prototype interactif pour une plateforme de télésanté.',
          ar: 'تصميم منتج متكامل ونموذج تفاعلي لمنصة رعاية صحية عن بُعد تخدم أكثر من 120 ألف مريض.'
        }
      },
      {
        id: 'prj-4', category: 'saas', image: 'img/work-cloudforge.svg',
        tags: ['React', 'Docker', 'PostgreSQL'],
        result: { en: '99.99% Uptime', fr: '99,99% Disponibilité', ar: 'جاهزية 99.99%' },
        liveUrl: 'https://example.com/cloudforge', caseUrl: 'https://example.com/cloudforge-case',
        title: { en: 'CloudForge Control Plane', fr: 'CloudForge Control Plane', ar: 'منصة كلاودفورج' },
        description: {
          en: 'Multi-tenant SaaS control plane with role-based access, live telemetry, and one-click deployments.',
          fr: 'Console SaaS multi-tenant avec gestion des rôles, télémétrie en direct et déploiement en un clic.',
          ar: 'لوحة تحكم SaaS متعددة المستأجرين بصلاحيات دقيقة وبيانات مباشرة ونشر بنقرة واحدة.'
        }
      },
      {
        id: 'prj-5', category: 'saas', image: 'img/work-nova.svg',
        tags: ['Next.js', 'Python', 'AWS'],
        result: { en: '10x Faster Reporting', fr: 'Rapports 10x plus Rapides', ar: 'تقارير أسرع 10 مرات' },
        liveUrl: 'https://example.com/nova', caseUrl: 'https://example.com/nova-case',
        title: { en: 'Nova Ops Intelligence', fr: 'Nova Ops Intelligence', ar: 'نوفا للذكاء التشغيلي' },
        description: {
          en: 'Automated reporting workspace that transformed scattered spreadsheets into live executive insights.',
          fr: 'Espace de reporting automatisé transformant des tableurs dispersés en indicateurs temps réel.',
          ar: 'مساحة تقارير مؤتمتة حوّلت الجداول المتفرقة إلى رؤى تنفيذية فورية.'
        }
      },
      {
        id: 'prj-6', category: 'web-apps', image: 'img/work-pulse.svg',
        tags: ['React', 'Tailwind', 'Vercel'],
        result: { en: 'Lighthouse 100', fr: 'Lighthouse 100', ar: 'لايتهاوس 100' },
        liveUrl: 'https://example.com/pulse', caseUrl: 'https://example.com/pulse-case',
        title: { en: 'Pulse Booking Engine', fr: 'Moteur de Réservation Pulse', ar: 'محرك حجوزات بالس' },
        description: {
          en: 'Instant scheduling engine with timezone intelligence, automated reminders, and zero-friction checkout.',
          fr: 'Moteur de réservation instantané avec gestion des fuseaux et rappels automatisés.',
          ar: 'محرك حجوزات فوري يدعم المناطق الزمنية والتذكيرات التلقائية وتجربة دفع بلا تعقيد.'
        }
      }
    ],
    testimonials: [
      {
        id: 'tst-1', name: 'Amelia Mercer', company: 'Fintrail', initials: 'AM', color: '#7B5CFF', rating: 5,
        role: { en: 'Founder & CEO', fr: 'Fondatrice & CEO', ar: 'المؤسسة والمديرة التنفيذية' },
        quote: {
          en: 'Novarise transformed our business. Our new platform loads in under 0.4s and sales jumped 150% in two months. Their craft and communication are exceptional.',
          fr: 'Novarise a transformé notre entreprise. La nouvelle plateforme charge en moins de 0,4 s et les ventes ont bondi de 150 % en deux mois.',
          ar: 'غيّرت Novarise أعمالنا بالكامل. منصتنا الجديدة تُحمّل في أقل من 0.4 ثانية وارتفعت المبيعات 150% خلال شهرين.'
        }
      },
      {
        id: 'tst-2', name: 'Julien Laurent', company: 'Atelier Nord', initials: 'JL', color: '#38BDF8', rating: 5,
        role: { en: 'Managing Director', fr: 'Directeur Général', ar: 'المدير العام' },
        quote: {
          en: 'They engineered a storefront that is both stunning and blisteringly fast. Checkout friction disappeared and mobile revenue more than doubled.',
          fr: 'Ils ont conçu une boutique à la fois sublime et ultra-rapide. Les frictions de paiement ont disparu et le chiffre d’affaires mobile a plus que doublé.',
          ar: 'صمموا متجراً أنيقاً وسريعاً بشكل مذهل. اختفت عوائق الدفع وتضاعفت إيرادات الهاتف أكثر من مرتين.'
        }
      },
      {
        id: 'tst-3', name: 'Sara Kheir', company: 'Orbit Health', initials: 'SK', color: '#F59E0B', rating: 5,
        role: { en: 'Head of Product', fr: 'Responsable Produit', ar: 'مديرة المنتج' },
        quote: {
          en: 'From discovery to launch, Novarise felt like an extension of our team. Their design system gave our product a whole new identity.',
          fr: 'De la découverte au lancement, Novarise a été le prolongement de notre équipe. Leur système de design a donné une nouvelle identité à notre produit.',
          ar: 'من الاكتشاف حتى الإطلاق، كان فريق Novarise جزءاً من فريقنا. منظومة التصميم منحت منتجنا هوية جديدة كلياً.'
        }
      },
      {
        id: 'tst-4', name: 'Daniel Novak', company: 'CloudForge', initials: 'DN', color: '#34D399', rating: 5,
        role: { en: 'CTO', fr: 'Directeur Technique', ar: 'المدير التقني' },
        quote: {
          en: 'Rare to find a studio that cares equally about architecture and aesthetics. Lighthouse 100 across the board and a flawless handover.',
          fr: 'Rare de trouver un studio qui soigne autant l’architecture que l’esthétique. Lighthouse 100 partout et une transmission irréprochable.',
          ar: 'نادراً ما تجد فريقاً يهتم بالبنية التقنية والجماليات بالقدر نفسه. لايتهاوس 100 في كل الصفحات وتسليم احترافي بلا عيوب.'
        }
      }
    ],
    leads: []
  });

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function tr(value, lang, fallbackLang) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value[fallbackLang || 'en'] || value.ar || value.fr || '';
  }
  const emptyTr = () => ({ en: '', fr: '', ar: '' });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return seed();
      const parsed = JSON.parse(raw);
      return {
        ...seed(),
        ...parsed,
        services: Array.isArray(parsed.services) ? parsed.services : seed().services,
        projects: Array.isArray(parsed.projects) ? parsed.projects : seed().projects,
        testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : seed().testimonials,
        leads: Array.isArray(parsed.leads) ? parsed.leads : []
      };
    } catch (e) {
      return seed();
    }
  }
  function save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('novarise:data'));
      return true;
    } catch (e) {
      return false;
    }
  }

  window.NV = {
    I18N, ADMIN_I18N, seed, load, save, tr, clone, emptyTr,
    asset, BASE, DEFAULT_PASSWORD, STORAGE_KEY
  };
})();
