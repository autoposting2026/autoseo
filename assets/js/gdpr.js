/**
 * ============================================================================
 * VIBEVAULT STEP 5 — EU/GDPR Consent Manager & Interactive Privacy Policy
 * File: assets/js/gdpr.js
 * Data Controller: vibevaultco · Bulgaria (EU)
 * ============================================================================
 */

const CONSENT_KEY = "vv_consent_v1";
const CONSENT_TTL_DAYS = 180;

function getControllerEmail() {
  const user = String.fromCharCode(111, 102, 102, 105, 99, 101, 46, 108, 108, 116, 100);
  const domain = String.fromCharCode(103, 109, 97, 105, 108, 46, 99, 111, 109);
  return `${user}@${domain}`;
}

const GDPR_UI = {
  en: {
    bannerTitle: "Your privacy, zero trackers",
    bannerText:
      "VibeVault does not run advertising or tracking scripts. We only use strictly necessary browser storage if you save a language or dismiss this notice.",
    btnEssential: "Essential Only",
    btnAccept: "Accept All",
    btnCustomize: "Preferences",
    btnPolicy: "Privacy Policy",
    prefsTitle: "Cookie & Storage Preferences",
    prefsLead:
      "Manage how VibeVault uses local browser storage. Changes apply immediately and can be updated anytime from the footer.",
    catEssentialTitle: "Strictly Necessary Storage",
    catEssentialDesc:
      "Stores your consent decision and optional language selection locally on your device. Always active.",
    catAnalyticsTitle: "Optional Analytics (Currently Inactive)",
    catAnalyticsDesc:
      "We do not load any analytics scripts right now. Leaving this off ensures future tools stay blocked unless you opt in.",
    badgeAlwaysOn: "Always On",
    btnSavePrefs: "Save Preferences",
    modalTitle: "Privacy Policy (EU / GDPR)",
    modalSubtitle: "Data Controller: vibevaultco · Bulgaria (European Union)",
    closeLabel: "Close dialog",
    tabs: {
      overview: "Plain Summary",
      data: "Hosting & Storage",
      thirdParty: "Stripe & Links",
      rights: "Your EU Rights"
    }
  },
  bg: {
    bannerTitle: "Поверителност без проследяване",
    bannerText:
      "VibeVault не използва рекламни или проследяващи скриптове. Използваме само строго необходимо локално съхранение за избрания език и вашето съгласие.",
    btnEssential: "Само необходими",
    btnAccept: "Приеми всички",
    btnCustomize: "Настройки",
    btnPolicy: "Политика за поверителност",
    prefsTitle: "Настройки за бисквитки и съхранение",
    prefsLead:
      "Управлявайте локалното съхранение във VibeVault. Промените влизат в сила веднага и могат да се обновят по всяко време от футъра.",
    catEssentialTitle: "Строго необходимо съхранение",
    catEssentialDesc:
      "Запазва решението ви за съгласие и ръчно избрания език локално на вашето устройство. Винаги активно.",
    catAnalyticsTitle: "Анализи по избор (неактивни)",
    catAnalyticsDesc:
      "В момента сайтът не зарежда аналитични скриптове. Изключената опция гарантира, че бъдещи инструменти остават блокирани без изрично съгласие.",
    badgeAlwaysOn: "Винаги активно",
    btnSavePrefs: "Запази настройките",
    modalTitle: "Политика за поверителност (ЕС / GDPR)",
    modalSubtitle: "Администратор на данни: vibevaultco · България (ЕС)",
    closeLabel: "Затвори прозореца",
    tabs: {
      overview: "Накратко",
      data: "Хостинг и данни",
      thirdParty: "Stripe и връзки",
      rights: "Вашите права"
    }
  },
  es: {
    bannerTitle: "Tu privacidad, cero rastreadores",
    bannerText:
      "VibeVault no ejecuta scripts de publicidad ni rastreo. Solo usamos almacenamiento local esencial si guardas un idioma o cierras este aviso.",
    btnEssential: "Solo esenciales",
    btnAccept: "Aceptar todo",
    btnCustomize: "Preferencias",
    btnPolicy: "Privacidad",
    prefsTitle: "Preferencias de Cookies y Almacenamiento",
    prefsLead: "Controla el almacenamiento local de VibeVault en cualquier momento.",
    catEssentialTitle: "Almacenamiento estrictamente necesario",
    catEssentialDesc: "Guarda tu elección de consentimiento y el idioma seleccionado manualmente.",
    catAnalyticsTitle: "Analítica opcional (inactiva actualmente)",
    catAnalyticsDesc: "Actualmente no cargamos scripts de analítica. Si queda desactivado, cualquier script futuro permanecerá bloqueado.",
    badgeAlwaysOn: "Siempre activo",
    btnSavePrefs: "Guardar preferencias",
    modalTitle: "Política de Privacidad (UE / RGPD)",
    modalSubtitle: "Responsable: vibevaultco · Bulgaria (Unión Europea)",
    closeLabel: "Cerrar"
  },
  de: {
    bannerTitle: "Datenschutz ohne Tracking",
    bannerText:
      "VibeVault lädt keine Werbe- oder Tracking-Skripte. Lokaler Speicher wird nur für deine Sprachwahl und diese Einstellung genutzt.",
    btnEssential: "Nur Notwendige",
    btnAccept: "Alle akzeptieren",
    btnCustomize: "Einstellungen",
    btnPolicy: "Datenschutz",
    prefsTitle: "Cookie- & Speicher-Einstellungen",
    prefsLead: "Verwalte die lokale Speicherung von VibeVault jederzeit neu.",
    catEssentialTitle: "Technisch notwendig",
    catEssentialDesc: "Speichert deine Einwilligung und deine manuell gewählte Sprache lokal im Browser.",
    catAnalyticsTitle: "Optionale Analyse (derzeit inaktiv)",
    catAnalyticsDesc: "Aktuell sind keine Analyse-Skripte aktiv. Ausgeschaltet bleiben auch künftige Skripte blockiert.",
    badgeAlwaysOn: "Immer aktiv",
    btnSavePrefs: "Auswahl speichern",
    modalTitle: "Datenschutzerklärung (EU / DSGVO)",
    modalSubtitle: "Verantwortlicher: vibevaultco · Bulgarien (EU)",
    closeLabel: "Schließen"
  },
  fr: {
    bannerTitle: "Vie privée, zéro traceur",
    bannerText:
      "VibeVault n'utilise aucun script publicitaire ni traceur. Seul le stockage local essentiel est utilisé pour votre langue et votre choix.",
    btnEssential: "Essentiels uniquement",
    btnAccept: "Tout accepter",
    btnCustomize: "Préférences",
    btnPolicy: "Confidentialité",
    prefsTitle: "Préférences de Cookies et Stockage",
    prefsLead: "Modifiez vos choix de stockage local à tout moment.",
    catEssentialTitle: "Stockage strictement nécessaire",
    catEssentialDesc: "Enregistre votre consentement et la langue choisie manuellement.",
    catAnalyticsTitle: "Mesure d'audience (actuellement inactive)",
    catAnalyticsDesc: "Aucun script d'analyse n'est chargé actuellement.",
    badgeAlwaysOn: "Toujours actif",
    btnSavePrefs: "Enregistrer",
    modalTitle: "Politique de Confidentialité (UE / RGPD)",
    modalSubtitle: "Responsable : vibevaultco · Bulgarie (Union européenne)",
    closeLabel: "Fermer"
  },
  pt: {
    bannerTitle: "Privacidade sem rastreadores",
    bannerText:
      "O VibeVault não usa scripts de anúncios nem rastreamento. Apenas armazenamento local essencial para idioma e consentimento.",
    btnEssential: "Apenas essenciais",
    btnAccept: "Aceitar tudo",
    btnCustomize: "Preferências",
    btnPolicy: "Privacidade",
    prefsTitle: "Preferências de Cookies e Armazenamento",
    prefsLead: "Gerencie como o VibeVault usa o armazenamento local do navegador.",
    catEssentialTitle: "Armazenamento estritamente necessário",
    catEssentialDesc: "Salva sua escolha de consentimento e o idioma escolhido manualmente.",
    catAnalyticsTitle: "Análise opcional (atualmente inativa)",
    catAnalyticsDesc: "Nenhum script de análise está ativo no momento.",
    badgeAlwaysOn: "Sempre ativo",
    btnSavePrefs: "Salvar preferências",
    modalTitle: "Política de Privacidade (UE / RGPD)",
    modalSubtitle: "Controlador: vibevaultco · Bulgária (União Europeia)",
    closeLabel: "Fechar"
  },
  zh: {
    bannerTitle: "尊重隐私，零追踪脚本",
    bannerText:
      "VibeVault 不加载任何广告或追踪脚本，仅在您手动切换语言或保存偏好时使用必要的本地存储。",
    btnEssential: "仅必要项",
    btnAccept: "全部接受",
    btnCustomize: "偏好设置",
    btnPolicy: "隐私政策",
    prefsTitle: "Cookie 与存储偏好",
    prefsLead: "您可以随时在页脚更改本地存储偏好。",
    catEssentialTitle: "严格必要的本地存储",
    catEssentialDesc: "在您的设备上保存同意状态与手动选择的语言。",
    catAnalyticsTitle: "可选统计分析（当前未启用）",
    catAnalyticsDesc: "本站目前未加载任何统计脚本。",
    badgeAlwaysOn: "始终开启",
    btnSavePrefs: "保存设置",
    modalTitle: "隐私政策 (EU / GDPR)",
    modalSubtitle: "数据控制者：vibevaultco · 保加利亚（欧盟）",
    closeLabel: "关闭"
  },
  hi: {
    bannerTitle: "आपकी गोपनीयता, कोई ट्रैकर नहीं",
    bannerText:
      "VibeVault कोई विज्ञापन या ट्रैकिंग स्क्रिप्ट नहीं चलाता। केवल भाषा और सहमति सहेजने के लिए आवश्यक लोकल स्टोरेज का उपयोग होता है।",
    btnEssential: "केवल आवश्यक",
    btnAccept: "सभी स्वीकार करें",
    btnCustomize: "सेटिंग्स",
    btnPolicy: "गोपनीयता नीति",
    prefsTitle: "कुकी और स्टोरेज प्राथमिकताएँ",
    prefsLead: "आप फ़ुटर से कभी भी अपनी पसंद बदल सकते हैं।",
    catEssentialTitle: "अत्यंत आवश्यक स्टोरेज",
    catEssentialDesc: "आपकी सहमति और चुनी गई भाषा को ब्राउज़र में सहेजता है।",
    catAnalyticsTitle: "वैकल्पिक एनालिटिक्स (वर्तमान में निष्क्रिय)",
    catAnalyticsDesc: "अभी कोई एनालिटिक्स स्क्रिप्ट लोड नहीं होती।",
    badgeAlwaysOn: "हमेशा चालू",
    btnSavePrefs: "प्राथमिकताएँ सहेजें",
    modalTitle: "गोपनीयता नीति (EU / GDPR)",
    modalSubtitle: "डेटा नियंत्रक: vibevaultco · बुल्गारिया (EU)",
    closeLabel: "बंद करें"
  },
  ar: {
    bannerTitle: "خصوصيتك أولاً، دون أي تتبع",
    bannerText:
      "لا يستخدم VibeVault أي نصوص إعلانية أو ملفات تتبع. نستخدم التخزين المحلي الضروري فقط لحفظ اللغة المختارة وتفضيل الموافقة.",
    btnEssential: "الضرورية فقط",
    btnAccept: "قبول الكل",
    btnCustomize: "التفضيلات",
    btnPolicy: "سياسة الخصوصية",
    prefsTitle: "تفضيلات ملفات الارتباط والتخزين",
    prefsLead: "يمكنك تعديل اختيارك في أي وقت من أسفل الصفحة.",
    catEssentialTitle: "التخزين الضروري",
    catEssentialDesc: "يحفظ اختيارك للموافقة واللغة المختارة يدوياً على جهازك.",
    catAnalyticsTitle: "التحليلات الاختيارية (غير مفعّلة حالياً)",
    catAnalyticsDesc: "لا يتم تحميل أي نصوص تحليلات في الوقت الحالي.",
    badgeAlwaysOn: "مفعّل دائماً",
    btnSavePrefs: "حفظ التفضيلات",
    modalTitle: "سياسة الخصوصية (EU / GDPR)",
    modalSubtitle: "مسؤول البيانات: vibevaultco · بلغاريا (الاتحاد الأوروبي)",
    closeLabel: "إغلاق"
  },
  ja: {
    bannerTitle: "プライバシー重視・トラッカー不使用",
    bannerText:
      "VibeVaultは広告や追跡スクリプトを一切使用しません。手動で選んだ言語と同意状態の保存にのみ最小限のローカルストレージを使用します。",
    btnEssential: "必須のみ",
    btnAccept: "すべて許可",
    btnCustomize: "設定",
    btnPolicy: "プライバシーポリシー",
    prefsTitle: "Cookie・ストレージ設定",
    prefsLead: "フッターからいつでも設定を変更できます。",
    catEssentialTitle: "必須ストレージ",
    catEssentialDesc: "同意状態と手動選択した言語を端末内に保存します。",
    catAnalyticsTitle: "任意のアクセス解析（現在停止中）",
    catAnalyticsDesc: "現在、解析スクリプトは読み込まれていません。",
    badgeAlwaysOn: "常に有効",
    btnSavePrefs: "設定を保存",
    modalTitle: "プライバシーポリシー (EU / GDPR)",
    modalSubtitle: "データ管理者: vibevaultco · ブルガリア (EU)",
    closeLabel: "閉じる"
  }
};

