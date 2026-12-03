/**
 * ============================================================================
 * VIBEVAULT TRANSLATIONS (data/translations.js)
 * ============================================================================
 * Supported Languages (9 top global languages + Bulgarian):
 *   en (Default), es, zh, hi, ar (RTL), fr, pt, de, ja, bg
 * ============================================================================
 */

export const SUPPORTED_LANGUAGES = [
  { code: "en", short: "EN", name: "English", dir: "ltr" },
  { code: "es", short: "ES", name: "Español", dir: "ltr" },
  { code: "zh", short: "中文", name: "简体中文", dir: "ltr" },
  { code: "hi", short: "HI", name: "हिन्दी", dir: "ltr" },
  { code: "ar", short: "AR", name: "العربية", dir: "rtl" },
  { code: "fr", short: "FR", name: "Français", dir: "ltr" },
  { code: "pt", short: "PT", name: "Português", dir: "ltr" },
  { code: "de", short: "DE", name: "Deutsch", dir: "ltr" },
  { code: "ja", short: "JA", name: "日本語", dir: "ltr" },
  { code: "bg", short: "BG", name: "Български", dir: "ltr" }
];

export const UI_TRANSLATIONS = {
  en: {
    meta: {
      title: "VibeVault — Practical AI Tools, Make.com Automations & Digital Guides",
      description:
        "Explore practical AI tools like AutoSEO, SEO Checker, Make.com automation blueprints, and plain-English digital guides on hosting and SEO by VibeVault."
    },
    a11y: { skip: "Skip to main content" },
    nav: { vault: "The Vault", books: "Digital Books", contact: "Contact" },
    hero: {
      eyebrow: "Tools, Automations & Guides",
      title: "Practical AI tools and automations built to save you hours, not add another dashboard.",
      subtitle:
        "Welcome to VibeVault. Everything here started as a workflow I needed myself—from quick SEO checkers and Make.com scenarios to straightforward digital guides. Browse the vault, grab what fits your stack, and get back to the work that actually matters.",
      ctaPrimary: "Explore the Vault",
      ctaSecondary: "Browse Digital Books"
    },
    vault: { kicker: "AI Tools & Make.com Blueprints", title: "Inside the Vault" },
    filter: { all: "All", ai: "AI Tools", automation: "Make.com" },
    books: {
      kicker: "Digital Library",
      title: "Guides I wish someone had handed me when I started.",
      lead:
        "No 300-page filler or recycled theory. These are plain-English digital books covering hosting, SEO, and building practical online setups—moved over from my old resource hub so everything lives in one spot. Pick a cover to look inside or grab your copy right away."
    },
    contact: {
      kicker: "Direct Line",
      title: "Skip the clunky contact form.",
      lead:
        "Nobody enjoys filling out six required fields just to wonder if their message vanished into a spam folder. Tap the card to open your email app directly, or copy my address in one click. Questions about a Make.com blueprint, a book download, or an idea you want built? I read every email myself and usually reply within a day or two.",
      replyTime: "Replies in 24–48h",
      emailLabel: "Direct Email",
      sendBtn: "Send an Email",
      copyBtn: "Copy Address",
      copiedBtn: "Copied ✓"
    },
    footer: {
      noTracking: "Built without tracking cookies.",
      privacy: "Privacy Policy (EU/GDPR)",
      cookies: "Cookie Preferences"
    }
  },

  es: {
    meta: {
      title: "VibeVault — Herramientas de IA, Automatizaciones Make.com y Guías Digitales",
      description:
        "Herramientas prácticas de IA como AutoSEO, SEO Checker, plantillas de Make.com y guías digitales claras sobre SEO y proyectos online."
    },
    a11y: { skip: "Ir al contenido principal" },
    nav: { vault: "La Bóveda", books: "Libros Digitales", contact: "Contacto" },
    hero: {
      eyebrow: "Herramientas, Automatizaciones y Guías",
      title: "Herramientas de IA y automatizaciones hechas para ahorrarte horas, no para sumarte otro panel más.",
      subtitle:
        "Te damos la bienvenida a VibeVault. Todo lo que ves aquí nació como un flujo de trabajo que yo mismo necesitaba: desde revisores SEO rápidos y escenarios de Make.com hasta guías directas al grano. Explora la bóveda, elige lo que encaja contigo y vuelve al trabajo que importa.",
      ctaPrimary: "Explorar la Bóveda",
      ctaSecondary: "Ver Libros Digitales"
    },
    vault: { kicker: "Herramientas IA y Plantillas Make.com", title: "Dentro de la Bóveda" },
    filter: { all: "Todo", ai: "Herramientas IA", automation: "Make.com" },
    books: {
      kicker: "Biblioteca Digital",
      title: "Las guías que ojalá me hubieran dado al empezar.",
      lead:
        "Sin rellenos de 300 páginas ni teoría reciclada. Son libros digitales claros sobre hosting, SEO y cómo montar proyectos online prácticos, ahora reunidos en un solo lugar. Elige una portada y consigue tu copia al instante."
    },
    contact: {
      kicker: "Línea Directa",
      title: "Olvídate del formulario eterno.",
      lead:
        "A nadie le gusta llenar seis campos obligatorios sin saber si el mensaje terminó en spam. Toca la tarjeta para abrir tu correo directamente o copia la dirección en un clic. ¿Dudas sobre una plantilla de Make.com, un libro o una idea? Leo cada correo personalmente y suelo responder en uno o dos días.",
      replyTime: "Respuesta en 24–48 h",
      emailLabel: "Correo Directo",
      sendBtn: "Enviar Correo",
      copyBtn: "Copiar Dirección",
      copiedBtn: "Copiado ✓"
    },
    footer: {
      noTracking: "Creado sin cookies de rastreo.",
      privacy: "Política de Privacidad (UE/RGPD)",
      cookies: "Preferencias de Cookies"
    }
  },

  zh: {
    meta: {
      title: "VibeVault — 实用 AI 工具、Make.com 自动化与数字指南",
      description:
        "探索 VibeVault 打造的实用 AI 工具（AutoSEO、SEO Checker）、Make.com 自动化模板以及通俗易懂的建站与 SEO 电子书。"
    },
    a11y: { skip: "跳至主要内容" },
    nav: { vault: "工具库", books: "电子书", contact: "联系" },
    hero: {
      eyebrow: "工具 · 自动化 · 实战指南",
      title: "真正帮你省时间的实用 AI 工具和自动化，而不是又一个复杂的后台。",
      subtitle:
        "欢迎来到 VibeVault。这里的每一件工具，最初都是为了解决我自己的实际需求而做——从轻快的 SEO 检测器、Make.com 自动化流程到直击重点的电子指南。逛逛工具库，拿走适合你的方案，把精力留给更重要的事。",
      ctaPrimary: "探索工具库",
      ctaSecondary: "浏览电子书"
    },
    vault: { kicker: "AI 工具与 Make.com 模板", title: "工具库一览" },
    filter: { all: "全部", ai: "AI 工具", automation: "Make.com" },
    books: {
      kicker: "数字书架",
      title: "要是我刚起步时有人把这些指南递给我就好了。",
      lead:
        "没有 300 页的凑字数废话，也不炒冷饭。这些都是关于主机部署、SEO 和线上项目实操的通俗电子书，现在全部整合到了这里。点击封面即可查看或立即获取。"
    },
    contact: {
      kicker: "直连邮箱",
      title: "跳过繁琐的联系表单。",
      lead:
        "没人喜欢填完六个必填项，还要担心消息石沉大海。点击卡片直接打开邮件应用，或一键复制邮箱地址。无论你是咨询 Make.com 流程、电子书下载，还是想聊个新点子，每封邮件我都会亲自看，通常一两天内回复。",
      replyTime: "24–48 小时内回复",
      emailLabel: "直达邮箱",
      sendBtn: "发送邮件",
      copyBtn: "复制地址",
      copiedBtn: "已复制 ✓"
    },
    footer: {
      noTracking: "本站不使用任何追踪 Cookie。",
      privacy: "隐私政策 (EU/GDPR)",
      cookies: "Cookie 偏好设置"
    }
  },

  hi: {
    meta: {
      title: "VibeVault — उपयोगी AI टूल्स, Make.com ऑटोमेशन और डिजिटल गाइड्स",
      description:
        "VibeVault के व्यावहारिक AI टूल्स (AutoSEO, SEO Checker), Make.com ऑटोमेशन और SEO व ऑनलाइन बिज़नेस पर सीधी-सरल ई-बुक्स देखें।"
    },
    a11y: { skip: "मुख्य सामग्री पर जाएँ" },
    nav: { vault: "वॉल्ट", books: "डिजिटल बुक्स", contact: "संपर्क" },
    hero: {
      eyebrow: "टूल्स, ऑटोमेशन और गाइड्स",
      title: "ऐसे व्यावहारिक AI टूल्स और ऑटोमेशन जो आपके घंटे बचाएँ, उलझन न बढ़ाएँ।",
      subtitle:
        "VibeVault में आपका स्वागत है। यहाँ मौजूद हर चीज़ मेरी अपनी ज़रूरत से बनी है—तेज़ SEO चेकर और Make.com वर्कफ़्लो से लेकर सीधी-सरल डिजिटल किताबों तक। जो आपके काम आए उसे चुनें और असली काम पर ध्यान दें।",
      ctaPrimary: "वॉल्ट देखें",
      ctaSecondary: "डिजिटल बुक्स देखें"
    },
    vault: { kicker: "AI टूल्स और Make.com ब्लूप्रिंट", title: "वॉल्ट के अंदर" },
    filter: { all: "सभी", ai: "AI टूल्स", automation: "Make.com" },
    books: {
      kicker: "डिजिटल लाइब्रेरी",
      title: "वो गाइड्स जो काश शुरुआत में किसी ने मुझे दी होतीं।",
      lead:
        "कोई 300 पन्नों की बोरिंग थ्योरी नहीं। ये होस्टिंग, SEO और व्यावहारिक ऑनलाइन सेटअप पर आसान भाषा में लिखी ई-बुक्स हैं—अब सब एक ही जगह पर। किसी भी कवर को चुनें और तुरंत अपनी कॉपी लें।"
    },
    contact: {
      kicker: "सीधा संपर्क",
      title: "लंबे कॉन्टैक्ट फ़ॉर्म को छोड़िए।",
      lead:
        "छह ज़रूरी खाने भरकर यह सोचना किसी को पसंद नहीं कि मैसेज पहुँचा भी या नहीं। सीधे ईमेल ऐप खोलने के लिए कार्ड पर टैप करें, या एक क्लिक में पता कॉपी करें। Make.com ब्लूप्रिंट, ई-बुक या किसी आइडिया पर सवाल हो तो लिखें—मैं हर ईमेल खुद पढ़ता हूँ और 1–2 दिन में जवाब देता हूँ।",
      replyTime: "24–48 घंटे में जवाब",
      emailLabel: "सीधा ईमेल",
      sendBtn: "ईमेल भेजें",
      copyBtn: "पता कॉपी करें",
      copiedBtn: "कॉपी हो गया ✓"
    },
    footer: {
      noTracking: "बिना किसी ट्रैकिंग कुकी के बनाया गया।",
      privacy: "गोपनीयता नीति (EU/GDPR)",
      cookies: "कुकी सेटिंग्स"
    }
  },

  ar: {
    meta: {
      title: "VibeVault — أدوات ذكاء اصطناعي عملية وأتمتة Make.com وكتب رقمية",
      description:
        "اكتشف أدوات ذكاء اصطناعي عملية مثل AutoSEO وSEO Checker وسيناريوهات Make.com وكتباً رقمية واضحة في السيو والمشاريع الرقمية."
    },
    a11y: { skip: "انتقل إلى المحتوى الرئيسي" },
    nav: { vault: "الخزنة", books: "الكتب الرقمية", contact: "تواصل معنا" },
    hero: {
      eyebrow: "أدوات · أتمتة · أدلة عملية",
      title: "أدوات ذكاء اصطناعي وأتمتة عملية توفّر ساعاتك، لا لوحة تحكم جديدة تشتتك.",
      subtitle:
        "أهلاً بك في VibeVault. كل ما هنا بدأ كأداة أو مسار عمل احتجته بنفسي—من فاحص السيو السريع وسيناريوهات Make.com إلى الكتب الرقمية المباشرة. تصفّح الخزنة، واختر ما يناسب عملك، وعُد لما يهم حقاً.",
      ctaPrimary: "استكشف الخزنة",
      ctaSecondary: "تصفّح الكتب الرقمية"
    },
    vault: { kicker: "أدوات الذكاء الاصطناعي ومخططات Make.com", title: "داخل الخزنة" },
    filter: { all: "الكل", ai: "أدوات ذكاء اصطناعي", automation: "Make.com" },
    books: {
      kicker: "المكتبة الرقمية",
      title: "أدلة تمنيت لو أعطاني إياها أحد عند بدايتي.",
      lead:
        "بلا حشو من 300 صفحة ولا نظريات مكررة. هذه كتب رقمية بلغة واضحة حول الاستضافة والسيو وبناء المشاريع العملية—جُمعت كلها هنا في مكان واحد. اختر الغلاف واحصل على نسختك فوراً."
    },
    contact: {
      kicker: "خط مباشر",
      title: "تخطَّ نماذج التواصل المزعجة.",
      lead:
        "لا أحد يحب تعبئة ستة حقول إجبارية ثم التساؤل إن كانت الرسالة ضاعت في البريد المزعج. اضغط على البطاقة لفتح تطبيق البريد مباشرة أو انسخ العنوان بنقرة واحدة. لديك سؤال حول مخطط Make.com أو كتاب أو فكرة؟ أقرأ كل رسالة بنفسي وأرد عادةً خلال يوم أو يومين.",
      replyTime: "الرد خلال 24–48 ساعة",
      emailLabel: "البريد المباشر",
      sendBtn: "أرسل بريداً",
      copyBtn: "نسخ العنوان",
      copiedBtn: "تم النسخ ✓"
    },
    footer: {
      noTracking: "مبني دون ملفات تتبع.",
      privacy: "سياسة الخصوصية (EU/GDPR)",
      cookies: "تفضيلات ملفات الارتباط"
    }
  },

  fr: {
    meta: {
      title: "VibeVault — Outils IA Pratiques, Automatisations Make.com & Guides Numériques",
      description:
        "Découvrez des outils IA concrets comme AutoSEO, SEO Checker, des scénarios Make.com et des guides numériques clairs sur le SEO et l'hébergement."
    },
    a11y: { skip: "Aller au contenu principal" },
    nav: { vault: "Le Coffre", books: "Livres Numériques", contact: "Contact" },
    hero: {
      eyebrow: "Outils, Automatisations & Guides",
      title: "Des outils IA et automatisations pensés pour vous faire gagner des heures, pas pour ajouter un tableau de bord.",
      subtitle:
        "Bienvenue sur VibeVault. Tout ce que vous trouverez ici est né d'un besoin concret — des vérificateurs SEO rapides aux scénarios Make.com et guides pratiques sans détour. Parcourez le coffre, prenez ce qui colle à votre stack et concentrez-vous sur l'essentiel.",
      ctaPrimary: "Explorer le Coffre",
      ctaSecondary: "Voir les Livres"
    },
    vault: { kicker: "Outils IA & Scénarios Make.com", title: "Dans le Coffre" },
    filter: { all: "Tout", ai: "Outils IA", automation: "Make.com" },
    books: {
      kicker: "Bibliothèque Numérique",
      title: "Les guides que j'aurais aimé recevoir à mes débuts.",
      lead:
        "Pas de remplissage sur 300 pages ni de théorie recyclée. Ce sont des guides numériques clairs sur l'hébergement, le SEO et le lancement de projets en ligne — réunis ici au même endroit. Choisissez une couverture et téléchargez votre exemplaire."
    },
    contact: {
      kicker: "Ligne Directe",
      title: "Oubliez le formulaire interminable.",
      lead:
        "Personne n'aime remplir six champs obligatoires en se demandant si son message a fini en spam. Touchez la carte pour ouvrir votre messagerie ou copiez l'adresse en un clic. Une question sur un scénario Make.com, un livre ou une idée ? Je lis chaque e-mail moi-même et réponds généralement sous 24 à 48 h.",
      replyTime: "Réponse sous 24–48 h",
      emailLabel: "E-mail Direct",
      sendBtn: "Envoyer un E-mail",
      copyBtn: "Copier l'Adresse",
      copiedBtn: "Copié ✓"
    },
    footer: {
      noTracking: "Conçu sans cookies de suivi.",
      privacy: "Politique de Confidentialité (UE/RGPD)",
      cookies: "Préférences Cookies"
    }
  },

  pt: {
    meta: {
      title: "VibeVault — Ferramentas de IA, Automações Make.com e Guias Digitais",
      description:
        "Ferramentas práticas de IA como AutoSEO, SEO Checker, fluxos do Make.com e guias digitais diretos sobre SEO, hospedagem e negócios online."
    },
    a11y: { skip: "Ir para o conteúdo principal" },
    nav: { vault: "O Cofre", books: "Livros Digitais", contact: "Contato" },
    hero: {
      eyebrow: "Ferramentas, Automações e Guias",
      title: "Ferramentas de IA e automações feitas para poupar suas horas, não para criar mais um painel.",
      subtitle:
        "Bem-vindo ao VibeVault. Tudo por aqui começou como um fluxo que eu mesmo precisava — de verificadores de SEO rápidos e cenários no Make.com a guias digitais sem enrolação. Explore o cofre, pegue o que encaixa na sua rotina e volte ao trabalho que realmente importa.",
      ctaPrimary: "Explorar o Cofre",
      ctaSecondary: "Ver Livros Digitais"
    },
    vault: { kicker: "Ferramentas de IA e Fluxos Make.com", title: "Dentro do Cofre" },
    filter: { all: "Tudo", ai: "Ferramentas IA", automation: "Make.com" },
    books: {
      kicker: "Biblioteca Digital",
      title: "Os guias que eu queria ter recebido quando comecei.",
      lead:
        "Sem 300 páginas de enrolação nem teoria repetida. São livros digitais diretos sobre hospedagem, SEO e projetos online práticos — agora reunidos em um só lugar. Escolha uma capa e garanta sua cópia na hora."
    },
    contact: {
      kicker: "Linha Direta",
      title: "Pule o formulário travado.",
      lead:
        "Ninguém gosta de preencher seis campos obrigatórios sem saber se a mensagem caiu no spam. Toque no cartão para abrir seu app de e-mail ou copie o endereço em um clique. Dúvidas sobre um fluxo do Make.com, um livro ou uma ideia? Eu leio cada e-mail pessoalmente e respondo em um ou dois dias.",
      replyTime: "Resposta em 24–48h",
      emailLabel: "E-mail Direto",
      sendBtn: "Enviar E-mail",
      copyBtn: "Copiar Endereço",
      copiedBtn: "Copiado ✓"
    },
    footer: {
      noTracking: "Construído sem cookies de rastreamento.",
      privacy: "Política de Privacidade (UE/RGPD)",
      cookies: "Preferências de Cookies"
    }
  },

  de: {
    meta: {
      title: "VibeVault — Praktische KI-Tools, Make.com-Automationen & Digitale Guides",
      description:
        "Entdecke praktische KI-Tools wie AutoSEO, SEO Checker, Make.com-Blueprints und verständliche E-Books rund um SEO, Hosting und Online-Projekte."
    },
    a11y: { skip: "Zum Hauptinhalt springen" },
    nav: { vault: "Der Vault", books: "E-Books", contact: "Kontakt" },
    hero: {
      eyebrow: "Tools, Automationen & Guides",
      title: "Praktische KI-Tools und Automationen, die dir Stunden sparen – kein weiteres Dashboard.",
      subtitle:
        "Willkommen bei VibeVault. Alles hier entstand aus Workflows, die ich selbst gebraucht habe – von schnellen SEO-Checkern und Make.com-Szenarien bis hin zu klaren digitalen Guides. Stöbere durch den Vault, schnapp dir was passt und konzentriere dich auf die eigentliche Arbeit.",
      ctaPrimary: "Vault entdecken",
      ctaSecondary: "E-Books ansehen"
    },
    vault: { kicker: "KI-Tools & Make.com-Blueprints", title: "Im Vault" },
    filter: { all: "Alle", ai: "KI-Tools", automation: "Make.com" },
    books: {
      kicker: "Digitale Bibliothek",
      title: "Guides, die mir am Anfang viel Zeit erspart hätten.",
      lead:
        "Keine 300 Seiten Fülltext und keine aufgewärmte Theorie. Klare, praxisnahe E-Books zu Hosting, SEO und Online-Projekten – jetzt gesammelt an einem Ort. Wähle ein Cover und hol dir dein Exemplar direkt."
    },
    contact: {
      kicker: "Direkter Draht",
      title: "Kein schwerfälliges Kontaktformular.",
      lead:
        "Niemand füllt gern sechs Pflichtfelder aus, nur um sich zu fragen, ob die Nachricht im Spam gelandet ist. Tippe auf die Karte für deine Mail-App oder kopiere die Adresse mit einem Klick. Fragen zu einem Make.com-Blueprint, einem E-Book oder einer Idee? Ich lese jede Mail selbst und antworte meist in ein bis zwei Tagen.",
      replyTime: "Antwort in 24–48 Std.",
      emailLabel: "Direkte E-Mail",
      sendBtn: "E-Mail senden",
      copyBtn: "Adresse kopieren",
      copiedBtn: "Kopiert ✓"
    },
    footer: {
      noTracking: "Ohne Tracking-Cookies gebaut.",
      privacy: "Datenschutz (EU/DSGVO)",
      cookies: "Cookie-Einstellungen"
    }
  },

  ja: {
    meta: {
      title: "VibeVault — 実用的なAIツール・Make.com自動化・デジタルガイド",
      description:
        "AutoSEOやSEO Checkerなどの実用AIツール、Make.com自動化テンプレート、SEOとサイト運営のわかりやすいデジタル書籍をまとめました。"
    },
    a11y: { skip: "メインコンテンツへ移動" },
    nav: { vault: "ツール庫", books: "デジタル書籍", contact: "お問い合わせ" },
    hero: {
      eyebrow: "ツール・自動化・実践ガイド",
      title: "管理画面を増やすのではなく、作業時間をしっかり削るための実用AIツールと自動化。",
      subtitle:
        "VibeVaultへようこそ。ここにあるものはすべて、私自身の作業を楽にするために作った仕組みから生まれました。手軽なSEOチェッカーやMake.comのシナリオ、要点を絞ったデジタル書籍まで、合うものを選んで本来の仕事に集中してください。",
      ctaPrimary: "ツール庫を見る",
      ctaSecondary: "デジタル書籍を見る"
    },
    vault: { kicker: "AIツール & Make.comテンプレート", title: "ツール庫の中身" },
    filter: { all: "すべて", ai: "AIツール", automation: "Make.com" },
    books: {
      kicker: "デジタル書棚",
      title: "始めたばかりの頃に誰かから渡してほしかったガイド。",
      lead:
        "300ページの水増しや使い回しの理論はありません。ホスティング、SEO、実践的なオンライン立ち上げを平易な言葉でまとめたデジタル書籍を1か所に集めました。表紙を選んで今すぐ手に入れられます。"
    },
    contact: {
      kicker: "ダイレクト連絡",
      title: "面倒なお問い合わせフォームは省略。",
      lead:
        "必須項目を6つも入力して、届いたかどうか不安になるのは誰でも嫌なものです。カードをタップしてメールアプリを直接開くか、ワンクリックでアドレスをコピーしてください。Make.comテンプレートや書籍、アイデアのご相談はすべて自分で目を通し、通常1〜2日以内に返信します。",
      replyTime: "24〜48時間以内に返信",
      emailLabel: "直通メールアドレス",
      sendBtn: "メールを送る",
      copyBtn: "アドレスをコピー",
      copiedBtn: "コピーしました ✓"
    },
    footer: {
      noTracking: "トラッキングCookie不使用で設計。",
      privacy: "プライバシーポリシー (EU/GDPR)",
      cookies: "Cookie設定"
    }
  },

  bg: {
    meta: {
      title: "VibeVault — Практични AI инструменти, Make.com автоматизации и дигитални книги",
      description:
        "Открийте практични AI инструменти като AutoSEO, SEO Checker, Make.com автоматизации и ясни дигитални ръководства за SEO и онлайн проекти."
    },
    a11y: { skip: "Към основното съдържание" },
    nav: { vault: "Инструменти", books: "Дигитални книги", contact: "Контакт" },
    hero: {
      eyebrow: "Инструменти, автоматизации и наръчници",
      title: "Практични AI инструменти и автоматизации, които пестят часове — не още едно сложно табло.",
      subtitle:
        "Добре дошли във VibeVault. Всичко тук започна като работен процес, от който сам имах нужда — от бързи SEO проверки и Make.com сценарии до ясни дигитални книги без излишна вода. Разгледайте каталога, вземете нужното и се върнете към важната работа.",
      ctaPrimary: "Разгледай каталога",
      ctaSecondary: "Виж дигиталните книги"
    },
    vault: { kicker: "AI инструменти и Make.com шаблони", title: "Вътре във VibeVault" },
    filter: { all: "Всички", ai: "AI инструменти", automation: "Make.com" },
    books: {
      kicker: "Дигитална библиотека",
      title: "Наръчниците, които ми се искаше някой да ми беше дал в началото.",
      lead:
        "Без 300 страници пълнеж и преписана теория. Това са практични дигитални книги за хостинг, SEO и стартиране на онлайн проекти — събрани на едно място. Изберете корица и вземете своето копие веднага."
    },
    contact: {
      kicker: "Директна връзка",
      title: "Прескочете досадната контактна форма.",
      lead:
        "Никой не обича да попълва шест задължителни полета и да се чуди дали съобщението не е отишло в спама. Натиснете картата, за да отворите имейла си директно, или копирайте адреса с един клик. Въпрос за Make.com сценарий, книга или идея? Чета всяко писмо лично и обикновено отговарям до ден-два.",
      replyTime: "Отговор до 24–48 ч.",
      emailLabel: "Директен имейл",
      sendBtn: "Изпрати имейл",
      copyBtn: "Копирай адреса",
      copiedBtn: "Копирано ✓"
    },
    footer: {
      noTracking: "Създаден без проследяващи бисквитки.",
      privacy: "Политика за поверителност (ЕС/GDPR)",
      cookies: "Настройки за бисквитки"
    }
  }
};