function getLang() {
  return window.__VIBEVAULT_LANG__ || document.documentElement.lang || "en";
}

function ui(lang = getLang()) {
  const base = GDPR_UI.en;
  const local = GDPR_UI[lang] || base;
  return {
    ...base,
    ...local,
    tabs: { ...base.tabs, ...(local.tabs || {}) }
  };
}

const consentListeners = { analytics: [] };

function readConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const ageMs = Date.now() - (parsed.timestamp || 0);
    if (ageMs > CONSENT_TTL_DAYS * 86400000) {
      window.localStorage.removeItem(CONSENT_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveConsent({ analytics = false }) {
  const record = {
    essential: true,
    analytics: Boolean(analytics),
    timestamp: Date.now(),
    version: "1.0"
  };

  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Private browsing fallback
  }

  if (record.analytics) {
    consentListeners.analytics.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.warn("VibeVaultConsent listener error:", err);
      }
    });
    consentListeners.analytics.length = 0;
  }

  window.dispatchEvent(new CustomEvent("vibevault:consentchange", { detail: record }));
  return record;
}

window.VibeVaultConsent = {
  get: readConsent,
  onGrant(category, callback) {
    if (typeof callback !== "function") return;
    const current = readConsent();
    if (current?.[category]) {
      callback();
    } else if (consentListeners[category]) {
      consentListeners[category].push(callback);
    }
  }
};

function getPolicyTabContent(tabKey, lang) {
  const email = getControllerEmail();
  const isBG = lang === "bg";

  if (isBG) {
    const bgTabs = {
      overview: `
        <h4>Какво събираме (и какво НЕ събираме)</h4>
        <p><strong>vibevaultco</strong> (България, ЕС) поддържа <strong>vibevaultco.com</strong> като статичен сайт без профили, без рекламни пиксели и без проследяващи бисквитки.</p>
        <ul>
          <li><strong>Без проследяване:</strong> В момента не използваме Google Analytics, Meta Pixel или рекламни мрежи.</li>
          <li><strong>Само по ваш избор:</strong> Ако ръчно изберете език или потвърдите банера за съгласие, браузърът запазва малък локален запис (<code>vv_lang</code>, <code>vv_consent_v1</code>).</li>
          <li><strong>Директен имейл:</strong> Когато ни пишете на <a href="mailto:${email}">${email}</a>, използваме адреса ви единствено за да отговорим на запитването ви (чл. 6, ал. 1, б. „б“ или „е“ от GDPR).</li>
        </ul>
      `,
      data: `
        <h4>Хостинг и технически логове</h4>
        <p>Сайтът се хоства чрез <strong>GitHub Pages</strong> (GitHub, Inc.). При зареждане на страницата сървърите на GitHub могат временно да обработят вашия IP адрес в стандартни сървърни логове за сигурност и доставка на съдържанието, съгласно <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Политиката за поверителност на GitHub</a>.</p>
        <p>Шрифтовете и олекотените 3D библиотеки се зареждат през Google Fonts и jsDelivr CDN без поставяне на рекламни бисквитки от наша страна.</p>
      `,
      thirdParty: `
        <h4>Плащания чрез Stripe и външни ресурси</h4>
        <p>Когато натиснете бутон за покупка на дигитална книга или Make.com шаблон, ще бъдете пренасочени към защитена страница за плащане на <strong>Stripe</strong>. vibevaultco никога не вижда и не съхранява номера на вашата банкова карта. Обработката на плащането се урежда от <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Политиката за поверителност на Stripe</a>.</p>
      `,
      rights: `
        <h4>Вашите права по GDPR (ЕС)</h4>
        <p>Като посетител в Европейския съюз имате право на достъп, коригиране, изтриване („право да бъдете забравени“), ограничаване на обработката, преносимост на данните и възражение. Можете да оттеглите съгласието си по всяко време чрез бутона <em>„Настройки за бисквитки“</em> във футъра.</p>
        <p>За всякакви искания пишете директно на <a href="mailto:${email}">${email}</a>. Имате право да подадете жалба и до <strong>Комисията за защита на личните данни (КЗЛД)</strong> на <a href="https://www.cpdp.bg/" target="_blank" rel="noopener noreferrer">cpdp.bg</a>.</p>
      `
    };
    return bgTabs[tabKey] || bgTabs.overview;
  }

  const enTabs = {
    overview: `
      <h4>What We Collect (and What We Don't)</h4>
      <p><strong>vibevaultco</strong> (Bulgaria, European Union) runs <strong>vibevaultco.com</strong> as a lightweight static hub with no user accounts, no advertising pixels, and no tracking cookies.</p>
      <ul>
        <li><strong>Zero tracking scripts:</strong> We do not run Google Analytics, ad retargeting, or behavioral profiling on this site.</li>
        <li><strong>Functional local storage only:</strong> If you manually pick a language or save your consent choice, your browser stores two small keys locally (<code>vv_lang</code> and <code>vv_consent_v1</code>). Nothing leaves your device.</li>
        <li><strong>Direct email contact:</strong> If you email <a href="mailto:${email}">${email}</a>, we use your email address solely to reply to your question or request (GDPR Art. 6(1)(b) &amp; 6(1)(f)) and never sell or share it.</li>
      </ul>
    `,
    data: `
      <h4>Static Hosting &amp; Content Delivery</h4>
      <p>This website is hosted on <strong>GitHub Pages</strong> (GitHub, Inc.). To serve pages securely over HTTPS and prevent abuse, GitHub automatically processes visitor IP addresses in standard server logs under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub Privacy Statement</a>.</p>
      <p>Typography and lightweight 3D libraries are delivered via Google Fonts and jsDelivr CDN to keep load times fast on mobile and desktop.</p>
    `,
    thirdParty: `
      <h4>Stripe Checkouts &amp; External Links</h4>
      <p>When you click to purchase a digital book or Make.com automation, you are taken to a hosted checkout page operated by <strong>Stripe</strong>. vibevaultco never sees, touches, or stores your payment card details. Payment data and tax receipts are handled under the <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Stripe Privacy Policy</a>.</p>
      <p>Our tools at <code>/autoseo/</code>, <code>/seo-checker</code>, and <code>/AI</code> operate under the same privacy-first principle.</p>
    `,
    rights: `
      <h4>Your Rights Under EU GDPR</h4>
      <p>Under Regulation (EU) 2016/679 (GDPR), you have the right to request access to, correction of, restriction of, portability of, or deletion of any personal data you have sent us (such as past email threads). You can also update or withdraw consent anytime via <em>Cookie Preferences</em> in the footer.</p>
      <p>To exercise any right, email <a href="mailto:${email}">${email}</a>. You also have the right to lodge a complaint with Bulgaria's supervisory authority, the <strong>Commission for Personal Data Protection (CPDP)</strong> at <a href="https://www.cpdp.bg/en/" target="_blank" rel="noopener noreferrer">cpdp.bg</a>, or your local EU data protection authority.</p>
    `
  };
  return enTabs[tabKey] || enTabs.overview;
}