/**
 * Localized copy for product cards & books keyed by product ID from data/products.js.
 * Any custom translation you add directly inside data/products.js takes priority.
 */
export const PRODUCT_TRANSLATIONS = {
  autoseo: {
    es: { title: "AutoSEO", description: "Redacta, optimiza y publica artículos SEO directo en WordPress, pensados para posicionar en Google y ChatGPT sin pagar agencias.", cta: "Abrir AutoSEO" },
    zh: { title: "AutoSEO", description: "自动撰写、优化并发布 SEO 文章至 WordPress，助力网站在 Google 与 ChatGPT 中获得曝光，省去高昂代理费。", cta: "打开 AutoSEO" },
    hi: { title: "AutoSEO", description: "WordPress के लिए SEO लेख लिखता, ऑप्टिमाइज़ करता और पब्लिश करता है—Google और ChatGPT दोनों पर रैंक करने के लिए तैयार।", cta: "AutoSEO खोलें" },
    ar: { title: "AutoSEO", description: "يكتب ويحسّن وينشر مقالات السيو مباشرة على ووردبريس للظهور في Google وChatGPT دون تكاليف الوكالات.", cta: "افتح AutoSEO" },
    fr: { title: "AutoSEO", description: "Rédige, optimise et publie vos articles SEO sur WordPress pour vous positionner sur Google et ChatGPT sans frais d'agence.", cta: "Ouvrir AutoSEO" },
    pt: { title: "AutoSEO", description: "Escreve, otimiza e publica artigos de SEO direto no WordPress para ranquear no Google e no ChatGPT sem mensalidades de agência.", cta: "Abrir AutoSEO" },
    de: { title: "AutoSEO", description: "Schreibt, optimiert und veröffentlicht SEO-Artikel direkt in WordPress – gebaut für Sichtbarkeit bei Google und ChatGPT ohne Agenturkosten.", cta: "AutoSEO öffnen" },
    ja: { title: "AutoSEO", description: "GoogleとChatGPTの両方で見つかるSEO記事を作成・最適化し、WordPressへ自動公開します。", cta: "AutoSEOを開く" },
    bg: { title: "AutoSEO", description: "Пише, оптимизира и публикува SEO статии директно в WordPress — създадено да класира сайта ви в Google и ChatGPT без агенции.", cta: "Отвори AutoSEO" }
  },
  "seo-checker": {
    es: { title: "SEO Checker", description: "Detecta etiquetas rotas, metadatos pobres y mejoras rápidas en segundos antes de publicar.", cta: "Analizar ahora" },
    zh: { title: "SEO Checker", description: "发布前几秒内快速查出缺失标签、薄弱元数据和页面 SEO 改进点。", cta: "立即检测" },
    hi: { title: "SEO Checker", description: "पब्लिश करने से पहले सेकंडों में टूटे टैग, कमजोर मेटाडेटा और आसान ऑन-पेज सुधार पकड़ें।", cta: "चेक चलाएँ" },
    ar: { title: "SEO Checker", description: "اكتشف الوسوم المكسورة والبيانات الوصفية الضعيفة وتحسينات الصفحة السريعة في ثوانٍ قبل النشر.", cta: "ابدأ الفحص" },
    fr: { title: "SEO Checker", description: "Repérez les balises manquantes, métadonnées faibles et gains SEO rapides en quelques secondes avant de publier.", cta: "Lancer un audit" },
    pt: { title: "SEO Checker", description: "Encontre tags quebradas, metadados fracos e ganhos rápidos de SEO em segundos antes de publicar.", cta: "Fazer análise" },
    de: { title: "SEO Checker", description: "Finde kaputte Tags, dünne Metadaten und schnelle On-Page-Verbesserungen in Sekunden vor dem Veröffentlichen.", cta: "Prüfung starten" },
    ja: { title: "SEO Checker", description: "公開前にメタデータ不足やタグのミス、すぐ直せるSEO改善点を数秒でチェック。", cta: "チェックする" },
    bg: { title: "SEO Checker", description: "Открийте липсващи тагове, слаби мета данни и бързи on-page подобрения за секунди преди публикуване.", cta: "Провери сега" }
  },
  "ai-hub": {
    es: { title: "Herramientas IA VibeVault", description: "Una colección creciente de utilidades IA enfocadas en agilizar redacción, planificación e investigación repetitiva.", cta: "Abrir herramientas" },
    zh: { title: "VibeVault AI 工具箱", description: "持续更新的小巧实用 AI 助手集合，帮你处理日常写作、规划与资料调研。", cta: "启动工具" },
    hi: { title: "VibeVault AI टूल्स", description: "रोज़मर्रा के लेखन, प्लानिंग और रिसर्च को आसान बनाने वाले छोटे और सटीक AI टूल्स का संग्रह।", cta: "टूल्स खोलें" },
    ar: { title: "أدوات VibeVault للذكاء الاصطناعي", description: "مجموعة متنامية من الأدوات الصغيرة المركّزة لتسريع الكتابة والتخطيط والبحث اليومي.", cta: "تشغيل الأدوات" },
    fr: { title: "Outils IA VibeVault", description: "Une collection grandissante de petits outils IA ciblés pour accélérer la rédaction, la planification et la recherche.", cta: "Lancer les outils" },
    pt: { title: "Ferramentas IA VibeVault", description: "Uma prateleira crescente de assistentes de IA focados em agilizar escrita, planejamento e pesquisa.", cta: "Abrir ferramentas" },
    de: { title: "VibeVault KI-Tools", description: "Eine wachsende Sammlung fokussierter KI-Helfer für wiederkehrende Schreib-, Planungs- und Rechercheaufgaben.", cta: "Tools starten" },
    ja: { title: "VibeVault AIツール集", description: "日々の執筆・企画・リサーチの繰り返し作業を軽くする、小型で実用的なAIツール群。", cta: "ツールを開く" },
    bg: { title: "VibeVault AI инструменти", description: "Растяща колекция от малки, фокусирани AI помощници за писане, планиране и проучване.", cta: "Отвори инструментите" }
  },
  "make-blueprint-starter": {
    es: { title: "Plantillas Make.com a medida", description: "Escenarios listos para usar en Make.com para publicación de contenidos, leads y tareas diarias.", cta: "Pedir un flujo" },
    zh: { title: "Make.com 自动化模板", description: "即插即用的 Make.com 场景，覆盖内容发布、线索分流与日常运营。", cta: "预约定制流程" },
    hi: { title: "कस्टम Make.com ब्लूप्रिंट", description: "कंटेंट पब्लिशिंग, लीड रूटिंग और रोज़ के कामों के लिए तैयार Make.com ऑटोमेशन।", cta: "वर्कफ़्लो माँगें" },
    ar: { title: "مخططات Make.com جاهزة", description: "سيناريوهات Make.com جاهزة للتشغيل لنشر المحتوى وتوجيه العملاء المحتملين وأتمتة المهام اليومية.", cta: "اطلب مسار عمل" },
    fr: { title: "Scénarios Make.com sur mesure", description: "Des scénarios Make.com prêts à l'emploi pour la publication, les leads et vos opérations quotidiennes.", cta: "Demander un flux" },
    pt: { title: "Fluxos Make.com prontos", description: "Cenários plug-and-play no Make.com para publicação de conteúdo, leads e operações diárias.", cta: "Pedir um fluxo" },
    de: { title: "Make.com-Blueprints", description: "Sofort einsatzbereite Make.com-Szenarien für Content-Publishing, Leads und tägliche Abläufe.", cta: "Workflow anfragen" },
    ja: { title: "Make.com 自動化テンプレート", description: "記事公開、リード振り分け、日々の定型業務をつなぐ即戦力のMake.comシナリオ。", cta: "ワークフローを相談" },
    bg: { title: "Make.com автоматизации", description: "Готови Make.com сценарии за публикуване на съдържание, обработка на запитвания и ежедневни задачи.", cta: "Заяви сценарий" }
  },
  "book-attraction-market": {
    es: { title: "Attraction Market", subtitle: "Atrae compradores de forma natural", description: "Olvida el spam en frío. Aprende a crear contenido, ofertas y posicionamiento que traen clientes listos para comprar.", cta: "Obtener guía" },
    zh: { title: "Attraction Market", subtitle: "自然吸引精准买家", description: "告别生硬冷推销。用内容、产品定位与价值主张，让真正有需求的客户主动找上门。", cta: "获取指南" },
    hi: { title: "Attraction Market", subtitle: "सही ग्राहकों को स्वाभाविक रूप से खींचें", description: "कोल्ड पिचिंग छोड़ें। ऐसा कंटेंट और ऑफ़र बनाना सीखें जो तैयार ग्राहकों को सीधे आपकी साइट तक लाए।", cta: "गाइड लें" },
    ar: { title: "Attraction Market", subtitle: "اجذب المشترين المناسبين بشكل طبيعي", description: "تخلَّ عن الرسائل العشوائية الباردة وتعلّم بناء محتوى وعروض تجذب العملاء المستعدين للشراء مباشرة.", cta: "احصل على الدليل" },
    fr: { title: "Attraction Market", subtitle: "Attirez les bons clients naturellement", description: "Fini la prospection à froid insistante : bâtissez un contenu et des offres qui attirent des acheteurs déjà convaincus.", cta: "Obtenir le guide" },
    pt: { title: "Attraction Market", subtitle: "Atraia os compradores certos naturalmente", description: "Deixe as mensagens frias de lado e crie conteúdo e ofertas que trazem clientes prontos para comprar.", cta: "Baixar guia" },
    de: { title: "Attraction Market", subtitle: "Passende Käufer organisch anziehen", description: "Schluss mit kaltem Spam: Baue Inhalte und Angebote, die kaufbereite Kunden direkt auf deine Seite bringen.", cta: "Guide holen" },
    ja: { title: "Attraction Market", subtitle: "理想の顧客を自然に引き寄せる", description: "強引な営業DMは卒業。購入意欲のある読者が自然と集まるコンテンツとオファー設計を解説。", cta: "ガイドを入手" },
    bg: { title: "Attraction Market", subtitle: "Привличайте правилните клиенти естествено", description: "Забравете студените съобщения. Научете как да създавате съдържание и оферти, които водят готови купувачи.", cta: "Вземи книгата" }
  },
  "book-side-hustle-stack": {
    es: { title: "Side Hustle Stack", subtitle: "Herramientas y hábitos que sí funcionan", description: "Un plan realista para lanzar un proyecto online en tardes y fines de semana con el stack y hosting adecuados.", cta: "Obtener guía" },
    zh: { title: "Side Hustle Stack", subtitle: "真正能落地的副业工具与习惯", description: "利用下班和周末时间启动轻量化线上项目的实战手册，涵盖工具栈、主机搭建与高效节奏。", cta: "获取指南" },
    hi: { title: "Side Hustle Stack", subtitle: "काम आने वाले टूल्स और आदतें", description: "शाम और वीकेंड में ऑनलाइन प्रोजेक्ट शुरू करने की व्यावहारिक योजना—सही टूल्स, होस्टिंग और समय बचाने के तरीके।", cta: "गाइड लें" },
    ar: { title: "Side Hustle Stack", subtitle: "الأدوات والعادات التي تنجز فعلاً", description: "خطة واقعية لإطلاق مشروع جانبي في المساء وعطلات نهاية الأسبوع باستخدام الأدوات والاستضافة المناسبة.", cta: "احصل على الدليل" },
    fr: { title: "Side Hustle Stack", subtitle: "Outils et habitudes pour vraiment lancer", description: "Un plan réaliste pour bâtir un projet en ligne le soir et le week-end avec la bonne stack et le bon hébergement.", cta: "Obtenir le guide" },
    pt: { title: "Side Hustle Stack", subtitle: "Ferramentas e hábitos que realmente entregam", description: "Um roteiro realista para tirar seu projeto online do papel à noite e nos fins de semana com o stack certo.", cta: "Baixar guia" },
    de: { title: "Side Hustle Stack", subtitle: "Tools & Routinen, die wirklich liefern", description: "Ein realistischer Leitfaden für Nebenprojekte am Abend und Wochenende – inkl. Software-Stack und Hosting.", cta: "Guide holen" },
    ja: { title: "Side Hustle Stack", subtitle: "本当に形になるツールと習慣", description: "平日夜や週末だけでオンライン事業を立ち上げるための現実的なツール構成と時短ルーティン。", cta: "ガイドを入手" },
    bg: { title: "Side Hustle Stack", subtitle: "Инструменти и навици за реални резултати", description: "Реалистичен план за стартиране на онлайн проект вечер и през уикендите с правилния софтуер и хостинг.", cta: "Вземи книгата" }
  },
  "book-niche-research": {
    es: { title: "Niche Research", subtitle: "Valida la demanda antes de construir", description: "Deja de adivinar. Un método paso a paso para comprobar demanda de búsqueda, evaluar competencia y elegir nichos rentables.", cta: "Obtener guía" },
    zh: { title: "Niche Research", subtitle: "动手之前先验证真实需求", description: "别再盲猜市场。一步步验证搜索需求、识别薄弱竞争对手，挑出真正能变现的细分领域。", cta: "获取指南" },
    hi: { title: "Niche Research", subtitle: "बनाने से पहले माँग की जाँच करें", description: "अंदाज़ा लगाना बंद करें। सर्च डिमांड परखने, कमज़ोर प्रतिस्पर्धा खोजने और लाभदायक निश चुनने का आसान तरीका।", cta: "गाइड लें" },
    ar: { title: "Niche Research", subtitle: "اكتشف الطلب قبل أن تبدأ البناء", description: "توقّف عن التخمين وتعلّم طريقة واضحة خطوة بخطوة للتحقق من طلب البحث واختيار مجالات مربحة.", cta: "احصل على الدليل" },
    fr: { title: "Niche Research", subtitle: "Validez la demande avant de créer", description: "Arrêtez de deviner : une méthode reproductible pour vérifier la demande, repérer les failles concurrentes et choisir une niche rentable.", cta: "Obtenir le guide" },
    pt: { title: "Niche Research", subtitle: "Encontre demanda antes de construir", description: "Pare de chutar o que vende. Um passo a passo repetível para validar buscas, analisar concorrentes e escolher nichos lucrativos.", cta: "Baixar guia" },
    de: { title: "Niche Research", subtitle: "Nachfrage prüfen, bevor du baust", description: "Schluss mit Raten: Ein wiederholbarer Weg, Suchnachfrage zu prüfen, schwache Konkurrenz zu erkennen und profitable Nischen zu wählen.", cta: "Guide holen" },
    ja: { title: "Niche Research", subtitle: "作る前に需要を見極める", description: "勘に頼らないニッチ選定。検索需要の検証から競合の弱点の見つけ方まで手順を追って解説。", cta: "ガイドを入手" },
    bg: { title: "Niche Research", subtitle: "Открийте търсенето преди да градите", description: "Спрете да гадаете. Практичен метод стъпка по стъпка за проверка на търсенето, конкуренцията и печеливши ниши.", cta: "Вземи книгата" }
  },
  "book-business-startup-kit": {
    es: { title: "Business Startup Kit", subtitle: "De una idea a una tienda en marcha", description: "Todo lo esencial para pasar de cero a un negocio online funcionando: dominios, hosting rápido, SEO básico y enlaces de pago.", cta: "Obtener el kit" },
    zh: { title: "Business Startup Kit", subtitle: "从初步想法到上线营业", description: "从零搭建可运转线上业务的完整起步包：域名、高速主机、SEO 基础、收款链接与上线清单。", cta: "获取起步包" },
    hi: { title: "Business Startup Kit", subtitle: "कच्चे आइडिया से लाइव स्टोर तक", description: "खाली पेज से चलते ऑनलाइन बिज़नेस तक सब कुछ—डोमेन, तेज़ होस्टिंग, SEO बेसिक्स, पेमेंट लिंक और लॉन्च चेकलिस्ट।", cta: "किट लें" },
    ar: { title: "Business Startup Kit", subtitle: "من فكرة أولية إلى متجر جاهز للعمل", description: "كل ما تحتاجه للانتقال من صفحة فارغة إلى مشروع رقمي عامل: النطاق، الاستضافة السريعة، أساسيات السيو، وروابط الدفع.", cta: "احصل على الحزمة" },
    fr: { title: "Business Startup Kit", subtitle: "De l'idée brute à la boutique en ligne", description: "Tout pour passer d'une page blanche à un business en ligne opérationnel : domaine, hébergement rapide, bases SEO et liens de paiement.", cta: "Obtenir le kit" },
    pt: { title: "Business Startup Kit", subtitle: "Da ideia inicial à loja no ar", description: "Tudo o que você precisa para sair do zero: domínio, hospedagem rápida, SEO básico, links de pagamento e checklist de lançamento.", cta: "Garantir o kit" },
    de: { title: "Business Startup Kit", subtitle: "Von der ersten Idee zum Live-Shop", description: "Alles vom leeren Blatt bis zum laufenden Online-Geschäft: Domain, schnelles Hosting, SEO-Basics, Zahlungslinks und Launch-Checkliste.", cta: "Kit sichern" },
    ja: { title: "Business Startup Kit", subtitle: "アイデアから公開ストアまで一気に", description: "ドメイン、高速ホスティング、SEO基礎、決済リンク、公開チェックリストまで立ち上げに必要なすべてを網羅。", cta: "キットを入手" },
    bg: { title: "Business Startup Kit", subtitle: "От сурова идея до работещ онлайн бизнес", description: "Всичко нужно от празен лист до реален сайт: домейн, бърз хостинг, основи на SEO, линкове за плащане и списък за старт.", cta: "Вземи комплекта" }
  }
};