function renderBanner() {
  const root = document.getElementById("gdpr-banner-root");
  if (!root) return;

  if (readConsent()) {
    root.innerHTML = "";
    return;
  }

  const copy = ui();
  root.innerHTML = `
    <aside class="gdpr-banner" role="region" aria-label="${copy.bannerTitle}">
      <div class="gdpr-banner-copy">
        <p class="gdpr-banner-title">${copy.bannerTitle}</p>
        <p class="gdpr-banner-text">
          ${copy.bannerText}
          <button type="button" class="gdpr-inline-link" data-gdpr-action="policy">${copy.btnPolicy}</button>
        </p>
      </div>
      <div class="gdpr-banner-actions">
        <button type="button" class="btn btn-glass btn-sm" data-gdpr-action="essential">${copy.btnEssential}</button>
        <button type="button" class="btn btn-glass btn-sm gdpr-btn-accept" data-gdpr-action="accept">${copy.btnAccept}</button>
        <button type="button" class="gdpr-inline-link" data-gdpr-action="prefs">${copy.btnCustomize}</button>
      </div>
    </aside>
  `;

  root.querySelector('[data-gdpr-action="essential"]')?.addEventListener("click", () => {
    saveConsent({ analytics: false });
    renderBanner();
  });

  root.querySelector('[data-gdpr-action="accept"]')?.addEventListener("click", () => {
    saveConsent({ analytics: true });
    renderBanner();
  });

  root.querySelector('[data-gdpr-action="prefs"]')?.addEventListener("click", () => {
    openModal("preferences");
  });

  root.querySelector('[data-gdpr-action="policy"]')?.addEventListener("click", () => {
    openModal("policy");
  });
}

let activeModalMode = null;
let activePolicyTab = "overview";
let lastFocusedElement = null;

function closeModal() {
  const root = document.getElementById("privacy-modal-root");
  if (root) root.innerHTML = "";
  document.body.classList.remove("vv-modal-open");
  activeModalMode = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function openModal(mode = "policy") {
  const root = document.getElementById("privacy-modal-root");
  if (!root) return;

  if (!activeModalMode) {
    lastFocusedElement = document.activeElement;
  }
  activeModalMode = mode;

  const lang = getLang();
  const copy = ui(lang);
  const current = readConsent();

  const bodyMarkup =
    mode === "preferences"
      ? `
        <p class="vv-modal-lead">${copy.prefsLead}</p>
        <div class="gdpr-pref-list">
          <div class="gdpr-pref-card">
            <div class="gdpr-pref-head">
              <strong>${copy.catEssentialTitle}</strong>
              <span class="gdpr-badge-on">${copy.badgeAlwaysOn}</span>
            </div>
            <p>${copy.catEssentialDesc}</p>
          </div>

          <label class="gdpr-pref-card gdpr-pref-toggle">
            <div class="gdpr-pref-head">
              <strong>${copy.catAnalyticsTitle}</strong>
              <input type="checkbox" id="gdpr-analytics-toggle" ${current?.analytics ? "checked" : ""} />
            </div>
            <p>${copy.catAnalyticsDesc}</p>
          </label>
        </div>
        <div class="vv-modal-footer">
          <button type="button" class="btn btn-glass btn-sm" id="gdpr-pref-essential">${copy.btnEssential}</button>
          <button type="button" class="btn btn-primary btn-sm" id="gdpr-pref-save">${copy.btnSavePrefs}</button>
        </div>
      `
      : `
        <div class="policy-tabs" role="tablist" aria-label="${copy.modalTitle}">
          ${Object.entries(copy.tabs)
            .map(
              ([key, label]) => `
                <button
                  type="button"
                  role="tab"
                  class="policy-tab ${activePolicyTab === key ? "is-active" : ""}"
                  aria-selected="${activePolicyTab === key}"
                  data-policy-tab="${key}"
                >${label}</button>
              `
            )
            .join("")}
        </div>
        <div class="policy-panel" id="policy-tab-panel" role="tabpanel">
          ${getPolicyTabContent(activePolicyTab, lang)}
        </div>
        <div class="vv-modal-footer">
          <button type="button" class="gdpr-inline-link" id="gdpr-switch-to-prefs">${copy.prefsTitle}</button>
          <button type="button" class="btn btn-glass btn-sm" id="gdpr-modal-done">${copy.closeLabel}</button>
        </div>
      `;

  root.innerHTML = `
    <div class="vv-modal-backdrop" id="vv-modal-backdrop">
      <div
        class="vv-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vv-modal-title"
      >
        <div class="vv-modal-header">
          <div>
            <h3 id="vv-modal-title">${mode === "preferences" ? copy.prefsTitle : copy.modalTitle}</h3>
            <p class="vv-modal-sub">${copy.modalSubtitle}</p>
          </div>
          <button type="button" class="vv-modal-close" id="vv-modal-close" aria-label="${copy.closeLabel}">✕</button>
        </div>
        <div class="vv-modal-body">
          ${bodyMarkup}
        </div>
      </div>
    </div>
  `;

  document.body.classList.add("vv-modal-open");

  root.querySelector("#vv-modal-close")?.addEventListener("click", closeModal);
  root.querySelector("#gdpr-modal-done")?.addEventListener("click", closeModal);
  root.querySelector("#vv-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "vv-modal-backdrop") closeModal();
  });

  root.querySelectorAll("[data-policy-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activePolicyTab = tabBtn.dataset.policyTab;
      root.querySelectorAll("[data-policy-tab]").forEach((other) => {
        const isActive = other === tabBtn;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-selected", String(isActive));
      });
      const panel = root.querySelector("#policy-tab-panel");
      if (panel) panel.innerHTML = getPolicyTabContent(activePolicyTab, getLang());
    });
  });

  root.querySelector("#gdpr-switch-to-prefs")?.addEventListener("click", () => {
    openModal("preferences");
  });

  root.querySelector("#gdpr-pref-essential")?.addEventListener("click", () => {
    saveConsent({ analytics: false });
    renderBanner();
    closeModal();
  });

  root.querySelector("#gdpr-pref-save")?.addEventListener("click", () => {
    const analyticsChecked = Boolean(
      root.querySelector("#gdpr-analytics-toggle")?.checked
    );
    saveConsent({ analytics: analyticsChecked });
    renderBanner();
    closeModal();
  });

  root.querySelector("#vv-modal-close")?.focus();
}

document.addEventListener("DOMContentLoaded", () => {
  renderBanner();

  document.getElementById("open-privacy-btn")?.addEventListener("click", () => {
    openModal("policy");
  });

  document.getElementById("open-consent-btn")?.addEventListener("click", () => {
    openModal("preferences");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalMode) {
      closeModal();
    }
  });

  window.addEventListener("vibevault:langchange", () => {
    renderBanner();
    if (activeModalMode) openModal(activeModalMode);
  });
});
