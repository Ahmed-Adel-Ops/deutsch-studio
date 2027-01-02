// ============================================================================
// [01] CONFIGURATION, CONSTANTS & DICTIONARIES
// ============================================================================
const API_BASE = (() => {
    if (window.location.protocol.startsWith("http")) {
        const port = String(window.location.port || "");
        if (port === "3000" || port === "") return window.location.origin;
        return `${window.location.protocol}//${window.location.hostname}:3000`;
    }
    return "http://127.0.0.1:3000";
})();

const STORAGE_KEY = "deutsch_studio_v8_state";
const GERMAN_SPECIAL_CHARS = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];

const SPELLING_CORRECTIONS = {
    aegypten: "Ägypten",
    agypten: "Ägypten",
    heisse: "heiße",
    gross: "groß",
    grosses: "großes",
    spass: "Spaß",
    schon: "schön",
    mochte: "möchte",
    mochtest: "möchtest",
    mochten: "möchten",
    fur: "für",
    uber: "über",
    worter: "Wörter",
    anderung: "Änderung",
    spater: "später",
    fruher: "früher",
    hoflich: "höflich",
    strasse: "Straße",
    weiss: "weiß",
    heisst: "heißt",
    kommst: "kommst",
    kommt: "kommt",
    kommen: "kommen",
    reisepass: "Reisepass",
    kaffee: "Kaffee",
    wasser: "Wasser",
    loesung: "Lösung",
    losung: "Lösung"
};

const WORD_MEANINGS_AR = {
    hallo: "مرحباً / أهلاً",
    liebe: "أعزائي / المحبوبين",
    freunde: "أصدقاء",
    heute: "اليوم",
    will: "يريد / سأحكي",
    ich: "أنا",
    euch: "لكم / إياكم",
    von: "عن / من",
    boris: "بوريس",
    dem: "لـ / أداة تعريف",
    bären: "الدب",
    bär: "دب",
    erzählen: "يحكي / يروي",
    der: "أداة التعريف للمذكر",
    sich: "نفسه",
    schrecklich: "بشكل فظيع / جداً",
    langweilt: "يشعر بالملل",
    kennt: "هل تعرفون / يعرف",
    ihr: "أنتم",
    das: "أداة التعريف للمحايد",
    auch: "أيضاً",
    wenn: "عندما / إذا",
    einem: "لشخص ما",
    die: "أداة التعريف للمؤنث والجمع",
    ganze: "كل / كاملة",
    welt: "العالم",
    einfach: "ببساطة / فقط",
    nur: "فقط",
    noch: "ما زال / بعد",
    langweilig: "ممل",
    vorkommt: "يبدو / يمر به",
    mir: "لي",
    jedenfalls: "على أي حال",
    geht: "يسير / يمضي",
    es: "هو / هي (محايد)",
    manchmal: "أحياناً",
    so: "هكذا / كذلك",
    aber: "لكن",
    dann: "ثم / حينها",
    fällt: "يخطر ببالي / يقع",
    zum: "إلى / لـ",
    glück: "لحسن الحظ",
    immer: "دائماً",
    ein: "واحد / أداة نكرة",
    und: "و",
    gleich: "على الفور / متساوٍ",
    viel: "كثيراً",
    besser: "أفضل",
    erlebt: "يعيش / يمر بتجربة",
    nämlich: "في الواقع / ذلك أن",
    eine: "واحدة",
    tolle: "رائعة / جميلة",
    geschichte: "قصة",
    in: "في",
    seine: "ملله / الخاص به",
    langeweile: "الملل",
    mit: "مع / بواسطة",
    pauke: "الطبلة",
    trompete: "البوق",
    ausgetrieben: "يُطرَد / يُزال",
    wird: "يصبح / يتم",
    mal: "مرة",
    wieder: "مجدداً / مرة أخرى",
    meint: "يظن / يعتقد",
    daß: "أن",
    dass: "أن",
    grau: "رمادي",
    ist: "يكون / هو",
    denkt: "فكّر / يفكر",
    an: "في / إلى",
    euren: "صديقكم",
    freund: "صديق",
    heiße: "أُدعى / اسمي",
    ahmed: "أحمد",
    komme: "آتي / أتى من",
    aus: "من",
    ägypten: "مصر",
    hier: "هنا",
    mein: "خاصتي / -ي",
    reisepass: "جواز السفر",
    pass: "جواز / بطاقة",
    guten: "صباح / مساء الخير",
    morgen: "الصباح / غداً",
    bin: "أكون",
    neu: "جديد",
    wo: "أين",
    platz: "مكان / مقعد",
    wie: "كيف",
    du: "أنت",
    wir: "نحن",
    haben: "لدينا / نملك",
    einen: "واحداً",
    klaren: "واضح / صريح",
    plan: "خطة",
    zeige: "أُظهر / أُري",
    dir: "لك / إليك",
    lösung: "الحل",
    beamte: "الموظف",
    fragt: "يسأل",
    freundlich: "بودّ / بلطف",
    sie: "حضرتك / هم / هي",
    ihren: "الخاص بك",
    antwortet: "يجيب / يرد",
    ja: "نعم",
    bleibe: "أبقى / أمكث",
    zwei: "اثنان",
    wochen: "أسابيع",
    möchte: "أودّ / أريد بأدب",
    bitte: "من فضلك",
    kaffee: "قهوة",
    wasser: "ماء",
    tisch: "طاولة / مكتب",
    dort: "هناك",
    frei: "فارغ / متاح",
    danke: "شكراً",
    schön: "جميل / جزيلاً",
    hat: "لديه / يملك",
    großes: "كبير / عظيم",
    ziel: "هدف",
    jeden: "كل",
    tag: "يوم",
    lernt: "يتعلم",
    er: "هو",
    neues: "جديد",
    wort: "كلمة",
    schreibt: "يكتب",
    satz: "جملة",
    arbeit: "العمل",
    macht: "يفعل / يصنع",
    ihm: "له",
    spaß: "متعة / مرح",
    koffer: "حقيبة سفر",
    ausgang: "المخرج",
    lebe: "أعيش",
    wohne: "أسكن / أقيم",
    jetzt: "الآن",
    arbeite: "أعمل",
    lerne: "أتعلم",
    deutsch: "اللغة الألمانية",
    zimmer: "غرفة",
    brief: "رسالة"
};

const AR_TO_DE_WORDS = {
    أنا: "ich",
    انا: "ich",
    أنت: "du",
    انت: "du",
    هو: "er",
    هي: "sie",
    نحن: "wir",
    هم: "sie",
    الآن: "jetzt",
    الان: "jetzt",
    دلوقتي: "jetzt",
    اليوم: "heute",
    غدا: "morgen",
    غداً: "morgen",
    كل: "jeden",
    يوم: "Tag",
    في: "in",
    من: "aus",
    إلى: "nach",
    الى: "nach",
    و: "und",
    أو: "oder",
    او: "oder",
    لكن: "aber",
    لا: "nicht",
    نعم: "ja",
    مرحبا: "Hallo",
    مرحباً: "Hallo",
    أهلا: "Hallo",
    أهلاً: "Hallo",
    شكرا: "Danke",
    شكراً: "Danke",
    أعيش: "lebe",
    اعيش: "lebe",
    عايش: "lebe",
    أسكن: "wohne",
    اسكن: "wohne",
    مقيم: "wohne",
    أعمل: "arbeite",
    اعمل: "arbeite",
    شغال: "arbeite",
    بشتغل: "arbeite",
    أتعلم: "lerne",
    اتعلم: "lerne",
    بتعلم: "lerne",
    أدرس: "studiere",
    ادرس: "studiere",
    أريد: "möchte",
    اريد: "möchte",
    عايز: "möchte",
    لدي: "habe",
    عندي: "habe",
    أكون: "bin",
    أسمى: "heiße",
    اسمي: "heiße",
    السعودية: "Saudi-Arabien",
    السعوديه: "Saudi-Arabien",
    سعودية: "Saudi-Arabien",
    سعوديه: "Saudi-Arabien",
    مصر: "Ägypten",
    ألمانيا: "Deutschland",
    المانيا: "Deutschland",
    ألماني: "Deutsch",
    الماني: "Deutsch",
    عربي: "Arabisch",
    قهوة: "Kaffee",
    ماء: "Wasser",
    كتاب: "Buch",
    قصة: "Geschichte",
    كلمة: "Wort",
    جملة: "Satz",
    عمل: "Arbeit",
    هدف: "Ziel",
    صديق: "Freund",
    أصدقاء: "Freunde",
    غرفة: "Zimmer",
    مكتب: "Büro",
    مطار: "Flughafen",
    جواز: "Reisepass",
    مكان: "Platz",
    خطة: "Plan",
    حل: "Lösung"
};

const EPISODES = [
    {
        id: 1,
        title: "الحلقة 1: الهبوط في برلين",
        context: "أحمد وصل مطار برلين لأول مرة ومعاه شنطته، وبيتعامل مع موظف الجوازات بأول جمل بسيطة.",
        scenePrompt: "A friendly man named Ahmed with a suitcase at Berlin airport passport control.",
        germanText: "Hallo! Ich heiße Ahmed. Ich komme aus Ägypten. Hier ist mein Reisepass.",
        targets: ["heiße", "komme", "Reisepass"],
        imperativeExample: "Zeig mir bitte deinen Reisepass!"
    },
    {
        id: 2,
        title: "الحلقة 2: أول يوم في الشركة",
        context: "أحمد يقابل زميله لوكاس في المكتب وبيعرفه بنفسه ويسأل عن مكان العمل.",
        scenePrompt: "Two colleagues greeting each other in a modern German office.",
        germanText: "Guten Morgen! Ich bin neu hier. Wo ist mein Platz und wie heißt du?",
        targets: ["bin", "neu", "Platz"],
        imperativeExample: "Komm bitte her und zeig mir den Platz!"
    },
    {
        id: 3,
        title: "الحلقة 3: اجتماع مع المدير",
        context: "أحمد يتناقش مع المدير حول خطة اليوم وحل مشكلة صغيرة بسرعة ووضوح.",
        scenePrompt: "A focused team meeting in a bright office.",
        germanText: "Wir haben heute einen klaren Plan. Ich zeige dir die Lösung.",
        targets: ["Plan", "zeige", "Lösung"],
        imperativeExample: "Schreib den Plan auf und zeig die Lösung!"
    }
];

const READING_ITEMS = {
    situations: [
        {
            id: "sit-1",
            title: "في المطار والجوازات",
            text: "Der Beamte fragt freundlich: Haben Sie Ihren Reisepass? Ahmed antwortet: Ja, hier ist der Pass. Ich komme aus Ägypten und bleibe zwei Wochen."
        },
        {
            id: "sit-2",
            title: "طلب قهوة في المقهى",
            text: "Ich möchte bitte einen Kaffee und ein Wasser. Der Tisch dort ist frei. Danke schön!"
        }
    ],
    books: [
        {
            id: "book-1",
            title: "قصة قصيرة: بداية جديدة",
            text: "Ahmed hat ein großes Ziel. Jeden Tag lernt er ein neues Wort und schreibt einen Satz. Die Arbeit macht ihm Spaß."
        }
    ]
};

const DEFAULT_VERBS = [
    {
        infinitive: "kommen",
        type: "regular",
        meaning: "يأتي / من",
        forms: { ich: "komme", du: "kommst", "er/sie/es": "kommt", wir: "kommen", ihr: "kommt", "sie/Sie": "kommen" }
    },
    {
        infinitive: "sein",
        type: "irregular",
        meaning: "يكون",
        forms: { ich: "bin", du: "bist", "er/sie/es": "ist", wir: "sind", ihr: "seid", "sie/Sie": "sind" }
    },
    {
        infinitive: "aufstehen",
        type: "compound",
        meaning: "يستيقظ",
        forms: { ich: "stehe ... auf", du: "stehst ... auf", "er/sie/es": "steht ... auf", wir: "stehen ... auf", ihr: "steht ... auf", "sie/Sie": "stehen ... auf" }
    },
    {
        infinitive: "heißen",
        type: "regular",
        meaning: "يُدعى / اسمه",
        forms: { ich: "heiße", du: "heißt", "er/sie/es": "heißt", wir: "heißen", ihr: "heißt", "sie/Sie": "heißen" }
    },
    {
        infinitive: "haben",
        type: "irregular",
        meaning: "يملك / لديه",
        forms: { ich: "habe", du: "hast", "er/sie/es": "hat", wir: "haben", ihr: "habt", "sie/Sie": "haben" }
    },
    {
        infinitive: "machen",
        type: "regular",
        meaning: "يفعل / يصنع",
        forms: { ich: "mache", du: "machst", "er/sie/es": "macht", wir: "machen", ihr: "macht", "sie/Sie": "machen" }
    },
    {
        infinitive: "zeigen",
        type: "regular",
        meaning: "يُظهر / يوضح",
        forms: { ich: "zeige", du: "zeigst", "er/sie/es": "zeigt", wir: "zeigen", ihr: "zeigt", "sie/Sie": "zeigen" }
    },
    {
        infinitive: "bleiben",
        type: "regular",
        meaning: "يبقى / يمكث",
        forms: { ich: "bleibe", du: "bleibst", "er/sie/es": "bleibt", wir: "bleiben", ihr: "bleibt", "sie/Sie": "bleiben" }
    }
];

const BRAIN_GENDER_COLUMNS = [
    { id: "die", title: "الجزء الأيسر — مؤنث (die)", subtitle: "الكلمات المؤنثة بأداة die", accent: "#ec4899" },
    { id: "das", title: "المنتصف — محايد (das)", subtitle: "الكلمات المحايدة بأداة das", accent: "#10b981" },
    { id: "der", title: "الجزء الأيمن — مذكر (der)", subtitle: "الكلمات المذكرة بأداة der", accent: "#3b82f6" }
];

const SENTENCE_CAT_LABELS = {
    core: "1. جمل الدرس الأساسية",
    templates: "2. قوالب جاهزة للتعديل",
    daily: "3. جمل الحياة اليومية",
    review: "4. جمل تحتاج تثبيت"
};

const DEFAULT_SENTENCES = [
    {
        id: "s-1",
        cat: "core",
        de: "Ich heiße Ahmed und komme aus Ägypten.",
        ar: "اسمي أحمد وأنا من مصر.",
        date: new Date().toISOString().split("T")[0]
    },
    {
        id: "s-2",
        cat: "templates",
        de: "Ich komme aus [Ägypten / Deutschland].",
        ar: "قالب جاهز لتغيير البلد.",
        date: new Date().toISOString().split("T")[0]
    },
    {
        id: "s-3",
        cat: "daily",
        de: "Ich möchte bitte einen Kaffee.",
        ar: "أريد قهوة من فضلك.",
        date: new Date().toISOString().split("T")[0]
    },
    {
        id: "s-4",
        cat: "review",
        de: "Wo ist mein Platz?",
        ar: "أين مكاني؟ (تثبيت النطق والمعنى)",
        date: new Date().toISOString().split("T")[0]
    }
];

const PRONOUNS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
const ALL_VIEWS = [
    "view-home",
    "view-lesson",
    "view-reading",
    "view-writing",
    "view-ai",
    "view-verbs",
    "view-vault",
    "view-sentences",
    "view-gemini-sync",
    "view-session",
    "view-roadmap",
    "view-srs",
    "view-profile",
    "view-session-builder",
    "view-grammar"
];
// ============================================================================
// [02] APPLICATION STATE & PERSISTENCE
// ============================================================================
const state = {
    currentEpisodeIdx: 0,
    episodeExamPassed: {},
    readingMode: "situations",
    customBooks: [],
    chapterStories: [],
    readingBookmarks: {},
    lastReadingPosition: {
        mode: "books",
        itemId: "",
        itemTitle: "",
        pageNum: 1,
        highestUnlockedPage: 1,
        sentenceIndex: 0,
        scrollTop: 0,
        scrollY: 0,
        updatedAt: ""
    },
    pageSavedWords: {},
    unlockedPagesAfterQuiz: {},
    highlightSavedWordsInPdf: true,
    readerVoiceGender: "auto",
    readerSpeed: 1.0,
    profileSentences: [
        { de: "Ich heiße Ahmed und komme aus Ägypten.", ar: "اسمي أحمد وأنا من مصر." }
    ],
    verbs: [...DEFAULT_VERBS],
    selectedVerbInfinitive: "kommen",
    vault: [],
    sentences: [...DEFAULT_SENTENCES],
    completedEpisodes: [],
    messages: [],
    darkMode: false,
    quizIdx: 0,
    quizCorrectCount: 0,
    quizAnsweredCount: 0,
    verbQuizProgress: {
        mastered: {},
        needsPractice: {},
        stats: {},
        lastSessionDate: "",
        currentLevel: 1,
        totalCorrect: 0,
        totalWrong: 0,
        streak: 0,
        bestStreak: 0
    },
    grammarProgress: {
        completedRules: {},
        bestScores: {},
        gatesPassed: {},
        gateBest: {},
        mistakes: []
    },
    googleDriveConfig: {
        fileName: "deutsch-studio-cloud-db.json",
        lastSyncedAt: "",
        snapshots: []
    }
};

let activeAudioEl = null;
const ttsCache = new Map();
let activeWritingTargetId = "write-editor";
let activeSentenceFilter = "all";
let currentSpeakingSentenceIdx = -1;
let pendingPdfObjectUrl = "";
let pendingPdfDataUrl = "";
let pendingPdfExtractedText = "";
let pendingPdfFileObj = null;
const sessionPdfUrls = new Map();
const sessionPdfFiles = new Map();
let isContinuousReading = false;
let continuousStopToken = 0;
let lastSelectedSentenceText = "";
let selectionQuickBarEl = null;

function $(id) {
    return document.getElementById(id);
}

function escapeHtml(str) {
    const ampCode = String.fromCharCode(38);
    const quoteCode = String.fromCharCode(34);
    const ltCode = String.fromCharCode(60);
    const gtCode = String.fromCharCode(62);
    return String(str || "")
        .split(ampCode).join(ampCode + "amp;")
        .split(ltCode).join(ampCode + "lt;")
        .split(gtCode).join(ampCode + "gt;")
        .split(quoteCode).join(ampCode + "quot;");
}

function saveState(skipSnapshots = false) {
    try {
        const compactBooks = (state.customBooks || []).map((b) => {
            const liveUrl = sessionPdfUrls.get(b.id) || b.pdfUrl || "";
            const hasSmallDataUrl = typeof b.pdfDataUrl === "string" && b.pdfDataUrl.length <= 2500000;
            return {
                id: b.id,
                title: b.title,
                text: b.text || "",
                pdfUrl: liveUrl.startsWith("blob:") ? "" : liveUrl,
                pdfDataUrl: hasSmallDataUrl ? (b.pdfDataUrl || "") : ""
            };
        });

        const compactDrive = {
            ...(state.googleDriveConfig || {}),
            snapshots: skipSnapshots ? [] : (state.googleDriveConfig?.snapshots || []).slice(0, 12)
        };

        const safeState = {
            ...state,
            customBooks: compactBooks,
            googleDriveConfig: compactDrive
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(safeState));
        return true;
    } catch (_) {
        try {
            const minimalState = {
                ...state,
                customBooks: (state.customBooks || []).map((b) => ({
                    id: b.id,
                    title: b.title,
                    text: b.text || "",
                    pdfUrl: "",
                    pdfDataUrl: ""
                })),
                googleDriveConfig: {
                    fileName: state.googleDriveConfig?.fileName || "deutsch-studio-cloud-db.json",
                    lastSyncedAt: state.googleDriveConfig?.lastSyncedAt || "",
                    snapshots: []
                }
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(minimalState));
            return true;
        } catch (_) {
            return false;
        }
    }
}

function ensureSentencesState() {
    if (!Array.isArray(state.sentences) || !state.sentences.length) {
        state.sentences = [...DEFAULT_SENTENCES];
    }
}

function ensureVerbQuizState() {
    if (!state.verbQuizProgress || typeof state.verbQuizProgress !== "object") {
        state.verbQuizProgress = {
            mastered: {},
            needsPractice: {},
            stats: {},
            lastSessionDate: "",
            currentLevel: 1,
            totalCorrect: 0,
            totalWrong: 0,
            streak: 0,
            bestStreak: 0
        };
    }
    const vqp = state.verbQuizProgress;
    if (!vqp.mastered || typeof vqp.mastered !== "object") vqp.mastered = {};
    if (!vqp.needsPractice || typeof vqp.needsPractice !== "object") vqp.needsPractice = {};
    if (!vqp.stats || typeof vqp.stats !== "object") vqp.stats = {};
    if (typeof vqp.lastSessionDate !== "string") vqp.lastSessionDate = "";
    if (typeof vqp.currentLevel !== "number") vqp.currentLevel = 1;
    if (typeof vqp.totalCorrect !== "number") vqp.totalCorrect = 0;
    if (typeof vqp.totalWrong !== "number") vqp.totalWrong = 0;
    if (typeof vqp.streak !== "number") vqp.streak = 0;
    if (typeof vqp.bestStreak !== "number") vqp.bestStreak = 0;
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (typeof parsed.currentEpisodeIdx === "number") {
            state.currentEpisodeIdx = Math.min(Math.max(0, parsed.currentEpisodeIdx), EPISODES.length - 1);
        }
        if (parsed.episodeExamPassed && typeof parsed.episodeExamPassed === "object") {
            state.episodeExamPassed = parsed.episodeExamPassed;
        }
        if (["books", "situations", "chapter_stories"].includes(parsed.readingMode)) {
            state.readingMode = parsed.readingMode;
        }
        if (Array.isArray(parsed.customBooks)) state.customBooks = parsed.customBooks;
        if (Array.isArray(parsed.chapterStories)) state.chapterStories = parsed.chapterStories;
        if (parsed.readingBookmarks && typeof parsed.readingBookmarks === "object") {
            state.readingBookmarks = parsed.readingBookmarks;
        }
        if (parsed.lastReadingPosition && typeof parsed.lastReadingPosition === "object") {
            state.lastReadingPosition = { ...state.lastReadingPosition, ...parsed.lastReadingPosition };
        }
        if (parsed.pageSavedWords && typeof parsed.pageSavedWords === "object") {
            state.pageSavedWords = parsed.pageSavedWords;
        }
        if (parsed.unlockedPagesAfterQuiz && typeof parsed.unlockedPagesAfterQuiz === "object") {
            state.unlockedPagesAfterQuiz = parsed.unlockedPagesAfterQuiz;
        }
        if (typeof parsed.highlightSavedWordsInPdf === "boolean") {
            state.highlightSavedWordsInPdf = parsed.highlightSavedWordsInPdf;
        }
        if (["auto", "male", "female", "calm", "energetic"].includes(parsed.readerVoiceGender)) {
            state.readerVoiceGender = parsed.readerVoiceGender;
        }
        if (typeof parsed.readerSpeed === "number") state.readerSpeed = parsed.readerSpeed;
        if (Array.isArray(parsed.profileSentences) && parsed.profileSentences.length) {
            state.profileSentences = parsed.profileSentences;
        }
        if (Array.isArray(parsed.verbs) && parsed.verbs.length) state.verbs = parsed.verbs;
        if (typeof parsed.selectedVerbInfinitive === "string") {
            state.selectedVerbInfinitive = parsed.selectedVerbInfinitive;
        }
        if (Array.isArray(parsed.vault)) {
            state.vault = parsed.vault.map((item) => ({
                ...item,
                meaning: resolveMeaning(item.word, item.meaning)
            }));
        }
        if (Array.isArray(parsed.sentences) && parsed.sentences.length) state.sentences = parsed.sentences;
        if (Array.isArray(parsed.completedEpisodes)) state.completedEpisodes = parsed.completedEpisodes;
        if (Array.isArray(parsed.messages)) state.messages = parsed.messages;
        if (typeof parsed.darkMode === "boolean") state.darkMode = parsed.darkMode;
        if (parsed.verbQuizProgress && typeof parsed.verbQuizProgress === "object") {
            state.verbQuizProgress = {
                ...state.verbQuizProgress,
                ...parsed.verbQuizProgress,
                mastered: parsed.verbQuizProgress.mastered || {},
                needsPractice: parsed.verbQuizProgress.needsPractice || {},
                stats: parsed.verbQuizProgress.stats || {}
            };
        }
        if (parsed.googleDriveConfig && typeof parsed.googleDriveConfig === "object") {
            state.googleDriveConfig = {
                ...state.googleDriveConfig,
                ...parsed.googleDriveConfig,
                snapshots: Array.isArray(parsed.googleDriveConfig.snapshots) ? parsed.googleDriveConfig.snapshots : []
            };
        }
        if (parsed.grammarProgress && typeof parsed.grammarProgress === "object") {
            state.grammarProgress = parsed.grammarProgress;
        }
        ensureVerbQuizState();
    } catch (_) { }
}
// ============================================================================
// [03] THEME, TOP DRIVE BACKUP BUTTON, NAVIGATION & BADGES
// ============================================================================
function applyTheme() {
    ["dark-theme", "dark", "dark-mode"].forEach((c) => {
        document.body.classList.toggle(c, state.darkMode);
        document.documentElement.classList.toggle(c, state.darkMode);
    });
}

const SYNC_LOCAL_PROGRESS_KEYS = [
    "deutsch_studio_vault_quiz_v1",
    "deutsch_studio_session_v1",
    "deutsch_studio_srs_v1",
    "deutsch_studio_roadmap_v1",
    "deutsch_studio_gamification_v1",
    "deutsch_studio_episode_images_v1",
    "deutsch_studio_custom_sessions_v1",
    "deutsch_studio_session_state_v1",
    "deutsch_studio_active_test_v1",
    "deutsch_studio_session_quiz_v1",
    "deutsch_studio_book_night"
];

function collectLocalProgressForSync() {
    const localProgress = {};
    SYNC_LOCAL_PROGRESS_KEYS.forEach((key) => {
        const value = localStorage.getItem(key);
        if (value !== null) localProgress[key] = value;
    });
    return localProgress;
}

function createCleanBackupPayload() {
    return {
        savedAt: new Date().toISOString(),
        savedAtArabic: new Date().toLocaleString("ar-EG"),
        appVersion: "deutsch-studio-v35",
        state: {
            currentEpisodeIdx: state.currentEpisodeIdx,
            episodeExamPassed: state.episodeExamPassed,
            readingMode: state.readingMode,
            customBooks: state.customBooks,
            chapterStories: state.chapterStories,
            readingBookmarks: state.readingBookmarks,
            lastReadingPosition: state.lastReadingPosition,
            pageSavedWords: state.pageSavedWords,
            unlockedPagesAfterQuiz: state.unlockedPagesAfterQuiz,
            highlightSavedWordsInPdf: state.highlightSavedWordsInPdf,
            readerVoiceGender: state.readerVoiceGender,
            readerSpeed: state.readerSpeed,
            profileSentences: state.profileSentences,
            verbs: state.verbs,
            selectedVerbInfinitive: state.selectedVerbInfinitive,
            vault: state.vault,
            sentences: state.sentences,
            completedEpisodes: state.completedEpisodes,
            messages: state.messages,
            darkMode: state.darkMode,
            quizIdx: state.quizIdx,
            quizCorrectCount: state.quizCorrectCount,
            quizAnsweredCount: state.quizAnsweredCount,
            verbQuizProgress: state.verbQuizProgress,
            grammarProgress: state.grammarProgress || null,
            vaultQuizProgress: typeof loadVaultQuizProgress === "function" ? loadVaultQuizProgress() : null,
            sessionData: typeof loadSessionData === "function" ? loadSessionData() : null,
            srsData: typeof loadSrsData === "function" ? loadSrsData() : null,
            roadmapData: typeof loadRoadmapData === "function" ? loadRoadmapData() : null,
            gamificationData: typeof loadGamificationData === "function" ? loadGamificationData() : null,
            episodeImagesData: typeof loadEpisodeImagesData === "function" ? loadEpisodeImagesData() : null,
            localProgress: collectLocalProgressForSync()
        }
    };
}
async function saveCurrentVersionToDrive(statusTargetEl = null) {
    const nowLabel = new Date().toLocaleString("ar-EG");
    const snapshot = createCleanBackupPayload();

    if (!state.googleDriveConfig || typeof state.googleDriveConfig !== "object") {
        state.googleDriveConfig = { fileName: "deutsch-studio-cloud-db.json", lastSyncedAt: "", snapshots: [] };
    }
    state.googleDriveConfig.lastSyncedAt = nowLabel;
    const snapshotsList = Array.isArray(state.googleDriveConfig.snapshots) ? state.googleDriveConfig.snapshots : [];
    snapshotsList.unshift({
        id: `snap-${Date.now()}`,
        savedAtArabic: nowLabel,
        vaultCount: state.vault.length,
        sentencesCount: state.sentences.length,
        verbsCount: state.verbs.length,
        pageNum: state.lastReadingPosition?.pageNum || 1
    });
    state.googleDriveConfig.snapshots = snapshotsList.slice(0, 12);
    saveState();

    const fileName = state.googleDriveConfig.fileName || "deutsch-studio-cloud-db.json";
    try {
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (_) { }

    let cloudSynced = false;
    try {
        const resp = await fetch(`${API_BASE}/api/drive-backup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fileName, payload: snapshot })
        });
        if (resp.ok) cloudSynced = true;
    } catch (_) { }

    const msg = cloudSynced
        ? `✓ تم حفظ النسخة الكاملة وتزامنت تلقائياً مع Google Drive (${nowLabel})`
        : `✓ تم حفظ النسخة الكاملة وتنزيل ملف (${fileName}) للرفع على Google Drive (${nowLabel})`;

    if (statusTargetEl) statusTargetEl.textContent = msg;
    const panelStatus = $("gdrive-sync-status");
    if (panelStatus) panelStatus.textContent = msg;
    const topToast = $("top-drive-backup-toast");
    if (topToast) {
        topToast.textContent = msg;
        topToast.style.display = "block";
        setTimeout(() => {
            if (topToast) topToast.style.display = "none";
        }, 4500);
    }
    renderDriveSnapshotsList();
}

function ensureTopDriveBackupButton() {
    if ($("top-drive-backup-btn")) return;

    const topActions = document.querySelector(".top-actions");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "top-drive-backup-btn";
    btn.textContent = "☁️ حفظ نسخة لـ Drive";
    btn.style.cssText =
        "padding:7px 13px;border-radius:10px;border:1px solid rgba(52,211,153,0.6);background:rgba(15,23,42,0.95);color:#a7f3d0;font-size:13px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.25);cursor:pointer;";

    if (topActions) {
        topActions.appendChild(btn);
    } else {
        document.body.appendChild(btn);
    }

    const toast = document.createElement("div");
    toast.id = "top-drive-backup-toast";
    toast.style.cssText =
        "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:9997;display:none;max-width:420px;padding:8px 14px;border-radius:10px;background:rgba(6,78,59,0.95);border:1px solid #34d399;color:#ecfdf5;font-size:12px;font-weight:700;box-shadow:0 8px 20px rgba(0,0,0,0.45);";
    document.body.appendChild(toast);

    btn.addEventListener("click", () => saveCurrentVersionToDrive());
}

function showView(viewId) {
    const target = ALL_VIEWS.includes(viewId) ? viewId : "view-home";
    ALL_VIEWS.forEach((id) => {
        const el = $(id);
        if (!el) return;
        const active = id === target;
        el.classList.toggle("hidden", !active);
        el.classList.toggle("active", active);
        el.style.display = active ? "block" : "none";
    });
    if (target === "view-lesson") renderEpisode();
    if (target === "view-ai" && !coachConversationStarted) {
        coachConversationStarted = true;
        startCoachConversation();
    }
    if (target === "view-reading") renderReading();
    if (target === "view-writing") renderWriting();
    if (target === "view-verbs") renderVerbs();
    if (target === "view-sentences") renderSentencesStore();
    if (target === "view-session" && typeof renderSessionView === "function") renderSessionView();
    if (target === "view-roadmap" && typeof renderRoadmapView === "function") renderRoadmapView();
    if (target === "view-srs" && typeof renderSrsReviewView === "function") renderSrsReviewView();
    if (target === "view-profile" && typeof renderProfileView === "function") renderProfileView();
    if (target === "view-session-builder" && typeof renderSessionBuilderView === "function") renderSessionBuilderView();
    if (target === "view-grammar" && typeof renderGrammar === "function") renderGrammar();
    if (target === "view-gemini-sync") {
        ensureDriveSyncPanel();
        renderDriveSnapshotsList();
        if ($("gemini-export-preview")) $("gemini-export-preview").value = buildGeminiTodayExportText();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
}

function updateBadges() {
    if ($("verbs-badge")) $("verbs-badge").textContent = String(state.verbs.length);
    if ($("vault-badge")) $("vault-badge").textContent = String(state.vault.length);
    if ($("sentences-badge")) $("sentences-badge").textContent = String(state.sentences.length);
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    if ($("home-episode-label") && ep) {
        $("home-episode-label").textContent = `${ep.title} ←`;
    }
    if ($("home-profile-label")) {
        const n = state.profileSentences.length;
        $("home-profile-label").textContent = n === 1 ? "فقرتك تضم جملة واحدة ←" : `فقرتك تضم ${n} جمل ←`;
    }
    if (typeof renderHomeHeroStats === "function") renderHomeHeroStats();
}
// ============================================================================
// [04] GERMAN AUDIO, TTS & SMART TRANSLATION ENGINE
// ============================================================================
let activeTtsAbortController = null;
let activeSpeechUtter = null;
let activeTtsToken = 0;

function stopAllAudio() {
    activeTtsToken += 1;
    if (activeTtsAbortController) {
        try { activeTtsAbortController.abort(); } catch (_) { }
        activeTtsAbortController = null;
    }
    if (activeAudioEl) {
        try {
            activeAudioEl.pause();
            activeAudioEl.currentTime = 0;
        } catch (_) { }
        activeAudioEl = null;
    }
    activeSpeechUtter = null;
    if ("speechSynthesis" in window) {
        try {
            window.speechSynthesis.cancel();
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
                window.speechSynthesis.cancel();
            }
        } catch (_) { }
    }
}

function playBrowserGermanFallback(text, rate = 1.0, voiceGender = "auto") {
    const clean = String(text || "").trim();
    if (!clean || !("speechSynthesis" in window)) return;
    try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = "de-DE";
        utter.rate = rate;
        activeSpeechUtter = utter;

        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const deVoices = voices.filter((v) => String(v.lang || "").toLowerCase().startsWith("de"));
        const pool = deVoices.length ? deVoices : voices;

        if (pool.length) {
            let chosen = pool[0];
            if (voiceGender === "female") {
                chosen =
                    pool.find((v) => /anna|katja|vicki|marlene|helena|female|woman/i.test(v.name)) ||
                    pool[0];
                utter.pitch = 1.15;
            } else if (voiceGender === "male") {
                chosen =
                    pool.find((v) => /stefan|markus|hans|daniel|male|man/i.test(v.name)) ||
                    pool[pool.length - 1] ||
                    pool[0];
                utter.pitch = 0.88;
            } else {
                utter.pitch = 1.0;
            }
            utter.voice = chosen;
        }

        window.speechSynthesis.speak(utter);
    } catch (_) { }
}

function playAudioBase64(audioBase64, audioMimeType = "audio/mpeg", fallbackText = "", rate = 1.0, voiceGender = "auto") {
    if ("speechSynthesis" in window) {
        try {
            window.speechSynthesis.cancel();
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
                window.speechSynthesis.cancel();
            }
        } catch (_) { }
    }
    if (activeAudioEl) {
        try {
            activeAudioEl.pause();
            activeAudioEl.currentTime = 0;
        } catch (_) { }
        activeAudioEl = null;
    }
    if (audioBase64) {
        const audio = new Audio(`data:${audioMimeType};base64,${audioBase64}`);
        activeAudioEl = audio;
        audio.play().catch(() => playBrowserGermanFallback(fallbackText, rate, voiceGender));
        return;
    }
    playBrowserGermanFallback(fallbackText, rate, voiceGender);
}
function playAudioBase64Async(audioBase64, audioMimeType = "audio/mpeg") {
    return new Promise((resolve) => {
        if (!audioBase64) {
            resolve(false);
            return;
        }

        const audio = new Audio(
            `data:${audioMimeType};base64,${audioBase64}`
        );
        activeAudioEl = audio;

        let finished = false;
        const finish = (ok) => {
            if (finished) return;
            finished = true;
            if (activeAudioEl === audio) activeAudioEl = null;
            resolve(ok);
        };

        audio.onended = () => finish(true);
        audio.onerror = () => finish(false);
        audio.onpause = () => {
            if (!audio.ended && audio.currentTime > 0) finish(false);
        };

        audio.play().catch(() => finish(false));
    });
}

function playBrowserEgyptianFallback(text) {
    return new Promise((resolve) => {
        const clean = String(text || "")
            .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, " ")
            .replace(/\s+/g, " ")
            .trim();

        if (!clean || !("speechSynthesis" in window)) {
            resolve(false);
            return;
        }

        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = "ar-EG";
        utter.rate = 1;

        const voices = window.speechSynthesis.getVoices
            ? window.speechSynthesis.getVoices()
            : [];

        const egyptianVoice =
            voices.find((v) =>
                String(v.lang || "").toLowerCase().startsWith("ar-eg")
            ) ||
            voices.find((v) =>
                String(v.lang || "").toLowerCase().startsWith("ar")
            );

        if (egyptianVoice) utter.voice = egyptianVoice;

        utter.onend = () => resolve(true);
        utter.onerror = () => resolve(false);

        window.speechSynthesis.speak(utter);
    });
}

async function speakCoachReply(data) {
    stopAllAudio();
    const myToken = activeTtsToken;

    let arabicAudioBase64 = data?.arabicAudioBase64 || "";
    let arabicAudioMimeType = data?.arabicAudioMimeType || "audio/wav";

    if (data?.audioPending && (data?.feedbackSpoken || data?.feedbackAr)) {
        try {
            const resp = await fetch(`${API_BASE}/api/coach-audio`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    feedbackAr: data.feedbackSpoken || data.feedbackAr
                })
            });

            if (resp.ok) {
                const audioData = await resp.json();
                arabicAudioBase64 = audioData.arabicAudioBase64 || "";
                arabicAudioMimeType =
                    audioData.arabicAudioMimeType || arabicAudioMimeType;
            }
        } catch (_) { }
    }

    if (myToken !== activeTtsToken) return;

    let arabicPlayed = false;

    if (arabicAudioBase64) {
        arabicPlayed = await playAudioBase64Async(
            arabicAudioBase64,
            arabicAudioMimeType
        );
    }

    if (myToken !== activeTtsToken) return;
    if (data?.combinedAudio && arabicPlayed) return;

    if (!arabicPlayed && data?.feedbackAr) {
        await playBrowserEgyptianFallback(data.feedbackAr);
    }

    if (myToken !== activeTtsToken) return;
    if (data?.combinedAudio) return;

    if (data?.audioBase64) {
        await playAudioBase64Async(
            data.audioBase64,
            data.audioMimeType || "audio/mpeg"
        );
        return;
    }

    if (data?.germanReply) {
        playBrowserGermanFallback(
            data.germanReply,
            1.12,
            state.readerVoiceGender
        );
    }
}
async function speakGerman(text, rate = 0.85, voiceGender = "auto") {
    const clean = String(text || "").trim();
    if (!clean) return;

    stopAllAudio();
    const myToken = activeTtsToken;

    const cacheKey = `${voiceGender}__${clean}__${rate}`;
    if (ttsCache.has(cacheKey)) {
        const cached = ttsCache.get(cacheKey);
        if (myToken === activeTtsToken) {
            playAudioBase64(cached.audioBase64, cached.audioMimeType || "audio/mpeg", clean, rate, voiceGender);
        }
        return;
    }

    // ✅ ننتظر الـ API الأول (بدون تشغيل صوت المتصفح) — صوت واحد فقط
    try {
        const controller = new AbortController();
        activeTtsAbortController = controller;
        const timeoutId = setTimeout(() => controller.abort(), 20000);
        const res = await fetch(`${API_BASE}/api/tts-de`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: clean, speed: rate, voiceGender }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (activeTtsAbortController === controller) activeTtsAbortController = null;

        // لو المستخدم شغّل صوت تاني في النص → نلغي ده
        if (myToken !== activeTtsToken) return;

        if (res.ok) {
            const data = await res.json();
            if (data?.audioBase64) {
                ttsCache.set(cacheKey, data);
                if (myToken !== activeTtsToken) return;
                playAudioBase64(data.audioBase64, data.audioMimeType || "audio/mpeg", "", rate, voiceGender);
                return;
            }
        }
    } catch (_) { }

    // لو الـ API فشل أو انتهى الوقت → صوت المتصفح فقط
    if (myToken !== activeTtsToken) return;
    playBrowserGermanFallback(clean, rate, voiceGender);
}

function normalizeArabicText(raw) {
    return String(raw || "")
        .replace(/[إأآا]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[\u064B-\u065F]/g, "")
        .trim();
}

const QUICK_PHRASES_AR = {
    "hallo, liebe freunde": "مرحباً أيها الأصدقاء الأعزاء",
    "hallo liebe freunde": "مرحباً أيها الأصدقاء الأعزاء",
    "guten morgen": "صباح الخير",
    "guten tag": "نهارك سعيد",
    "guten abend": "مساء الخير",
    "wie geht es dir": "كيف حالك؟",
    "wie geht es ihnen": "كيف حال حضرتك؟",
    "wie heißt du": "ما اسمك؟",
    "woher kommst du": "من أين أنت؟",
    "ich heiße ahmed": "اسمي أحمد",
    "ich komme aus ägypten": "أنا من مصر",
    "ich bin neu hier": "أنا جديد هنا",
    "wo ist mein platz": "أين مكاني؟",
    "ich möchte bitte einen kaffee": "أريد قهوة من فضلك",
    "danke schön": "شكراً جزيلاً",
    "bitte schön": "على الرحب والسعة",
    "hier ist mein reisepass": "هذا جواز سفري",
    "ich verstehe das": "أنا أفهم هذا",
    "kannst du das bitte noch einmal sagen": "هل يمكنك أن تقول هذا مرة أخرى من فضلك؟",
    "ich lerne jeden tag deutsch": "أتعلم الألمانية كل يوم"
};

function segmentGermanGluedText(glued, knownSet) {
    const s = String(glued || "").toLowerCase();
    if (!s || s.length < 6) return [s];
    const n = s.length;
    const dp = new Array(n + 1).fill(null);
    dp[0] = [];
    for (let i = 0; i < n; i += 1) {
        if (!dp[i]) continue;
        for (let j = i + 2; j <= n; j += 1) {
            const piece = s.slice(i, j);
            if (knownSet.has(piece) || j - i <= 3) {
                const candidate = [...dp[i], piece];
                if (!dp[j] || candidate.length < dp[j].length) {
                    dp[j] = candidate;
                }
            }
        }
    }
    if (dp[n] && dp[n].length > 1) return dp[n];
    return [s];
}

function localQuickTranslate(text, direction = "de-to-ar") {
    const clean = String(text || "").trim();
    if (!clean) return "";
    const lower = clean.toLowerCase();

    if (direction === "ar-to-de") {
        const norm = normalizeArabicText(clean);

        const hasLive = /(اعي|اعيش|عايش|اسكن|ساكن|مقيم)/.test(norm);
        const hasNow = /(الان|دلوقتي|حالا)/.test(norm);
        const hasSaudi = /(السعوديه|سعوديه|الرياض|جده|القصيم|الرس)/.test(norm);
        const hasEgypt = /(مصر|القاهره|اسكندريه)/.test(norm);
        const hasGermany = /(المانيا|برلين|ميونخ)/.test(norm);
        const hasWork = /(اعمل|بشتغل|شغال|وظيفه|شركه)/.test(norm);
        const hasLearn = /(اتعلم|بتعلم|ادرس|بدرس|اذاكر|بذاكر)/.test(norm);
        const hasGermanLang = /(الماني|المانيه)/.test(norm);
        const hasWant = /(اريد|عايز|اود|محتاج)/.test(norm);

        const timePart = hasNow ? " jetzt" : norm.includes("كل يوم") ? " jeden Tag" : "";
        let placePart = "";
        if (hasSaudi) placePart = " in Saudi-Arabien";
        else if (hasEgypt) placePart = " in Ägypten";
        else if (hasGermany) placePart = " in Deutschland";

        if (hasLive) {
            const verb = /(اسكن|ساكن|مقيم)/.test(norm) ? "wohne" : "lebe";
            return `Ich ${verb}${timePart}${placePart}.`.replace(/\s+/g, " ").trim();
        }

        if (hasWork) {
            return `Ich arbeite${timePart}${placePart}.`.replace(/\s+/g, " ").trim();
        }

        if (hasLearn || hasGermanLang) {
            const subj = hasGermanLang ? " Deutsch" : "";
            return `Ich lerne${timePart}${subj}.`.replace(/\s+/g, " ").trim();
        }

        if (hasWant) {
            if (norm.includes("قهوه")) return "Ich möchte bitte einen Kaffee.";
            if (norm.includes("ماء") || norm.includes("ميه")) return "Ich möchte bitte ein Wasser.";
            return `Ich möchte${placePart}.`.replace(/\s+/g, " ").trim();
        }

        if (norm.includes("اسمي")) {
            const m = clean.match(/اسمي\s+([^\s،.]+)/);
            const person = m ? m[1] : "Ahmed";
            return `Ich heiße ${person}${placePart}.`.replace(/\s+/g, " ").trim();
        }

        if (norm.includes("عمري") || norm.includes("سنه")) {
            const num = clean.match(/\d+/);
            return num ? `Ich bin ${num[0]} Jahre alt.` : "Ich bin einunddreißig Jahre alt.";
        }

        const tokens = norm.split(/\s+/).filter(Boolean);
        const translatedTokens = [];
        tokens.forEach((tok) => {
            if (AR_TO_DE_WORDS[tok]) {
                translatedTokens.push(AR_TO_DE_WORDS[tok]);
            }
        });

        if (placePart && !translatedTokens.includes(placePart.trim().split(" ").pop())) {
            translatedTokens.push(placePart.trim());
        }

        if (translatedTokens.length) {
            return `${translatedTokens.join(" ").replace(/\s+/g, " ").trim()}.`;
        }
        return "Ich verstehe das.";
    }

    const normalizedPhrase = lower
        .replace(/[.,!?;:()"'«»„“]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    if (QUICK_PHRASES_AR[normalizedPhrase]) {
        return QUICK_PHRASES_AR[normalizedPhrase];
    }

    const numMatch = lower.match(/\b(einunddreißig|dreißig|zwanzig|fünfundzwanzig|\d+)\b/);
    if (lower.includes("ich bin") && (lower.includes("jahre") || lower.includes("jahra") || lower.includes("alt"))) {
        return numMatch ? `أنا عمري (${numMatch[1]}) سنة.` : "أنا عمري ... سنة.";
    }
    if (lower.includes("lebe") && lower.includes("saudi-arabien")) return "أعيش في السعودية.";
    if (lower.includes("ich heiße") && lower.includes("ägypten")) return "اسمي أحمد وأنا من مصر.";
    if (lower.includes("hallo") && lower.includes("wie heißt du")) return "أهلاً! ما اسمك ومن أين أنت؟";
    if (lower.includes("kaffee")) return "أريد قهوة من فضلك.";
    if (lower.includes("reisepass")) return "هذا جواز سفري.";
    if (lower.includes("platz")) return "أين مكاني؟";
    if (lower.includes("plan")) return "لدينا اليوم خطة واضحة.";

    const cleanPhrase = clean.replace(/\s+/g, " ").trim();
    let words = cleanPhrase.toLowerCase().split(/\s+/).filter(Boolean);

    if (words.length === 1 && words[0].length >= 8) {
        const knownSet = new Set(Object.keys(WORD_MEANINGS_AR));
        const segmented = segmentGermanGluedText(words[0], knownSet);
        if (segmented.length > 1) {
            words = segmented;
        }
    }

    const translatedParts = [];
    const unmappedWords = [];

    for (let i = 0; i < words.length; i += 1) {
        const rawTok = words[i];
        const tok = rawTok.replace(/[.,!?;:()"'«»„“]/g, "");
        if (!tok) continue;
        if (WORD_MEANINGS_AR[tok]) {
            translatedParts.push(WORD_MEANINGS_AR[tok]);
        } else {
            unmappedWords.push(rawTok);
        }
    }

    if (translatedParts.length >= 2) {
        return translatedParts.join(" ");
    }
    if (translatedParts.length === 1 && unmappedWords.length === 0) {
        return translatedParts[0];
    }
    if (translatedParts.length === 1) {
        return `${translatedParts[0]} (${unmappedWords.join(" ")})`;
    }
    if (unmappedWords.length) {
        return `الكلمات: ${unmappedWords.join(" ")}`;
    }
    return cleanPhrase;
}

// ============================================================================
// [05] SINGLE-WORD ISOLATION, CLICK POPOVER, SMART CLASSIFICATION & SINGLE-PAGE PDF
// ============================================================================
function extractSingleWord(ev, rawWordOrSpanText) {
    const fullStr = String(rawWordOrSpanText || "").trim();
    if (!fullStr) return "";

    const tokens = fullStr
        .split(/\s+/)
        .map((t) => t.replace(/^[.,!?;:()"'«»„“]+|[.,!?;:()"'«»„“]+$/g, "").trim())
        .filter(Boolean);

    if (!tokens.length) return "";
    if (tokens.length === 1) return tokens[0];

    const targetEl = ev?.currentTarget instanceof Element ? ev.currentTarget : null;
    if (targetEl && typeof ev?.clientX === "number") {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0) {
            const ratio = Math.max(0, Math.min(0.999, (ev.clientX - rect.left) / rect.width));
            const approxIdx = Math.min(tokens.length - 1, Math.floor(ratio * tokens.length));
            return tokens[approxIdx] || tokens[0];
        }
    }

    return tokens[0];
}

function classifyWordOnClick(word) {
    const clean = String(word || "").trim().replace(/[.,!?;:()"'«»„“]/g, "");
    const lower = clean.toLowerCase();

    const knownVerb = findMatchingVerb(clean);
    const verbLikeSet = new Set([
        "komme", "kommst", "kommt", "kommen",
        "heiße", "heißt", "heißen",
        "bin", "bist", "ist", "sind", "seid",
        "habe", "hast", "hat", "haben", "habt",
        "will", "willst", "wollen", "möchte",
        "erzählen", "erzählt", "langweilt", "kennt", "vorkommt",
        "geht", "gelingt", "fällt", "erlebt", "wird", "meint", "denkt",
        "zeige", "zeigt", "fragen", "fragt", "antwortet",
        "bleibe", "bleibt", "lernt", "schreibt", "macht",
        "lebe", "wohne", "arbeite", "aufstehen", "ausgetrieben",
        "werden", "kennen", "kommen", "gelingen", "erzählen", "sprechen", "wohnt"
    ]);

    if (
        knownVerb ||
        verbLikeSet.has(lower) ||
        (/(en|ern|eln|st|te|tet)$/.test(lower) && /^[a-zäöüß]+$/.test(clean) && clean[0] === lower[0])
    ) {
        return {
            destination: "verbs",
            typeLabel: "فعل (Verb)",
            reason: "يبدو كفعل — الأنسب إرساله لقسم الأفعال"
        };
    }

    const isCapitalizedNoun = /^[A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]+$/.test(clean);
    const guessedArt = getArticleGuess(clean);
    if (isCapitalizedNoun || guessedArt) {
        return {
            destination: "vault",
            typeLabel: "اسم (Nomen)",
            reason: guessedArt ? `اسم بأداة (${guessedArt}) — الأنسب لخزان الكلمات` : "اسم يبدأ بحرف كبير — الأنسب لخزان الكلمات"
        };
    }

    return {
        destination: "vault",
        typeLabel: "كلمة عادية / أداة",
        reason: "كلمة عامة — الأنسب حفظها في خزان الكلمات"
    };
}

function lookupArabicMeaning(word) {
    const single = String(word || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").toLowerCase();
    return WORD_MEANINGS_AR[single] || "";
}

function resolveMeaning(word, providedMeaning = "") {
    const cleanProvided = String(providedMeaning || "").trim();
    if (cleanProvided && cleanProvided !== "عنصر محفوظ") return cleanProvided;
    return lookupArabicMeaning(word) || cleanProvided || "معنى غير محدد";
}

function getArticleGuess(word) {
    const clean = String(word || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").toLowerCase();
    if (["reisepass", "pass", "platz", "plan", "kaffee", "tisch", "ausgang", "koffer", "tag", "satz", "spaß", "freund", "bär", "bären", "brief", "name", "beruf", "flughafen", "mann", "problem"].includes(clean)) {
        return "der";
    }
    if (["lösung", "arbeit", "zeit", "wochen", "geschichte", "welt", "freunde", "langeweile", "pauke", "trompete", "stadt", "sprache", "frau", "hilfe", "frage", "antwort"].includes(clean)) return "die";
    if (["wasser", "ziel", "wort", "zimmer", "buch", "glück", "land", "alter", "jahr", "deutschland", "ägypten", "berlin", "kairo"].includes(clean)) return "das";
    return "";
}

function classifyVaultGender(item) {
    const art = String(item?.article || "").trim().toLowerCase();
    if (art === "adj") return "adj";
    if (art === "der" || art === "das" || art === "die") return art;

    const firstTok = String(item?.word || "").trim().split(/\s+/)[0].toLowerCase();
    if (firstTok === "der" || firstTok === "das" || firstTok === "die") return firstTok;

    const guessed = getArticleGuess(item?.word || "");
    if (guessed === "der" || guessed === "das" || guessed === "die") return guessed;

    return "der";
}

function formatWordWithArticle(item) {
    const rawWord = String(item?.word || "").trim();
    if (!rawWord) return "";
    const gender = classifyVaultGender(item);
    const firstTok = rawWord.split(/\s+/)[0].toLowerCase();
    if (["der", "das", "die"].includes(firstTok)) return rawWord;
    const savedArticle = String(item?.article || "").trim().toLowerCase();
    const art = ["der", "das", "die"].includes(savedArticle) ? savedArticle : gender;
    if (["der", "das", "die"].includes(art)) return `${art} ${rawWord}`;
    return rawWord;
}

function findMatchingVerb(rawToken) {
    const clean = String(rawToken || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim().toLowerCase();
    if (!clean) return null;

    return (
        state.verbs.find((v) => {
            if (String(v.infinitive || "").toLowerCase() === clean) return true;
            const forms = v.forms || {};
            return Object.values(forms).some((formVal) => {
                const parts = String(formVal || "").toLowerCase().replace(/\.\.\./g, " ").split(/\s+/);
                return parts.includes(clean);
            });
        }) || null
    );
}

function isWordAlreadySaved(rawWord) {
    const clean = String(rawWord || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim().toLowerCase();
    if (!clean) return false;
    const inVault = state.vault.some((v) => {
        const vw = String(v.word || "").toLowerCase();
        return vw === clean || vw.endsWith(` ${clean}`);
    });
    if (inVault) return true;
    return Boolean(findMatchingVerb(clean));
}

function isWordSavedAsVerb(rawWord) {
    const clean = String(rawWord || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim().toLowerCase();
    if (!clean) return false;

    if (findMatchingVerb(clean)) return true;

    const byPages = state.pageSavedWords || {};
    for (const bKey of Object.keys(byPages)) {
        const pageMap = byPages[bKey] || {};
        for (const pKey of Object.keys(pageMap)) {
            const list = pageMap[pKey] || [];
            for (const item of list) {
                if (String(item?.type || "").toLowerCase() === "verb") {
                    const itemWord = String(item?.word || "").trim().toLowerCase();
                    if (itemWord === clean) return true;
                }
            }
        }
    }
    return false;
}

function isWordInVault(rawWord) {
    const clean = String(rawWord || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim().toLowerCase();
    if (!clean) return false;

    if (
        state.vault.some((v) => {
            const vw = String(v.word || "").toLowerCase();
            return vw === clean || vw.endsWith(` ${clean}`);
        })
    ) {
        return true;
    }

    const byPages = state.pageSavedWords || {};
    for (const bKey of Object.keys(byPages)) {
        const pageMap = byPages[bKey] || {};
        for (const pKey of Object.keys(pageMap)) {
            const list = pageMap[pKey] || [];
            for (const item of list) {
                if (String(item?.type || "noun").toLowerCase() === "verb") continue;
                const itemWord = String(item?.word || "").trim().toLowerCase();
                if (itemWord === clean) return true;
            }
        }
    }
    return false;
}

// ✅ تلوين الكلمات المحفوظة (der أزرق / die وردي / das أخضر / فعل برتقالي)
function getWordHighlightColors(word) {
    const clean = String(word || "").trim().replace(/[.,!?;:()"'«»„“]/g, "").toLowerCase();
    if (!clean) return null;

    if (isWordSavedAsVerb(clean)) {
        return { bg: "rgba(251, 191, 36, 0.28)", border: "#f59e0b", color: "#fbbf24", type: "verb" };
    }
    if (isWordInVault(clean)) {
        const art = getArticleGuess(clean) || classifyVaultGender({ word: clean });
        if (art === "die") return { bg: "rgba(236, 72, 153, 0.22)", border: "#ec4899", color: "#f472b6", type: "die" };
        if (art === "das") return { bg: "rgba(16, 185, 129, 0.22)", border: "#10b981", color: "#34d399", type: "das" };
        return { bg: "rgba(59, 130, 246, 0.22)", border: "#3b82f6", color: "#60a5fa", type: "der" };
    }
    return null;
}

function refreshSavedWordsHighlightInPdf(containerRoot = null) {
    const root = containerRoot || $("pdf-single-page-stage") || $("reading-text");
    if (!root) return;
    const active = Boolean(state.highlightSavedWordsInPdf);
    root.querySelectorAll("[data-clean-word]").forEach((el) => {
        const w = el.getAttribute("data-clean-word") || "";
        if (!active) {
            el.style.backgroundColor = "";
            el.style.color = "";
            el.style.borderBottom = "";
            return;
        }
        const hl = getWordHighlightColors(w);
        if (hl) {
            el.style.backgroundColor = hl.bg;
            el.style.color = hl.color;
            el.style.borderBottom = `2px solid ${hl.border}`;
            el.style.borderRadius = "3px";
        } else {
            el.style.backgroundColor = "";
            el.style.color = "";
            el.style.borderBottom = "";
            el.style.borderRadius = "0";
        }
    });
}

function addWordAsVerbToStore(rawWord, providedMeaning = "") {
    const clean = String(rawWord || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim();
    if (!clean) return null;

    const lower = clean.toLowerCase();
    const existing = state.verbs.find((v) => String(v.infinitive || "").toLowerCase() === lower);
    if (existing) {
        state.selectedVerbInfinitive = existing.infinitive;
        saveState();
        renderVerbs();
        refreshSavedWordsHighlightInPdf();
        return existing;
    }

    let infinitive = lower;
    let type = "regular";
    if (lower.startsWith("auf") && lower.length > 5) {
        type = "compound";
        infinitive = lower.endsWith("en") ? lower : `${lower}en`;
    } else if (!lower.endsWith("en")) {
        infinitive = lower.endsWith("n") ? `${lower}e` : `${lower}en`;
    }

    const meaning = resolveMeaning(clean, providedMeaning) || "فعل مضاف من القراءة";
    const newVerb = {
        infinitive,
        type,
        meaning,
        forms: conjugateVerb(infinitive, type)
    };

    state.verbs.push(newVerb);
    state.selectedVerbInfinitive = newVerb.infinitive;
    saveState();
    renderVerbs();
    updateBadges();
    refreshSavedWordsHighlightInPdf();
    return newVerb;
}

function recordSavedWordOnPage(bookId, pageNum, word, meaning, itemType = "noun") {
    const bKey = String(bookId || "default-book");
    const pKey = String(pageNum || 1);
    if (!state.pageSavedWords || typeof state.pageSavedWords !== "object") state.pageSavedWords = {};
    if (!state.pageSavedWords[bKey]) state.pageSavedWords[bKey] = {};
    if (!Array.isArray(state.pageSavedWords[bKey][pKey])) state.pageSavedWords[bKey][pKey] = [];

    const cleanWord = String(word || "").trim().split(/\s+/)[0];
    if (!cleanWord) return;

    const exists = state.pageSavedWords[bKey][pKey].some(
        (w) => String(w.word || "").toLowerCase() === cleanWord.toLowerCase()
    );
    if (!exists) {
        state.pageSavedWords[bKey][pKey].push({
            word: cleanWord,
            meaning: resolveMeaning(cleanWord, meaning),
            type: itemType === "verb" ? "verb" : "noun"
        });
        saveState();
    }
}

function getPreviousSavedWordsPool(bookId, currentPage) {
    const bKey = String(bookId || "default-book");
    const byPage = state.pageSavedWords?.[bKey] || {};
    const pool = [];
    const seen = new Set();
    Object.keys(byPage).forEach((pStr) => {
        const pNum = Number(pStr);
        if (pNum <= currentPage) {
            (byPage[pStr] || []).forEach((w) => {
                const cleanWord = String(w.word || "").trim();
                if (!cleanWord) return;
                const lowKey = cleanWord.toLowerCase();
                if (seen.has(lowKey)) return;
                seen.add(lowKey);
                pool.push({ ...w, fromPage: pNum });
            });
        }
    });
    return pool;
}

function buildVerbMeaningQuestionOptions(verbItem, allPool) {
    const optionsSet = new Set([verbItem.meaning]);
    allPool.forEach((p) => {
        if (optionsSet.size < 4 && p.meaning && p.meaning !== verbItem.meaning) {
            optionsSet.add(p.meaning);
        }
    });
    ["جواز السفر", "مخرج", "طاولة", "قهوة", "يستيقظ", "يسأل", "خطة", "قصة"].forEach((fallbackMean) => {
        if (optionsSet.size < 4 && fallbackMean !== verbItem.meaning) {
            optionsSet.add(fallbackMean);
        }
    });
    return Array.from(optionsSet).sort((a, b) => a.localeCompare(b, "ar"));
}

function buildVerbConjugationQuestion(verbItem) {
    const verbInfinitive = String(verbItem.word || verbItem.infinitive || "").trim();
    const verbObj = findMatchingVerb(verbInfinitive);
    if (!verbObj || !verbObj.forms) return null;
    const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
    const correctForm = String(verbObj.forms[pronounPick] || "").trim();
    if (!correctForm) return null;

    const otherForms = [];
    PRONOUNS.forEach((pr) => {
        const f = String(verbObj.forms[pr] || "").trim();
        if (f && f !== correctForm && !otherForms.includes(f)) otherForms.push(f);
    });
    const optionsSet = new Set([correctForm]);
    otherForms.slice(0, 3).forEach((f) => optionsSet.add(f));
    while (optionsSet.size < 4) {
        optionsSet.add(`${pronounPick}?`);
    }

    return {
        pronoun: pronounPick,
        correctForm,
        options: Array.from(optionsSet).sort((a, b) => a.localeCompare(b, "de"))
    };
}

function openPageGateQuizModal(stageEl, bookId, currentPage, targetPage, onPassed) {
    const prevPool = getPreviousSavedWordsPool(bookId, currentPage);
    if (!prevPool.length) {
        onPassed();
        return;
    }

    const oldOverlay = document.getElementById("pdf-page-gate-quiz-overlay");
    if (oldOverlay) oldOverlay.remove();

    const questionItem = prevPool[Math.floor(Math.random() * prevPool.length)];
    const optionsSet = new Set([questionItem.meaning]);
    prevPool.forEach((p) => {
        if (optionsSet.size < 4 && p.meaning && p.meaning !== questionItem.meaning) {
            optionsSet.add(p.meaning);
        }
    });
    ["جواز السفر", "مخرج", "طاولة", "قهوة", "يستيقظ", "يسأل"].forEach((fallbackMean) => {
        if (optionsSet.size < 4 && fallbackMean !== questionItem.meaning) {
            optionsSet.add(fallbackMean);
        }
    });
    const choices = Array.from(optionsSet).sort((a, b) => a.localeCompare(b, "ar"));

    const overlay = document.createElement("div");
    overlay.id = "pdf-page-gate-quiz-overlay";
    overlay.style.cssText =
        "position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:16px;";

    const countInCurrent = (state.pageSavedWords?.[bookId]?.[String(currentPage)] || []).length;

    overlay.innerHTML = `
    <div style="width:100%;max-width:560px;padding:20px;border-radius:16px;background:rgba(15,23,42,0.99);border:2px solid #f59e0b;box-shadow:0 20px 48px rgba(0,0,0,0.7);color:#f8fafc;display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:#fbbf24;font-size:16px;">🔒 اختبار قبل الانتقال للصفحة ${targetPage}</strong>
        <span style="font-size:12px;color:#cbd5e1;">حفظت ${countInCurrent} كلمات في صفحة ${currentPage}</span>
      </div>
      <div style="font-size:14px;color:#e2e8f0;line-height:1.7;">
        ما معنى الكلمة التي حفظتها (صفحة ${questionItem.fromPage}):
        <strong dir="ltr" style="color:#38bdf8;font-size:18px;margin-right:6px;">${escapeHtml(questionItem.word)}</strong>؟
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
        ${choices.map(
        (ch) => `<button type="button" class="pq-choice-btn" data-val="${escapeHtml(ch)}" style="padding:10px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:#0f172a;color:#f8fafc;font-weight:700;cursor:pointer;">${escapeHtml(ch)}</button>`
    ).join("")}
      </div>
      <div id="pq-feedback" style="min-height:20px;font-size:13px;color:#fca5a5;"></div>
    </div>
  `;

    document.body.appendChild(overlay);

    overlay.querySelectorAll(".pq-choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const chosen = btn.getAttribute("data-val") || "";
            if (chosen === questionItem.meaning) {
                if (!state.unlockedPagesAfterQuiz || typeof state.unlockedPagesAfterQuiz !== "object") {
                    state.unlockedPagesAfterQuiz = {};
                }
                if (!state.unlockedPagesAfterQuiz[bookId]) state.unlockedPagesAfterQuiz[bookId] = {};
                state.unlockedPagesAfterQuiz[bookId][String(targetPage)] = true;
                saveState();
                overlay.remove();
                onPassed();
            } else {
                const fb = overlay.querySelector("#pq-feedback");
                if (fb) fb.textContent = `❌ ليست هذه؛ جرّب اختيار المعنى الصحيح للكلمة "${questionItem.word}".`;
            }
        });
    });
}

function hideVerbPopover() {
    const pop = $("verb-hover-popover");
    if (pop) {
        pop.classList.add("hidden");
        pop.style.display = "none";
    }
}

function showVerbPopoverForEvent(ev, verbObj) {
    const pop = $("verb-hover-popover");
    if (!pop || !verbObj) return;

    const forms = verbObj.forms || {};
    const rowsHtml = PRONOUNS.map(
        (pr) =>
            `<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0;border-bottom:1px dashed rgba(148,163,184,0.2);">
        <span dir="ltr" style="color:#94a3b8;">${escapeHtml(pr)}</span>
        <strong dir="ltr" style="color:#38bdf8;">${escapeHtml(forms[pr] || "")}</strong>
      </div>`
    ).join("");

    pop.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
      <strong dir="ltr" style="font-size:14px;color:#fbbf24;">${escapeHtml(verbObj.infinitive)}</strong>
      <span style="font-size:11px;color:#cbd5e1;">${escapeHtml(verbObj.meaning || "")}</span>
    </div>
    <div>${rowsHtml}</div>
  `;

    pop.classList.remove("hidden");
    pop.style.display = "block";

    const rect = pop.getBoundingClientRect();
    const popW = rect.width || 240;
    const popH = rect.height || 180;
    let left = (ev.clientX || 120) - popW / 2;
    let top = (ev.clientY || 120) - popH - 14;

    if (left < 10) left = 10;
    if (left + popW > window.innerWidth - 10) left = window.innerWidth - popW - 10;
    if (top < 10) top = (ev.clientY || 120) + 18;

    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
}

// ✅ Tooltip صغير عند Hover على كلمة (كلمة + ترجمة + نوع)
function ensureWordHoverTooltip() {
    let tip = $("word-hover-tooltip");
    if (tip) return tip;
    tip = document.createElement("div");
    tip.id = "word-hover-tooltip";
    tip.style.cssText =
        "position:fixed;z-index:9998;pointer-events:none;display:none;padding:6px 10px;border-radius:8px;background:rgba(2,6,23,0.98);border:1px solid #38bdf8;box-shadow:0 8px 20px rgba(0,0,0,0.5);color:#f8fafc;font-size:12px;font-weight:700;max-width:260px;";
    document.body.appendChild(tip);
    return tip;
}

function showWordHoverTooltip(ev, rawWord) {
    const clean = String(rawWord || "").trim().split(/\s+/)[0].replace(/[.,!?;:()"'«»„“]/g, "").trim();
    if (!clean) return;
    const tip = ensureWordHoverTooltip();
    const meaning = lookupArabicMeaning(clean) || localQuickTranslate(clean, "de-to-ar") || "—";
    const cls = classifyWordOnClick(clean);
    const isVerb = cls.destination === "verbs";
    const typeLabel = isVerb ? "⚡ فعل" : `📚 ${cls.typeLabel}`;
    const typeColor = isVerb ? "#fbbf24" : "#7dd3fc";

    tip.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
        <span dir="ltr" style="color:#38bdf8;font-size:13px;">${escapeHtml(clean)}</span>
        <span style="color:${typeColor};font-size:10px;">${escapeHtml(typeLabel)}</span>
      </div>
      <div style="color:#fbbf24;font-size:12px;margin-top:2px;">${escapeHtml(meaning)}</div>
    `;

    tip.style.display = "block";
    const rect = tip.getBoundingClientRect();
    const w = rect.width || 200;
    const h = rect.height || 44;
    let left = (ev.clientX || 200) - w / 2;
    let top = (ev.clientY || 200) - h - 8;
    if (left < 10) left = 10;
    if (left + w > window.innerWidth - 10) left = window.innerWidth - w - 10;
    if (top < 10) top = (ev.clientY || 200) + 16;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
}

function hideWordHoverTooltip() {
    const tip = $("word-hover-tooltip");
    if (tip) tip.style.display = "none";
}

function ensureWordFloatingPopover() {
    let box = $("word-floating-translation-popover");
    if (box) return box;

    box = document.createElement("div");
    box.id = "word-floating-translation-popover";
    box.style.cssText =
        "position:fixed;z-index:9999;display:none;min-width:250px;max-width:340px;padding:11px 13px;border-radius:12px;background:rgba(15,23,42,0.98);border:1.5px solid #38bdf8;box-shadow:0 12px 28px rgba(0,0,0,0.55);color:#f8fafc;font-size:13px;line-height:1.5;";
    document.body.appendChild(box);

    return box;
}

async function showWordFloatingPopover(ev, rawWordOrSpanText) {
    const singleWord = extractSingleWord(ev, rawWordOrSpanText)
        .split(/\s+/)[0]
        .replace(/[.,!?;:()"'«»„“]/g, "")
        .trim();

    if (!singleWord) return;

    const box = ensureWordFloatingPopover();
    const classification = classifyWordOnClick(singleWord);
    const art = getArticleGuess(singleWord) || "der";
    const displayWithArt = singleWord.toLowerCase().startsWith(`${art} `)
        ? singleWord
        : `${art} ${singleWord}`;

    const localMeaning =
        lookupArabicMeaning(singleWord) ||
        localQuickTranslate(singleWord, "de-to-ar") ||
        "جاري الترجمة...";

    const inVault = state.vault.some((v) => {
        const vw = String(v.word || "").trim().toLowerCase();
        return vw === singleWord.toLowerCase() || vw === displayWithArt.toLowerCase();
    });
    const matchedVerb = findMatchingVerb(singleWord);

    const isVerbRecommended = classification.destination === "verbs";
    const primaryBtnStyle =
        "padding:6px 12px;border-radius:8px;border:2px solid #34d399;background:rgba(16,185,129,0.36);color:#ecfdf5;font-size:12px;font-weight:800;cursor:pointer;";
    const primaryVerbBtnStyle =
        "padding:6px 12px;border-radius:8px;border:2px solid #fbbf24;background:rgba(245,158,11,0.4);color:#fffbeb;font-size:12px;font-weight:800;cursor:pointer;";

    const primaryActionHtml = isVerbRecommended
        ? `<button type="button" class="wf-verb-btn" style="${primaryVerbBtnStyle}">${matchedVerb ? "⚡ للأفعال (موجود)" : "⚡ حفظ كفعل في الأفعال"}</button>`
        : `<button type="button" class="wf-save-btn" style="${primaryBtnStyle}">${inVault ? "✓ في الخزان" : "+ حفظ في الخزان"}</button>`;

    box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
      <strong dir="ltr" style="color:#38bdf8;font-size:15px;">${escapeHtml(singleWord)}</strong>
      <span style="padding:2px 7px;border-radius:6px;background:rgba(56,189,248,0.16);color:#7dd3fc;font-size:11px;font-weight:700;">${escapeHtml(classification.typeLabel)}</span>
    </div>
    <div class="wf-meaning-text" style="color:#fbbf24;font-weight:700;margin-bottom:4px;">${escapeHtml(localMeaning)}</div>
    <div style="color:#94a3b8;font-size:11px;margin-bottom:8px;">${escapeHtml(classification.reason)}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
      ${primaryActionHtml}
      <button type="button" class="wf-speak-btn" style="padding:5px 9px;border-radius:7px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;font-size:12px;cursor:pointer;">🔊</button>
      <button type="button" class="wf-close-btn" style="padding:5px 8px;border-radius:7px;border:1px solid rgba(248,113,113,0.35);background:rgba(127,29,29,0.25);color:#fca5a5;font-size:11px;cursor:pointer;">✕</button>
    </div>
  `;

    box.style.display = "block";
    const rect = box.getBoundingClientRect();
    const popW = rect.width || 260;
    const popH = rect.height || 115;
    let left = (ev.clientX || 140) - popW / 2;
    let top = (ev.clientY || 140) - popH - 14;

    if (left < 10) left = 10;
    if (left + popW > window.innerWidth - 10) left = window.innerWidth - popW - 10;
    if (top < 10) top = (ev.clientY || 140) + 18;

    box.style.left = `${left}px`;
    box.style.top = `${top}px`;

    const { voiceGender, rate } = getEffectiveVoiceAndRate();
    speakGerman(singleWord, rate, voiceGender);

    let finalMeaning = localMeaning;
    if (!lookupArabicMeaning(singleWord)) {
        const apiTrans = await translateTextApi(singleWord, "de-to-ar");
        if (apiTrans && !apiTrans.startsWith("ترجمة:")) {
            finalMeaning = apiTrans;
            const mEl = box.querySelector(".wf-meaning-text");
            if (mEl) mEl.textContent = finalMeaning;
        }
    }

    box.querySelector(".wf-close-btn")?.addEventListener("click", (cEv) => {
        cEv.stopPropagation();
        box.style.display = "none";
    });

    box.querySelector(".wf-speak-btn")?.addEventListener("click", (sEv) => {
        sEv.stopPropagation();
        const vr = getEffectiveVoiceAndRate();
        speakGerman(singleWord, vr.rate, vr.voiceGender);
    });

    box.querySelector(".wf-save-btn")?.addEventListener("click", (bEv) => {
        bEv.stopPropagation();
        const currentPage = Number(state.lastReadingPosition?.pageNum || 1);
        const currentBookId = String(state.lastReadingPosition?.itemId || "default-book");
        addToVault(displayWithArt, art, finalMeaning);
        recordSavedWordOnPage(currentBookId, currentPage, singleWord, finalMeaning, "noun");
        refreshSavedWordsHighlightInPdf();
        const btn = bEv.currentTarget;
        if (btn) btn.textContent = "✓ تم الحفظ في الخزان";
        if ($("read-last-saved-indicator")) {
            $("read-last-saved-indicator").textContent = `✓ تم حفظ (${singleWord}) في الخزان (صفحة ${currentPage})`;
        }
    });

    box.querySelector(".wf-verb-btn")?.addEventListener("click", (vEv) => {
        vEv.stopPropagation();
        const savedVerb = addWordAsVerbToStore(singleWord, finalMeaning);
        const currentPage = Number(state.lastReadingPosition?.pageNum || 1);
        const currentBookId = String(state.lastReadingPosition?.itemId || "default-book");
        recordSavedWordOnPage(currentBookId, currentPage, singleWord, finalMeaning, "verb");
        refreshSavedWordsHighlightInPdf();
        const btn = vEv.currentTarget;
        if (btn && savedVerb) btn.textContent = `✓ أضيف للأفعال (${savedVerb.infinitive})`;
        if ($("read-last-saved-indicator") && savedVerb) {
            $("read-last-saved-indicator").textContent = `⚡ تم إرسال الفعل (${savedVerb.infinitive}) لقسم الأفعال (صفحة ${currentPage})`;
        }
    });
}

// ✅ تحسين renderClickableWords: Hover Tooltip + Click Popover + تلوين
function renderClickableWords(container, text, onClickWord) {
    if (!container) return;
    container.innerHTML = "";
    String(text || "").split(/\s+/).filter(Boolean).forEach((tok) => {
        const clean = tok.replace(/[.,!?;:()"'«»„“]/g, "").trim();
        if (!clean) return;
        const span = document.createElement("span");
        span.className = "word-token";
        span.textContent = tok;
        span.setAttribute("data-clean-word", clean);
        span.style.cursor = "pointer";
        span.style.marginInlineEnd = "6px";
        span.style.transition = "background-color 0.2s";

        const art = getArticleGuess(clean);
        if (art) span.classList.add(art);

        // ✅ تطبيق التلوين حسب النوع
        if (state.highlightSavedWordsInPdf) {
            const hl = getWordHighlightColors(clean);
            if (hl) {
                span.style.backgroundColor = hl.bg;
                span.style.color = hl.color;
                span.style.borderBottom = `2px solid ${hl.border}`;
                span.style.borderRadius = "3px";
                span.classList.add("in-vault");
            }
        }

        span.addEventListener("mouseenter", (e) => {
            showWordHoverTooltip(e, clean);
            const matchedVerb = findMatchingVerb(clean);
            if (matchedVerb) showVerbPopoverForEvent(e, matchedVerb);
        });
        span.addEventListener("mousemove", (e) => {
            const tip = $("word-hover-tooltip");
            if (tip && tip.style.display === "block") {
                const rect = tip.getBoundingClientRect();
                const w = rect.width || 200;
                const h = rect.height || 44;
                let left = (e.clientX || 200) - w / 2;
                let top = (e.clientY || 200) - h - 8;
                if (left < 10) left = 10;
                if (left + w > window.innerWidth - 10) left = window.innerWidth - w - 10;
                if (top < 10) top = (e.clientY || 200) + 16;
                tip.style.left = `${left}px`;
                tip.style.top = `${top}px`;
            }
        });
        span.addEventListener("mouseleave", () => {
            hideWordHoverTooltip();
            hideVerbPopover();
        });

        span.addEventListener("click", (cEv) => {
            cEv.stopPropagation();
            hideWordHoverTooltip();
            showWordFloatingPopover(cEv, clean);
            if (typeof onClickWord === "function") onClickWord(clean);
            // تحديث التلوين بعد الحفظ (الـ popover هيحدث نفسه لما يحفظ)
        });
        container.appendChild(span);
    });
}

async function ensurePdfJsLoaded() {
    if (window.pdfjsLib) return window.pdfjsLib;
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        script.onload = () => {
            if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
                window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
            }
            resolve(window.pdfjsLib || null);
        };
        script.onerror = () => resolve(null);
        document.head.appendChild(script);
    });
}

async function ensureTesseractLoaded() {
    if (window.Tesseract) return window.Tesseract;
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        script.onload = () => resolve(window.Tesseract || null);
        script.onerror = () => resolve(null);
        document.head.appendChild(script);
    });
}

async function renderPdfPageToCanvas(pdf, pageNum, scale = 1.55) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    await page.render({ canvasContext: ctx, viewport }).promise;
    return canvas;
}

function isCleanGermanLine(line) {
    const words = String(line || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    if (!words.length) return false;
    const validGermanWords = words.filter((w) => /^[A-Za-zÄÖÜäöüß]{2,}[.,!?;:]*$/.test(w));
    return validGermanWords.length >= 3 && validGermanWords.length / words.length >= 0.55;
}

function cleanOcrGermanText(rawText) {
    const chunks = String(rawText || "")
        .split(/(?<=[.!?])\s+|\n+/)
        .map((s) => s.replace(/\s+/g, " ").trim())
        .filter(Boolean);
    return chunks.filter((chunk) => isCleanGermanLine(chunk)).join(" ").trim();
}

async function extractTextFromPdfSource(sourceOrFile, onProgress = null, startPage = 2, endPage = 8) {
    try {
        const pdfjsLib = await ensurePdfJsLoaded();
        if (!pdfjsLib) return "";

        let docParams = null;
        if (sourceOrFile instanceof File || sourceOrFile instanceof Blob) {
            docParams = { data: await sourceOrFile.arrayBuffer() };
        } else if (typeof sourceOrFile === "string" && sourceOrFile) {
            docParams = { url: sourceOrFile };
        } else {
            return "";
        }

        const pdf = await pdfjsLib.getDocument(docParams).promise;
        const totalPages = pdf.numPages || 1;
        const safeStart = Math.max(1, Math.min(totalPages, Number(startPage) || 1));
        const safeEnd = Math.max(safeStart, Math.min(totalPages, Number(endPage) || totalPages));

        const nativeChunks = [];
        for (let p = safeStart; p <= safeEnd; p += 1) {
            if (onProgress) onProgress(`فحص النص في صفحة ${p} من ${safeEnd}...`);
            const page = await pdf.getPage(p);
            const content = await page.getTextContent();
            const strings = (content.items || []).map((it) => it.str || "").filter(Boolean);
            if (strings.length) nativeChunks.push(strings.join(" "));
        }

        const nativeText = nativeChunks.join(" ").replace(/\s+/g, " ").trim();
        const cleanedNative = cleanOcrGermanText(nativeText);
        if (cleanedNative.split(/\s+/).filter(Boolean).length >= 8) {
            return cleanedNative;
        }

        const Tesseract = await ensureTesseractLoaded();
        if (!Tesseract) return cleanedNative;

        const ocrChunks = [];
        for (let p = safeStart; p <= safeEnd; p += 1) {
            if (onProgress) onProgress(`🔍 قراءة الصورة OCR من صفحة ${p} إلى ${safeEnd} (صفحة ${p})...`);
            const canvas = await renderPdfPageToCanvas(pdf, p, 1.55);
            const result = await Tesseract.recognize(canvas, "deu");
            const pageTxt = String(result?.data?.text || "").trim();
            if (pageTxt) ocrChunks.push(pageTxt);
        }

        return cleanOcrGermanText(ocrChunks.join("\n"));
    } catch (_) {
        return "";
    }
}

function collectSelectedWordsText() {
    const selObj = window.getSelection ? window.getSelection() : null;
    if (!selObj || selObj.rangeCount === 0) return "";
    const parts = [];

    for (let i = 0; i < selObj.rangeCount; i += 1) {
        const range = selObj.getRangeAt(i);
        const frag = range.cloneContents();
        const spans = frag.querySelectorAll ? frag.querySelectorAll("[data-clean-word]") : [];
        if (spans && spans.length) {
            spans.forEach((sp) => {
                const w = String(sp.getAttribute("data-clean-word") || sp.textContent || "").trim();
                if (w) parts.push(w);
            });
            continue;
        }
        const text = String(frag.textContent || "").trim();
        if (text) parts.push(text);
    }

    if (parts.length) {
        const joined = parts.join(" ").replace(/\s+/g, " ").trim();
        if (joined) return joined;
    }
    return String(selObj.toString() || "").replace(/\s+/g, " ").trim();
}

async function renderInteractivePdfBook(hostEl, bookItem, sourceOrFile) {
    if (!hostEl) return;
    hostEl.innerHTML = `<div style="padding:18px;color:#bae6fd;font-size:13px;">⏳ جاري تحميل الصفحة داخل المشغل...</div>`;

    const pdfjsLib = await ensurePdfJsLoaded();
    if (!pdfjsLib) {
        hostEl.innerHTML = `<iframe src="${escapeHtml(sourceOrFile)}" style="width:100%;height:620px;border:0;background:#fff;"></iframe>`;
        return;
    }

    let docParams = null;
    if (sourceOrFile instanceof File || sourceOrFile instanceof Blob) {
        docParams = { data: await sourceOrFile.arrayBuffer() };
    } else if (typeof sourceOrFile === "string" && sourceOrFile) {
        docParams = { url: sourceOrFile };
    }
    if (!docParams) return;

    try {
        const pdf = await pdfjsLib.getDocument(docParams).promise;
        const totalPages = pdf.numPages || 1;
        const bKey = String(bookItem.id || "default-book");
        const savedPos =
            state.lastReadingPosition && String(state.lastReadingPosition.itemId) === bKey
                ? state.lastReadingPosition
                : null;

        let currentPageNum = Math.max(1, Math.min(totalPages, Number(savedPos?.pageNum || 1)));
        let highestUnlockedPage = Math.max(currentPageNum, Number(savedPos?.highestUnlockedPage || currentPageNum));

        hostEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;background:rgba(15,23,42,0.96);border-bottom:1px solid rgba(56,189,248,0.28);font-size:12px;color:#bae6fd;flex-wrap:wrap;">
        <span>📖 <strong>${escapeHtml(bookItem.title)}</strong></span>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" id="pdf-prev-page-btn" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(148,163,184,0.35);background:#0f172a;color:#f8fafc;font-weight:700;cursor:pointer;">← السابقة</button>
          <span id="pdf-page-counter" style="font-weight:700;color:#fbbf24;">صفحة ${currentPageNum} من ${totalPages}</span>
          <button type="button" id="pdf-next-page-btn" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.2);color:#bae6fd;font-weight:700;cursor:pointer;">التالية →</button>
          <button type="button" id="pdf-toggle-highlight-btn" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(52,211,153,0.5);background:${state.highlightSavedWordsInPdf ? "rgba(16,185,129,0.25)" : "rgba(30,41,59,0.85)"};color:#a7f3d0;font-weight:700;cursor:pointer;">
            ${state.highlightSavedWordsInPdf ? "✨ تمييز المحفوظ: مفعّل" : "✨ تمييز المحفوظ: متوقف"}
          </button>
          <button type="button" id="pdf-book-fullscreen-btn" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.2);color:#bae6fd;font-weight:700;cursor:pointer;">⛶ تكبير الكتاب</button>
<button type="button" id="pdf-book-night-btn" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(251,191,36,0.5);background:rgba(245,158,11,0.16);color:#fde68a;font-weight:700;cursor:pointer;">🌙 وضع ليلي</button>
        </div>
      </div>
      <div id="pdf-single-page-stage" style="min-height:600px;padding:16px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:12px;background:#0b1220;position:relative;"></div>
    `;

        const stageEl = hostEl.querySelector("#pdf-single-page-stage");
        const counterEl = hostEl.querySelector("#pdf-page-counter");
        if (!stageEl) return;

        let currentPagePlainText = "";

        const renderSinglePage = async (targetPage) => {
            const safePage = Math.max(1, Math.min(totalPages, Number(targetPage) || 1));
            currentPageNum = safePage;
            currentPagePlainText = "";
            if (counterEl) counterEl.textContent = `صفحة ${currentPageNum} من ${totalPages}`;

            state.lastReadingPosition = {
                ...(state.lastReadingPosition || {}),
                mode: state.readingMode,
                itemId: bKey,
                itemTitle: String(bookItem.title || ""),
                pageNum: currentPageNum,
                highestUnlockedPage,
                sentenceIndex: 0,
                scrollTop: 0,
                scrollY: 0,
                updatedAt: new Date().toLocaleString("ar-EG")
            };
            saveState();
            updateResumeBadgeText();

            stageEl.innerHTML = `<div style="padding:24px;color:#bae6fd;font-size:13px;">⏳ جاري عرض صفحة ${currentPageNum}...</div>`;

            const page = await pdf.getPage(currentPageNum);
            const unscaledVp = page.getViewport({ scale: 1 });
            const isBookFullscreen = stageEl.classList.contains("book-immersive");
            const maxBookWidth = isBookFullscreen ? 1200 : 740;
            const baseWidth = Math.min(maxBookWidth, Math.max(300, (stageEl.clientWidth || maxBookWidth) - 24));
            const scale = baseWidth / unscaledVp.width;
            const viewport = page.getViewport({ scale });

            stageEl.innerHTML = "";

            const topPageBar = document.createElement("div");
            topPageBar.style.cssText =
                "width:100%;max-width:740px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;";
            topPageBar.innerHTML = `
        <button type="button" id="pdf-speak-current-page-btn" style="padding:6px 14px;border-radius:9px;border:1px solid rgba(56,189,248,0.55);background:rgba(14,165,233,0.22);color:#e0f2fe;font-weight:800;cursor:pointer;">
          🔊 نطق الصفحة بالكامل
        </button>
        <button type="button" id="pdf-bookmark-this-page-btn" style="padding:6px 12px;border-radius:9px;border:1px solid rgba(251,191,36,0.55);background:rgba(245,158,11,0.16);color:#fde68a;font-weight:700;cursor:pointer;">
          🔖 حفظ المكان هنا (صفحة ${currentPageNum})
        </button>
      `;
            stageEl.appendChild(topPageBar);

            const pageCard = document.createElement("div");
            pageCard.className = "pdf-interactive-page";
            pageCard.setAttribute("data-page-num", String(currentPageNum));
            pageCard.style.cssText = `position:relative;width:${Math.floor(viewport.width)}px;height:${Math.floor(viewport.height)}px;background:#ffffff;box-shadow:0 12px 28px rgba(0,0,0,0.5);border-radius:8px;overflow:hidden;flex-shrink:0;`;

            const canvas = document.createElement("canvas");
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            canvas.style.cssText = "display:block;width:100%;height:100%;";
            const ctx = canvas.getContext("2d");
            await page.render({ canvasContext: ctx, viewport }).promise;
            pageCard.appendChild(canvas);
            const nightMode = localStorage.getItem("deutsch_studio_book_night") || "normal";
            if (nightMode === "night") {
                canvas.style.filter = "invert(0.88) hue-rotate(180deg) brightness(0.85) contrast(0.92)";
                pageCard.style.background = "#111827";
            } else if (nightMode === "warm") {
                canvas.style.filter = "sepia(0.45) brightness(0.82) contrast(0.95)";
                pageCard.style.background = "#2a2118";
            }

            const textLayerDiv = document.createElement("div");
            textLayerDiv.className = "pdf-word-overlay-layer";
            textLayerDiv.style.cssText = "position:absolute;inset:0;overflow:hidden;user-select:text;";

            const textContent = await page.getTextContent();
            const collectedWords = [];

            (textContent.items || []).forEach((item) => {
                const str = String(item.str || "");
                if (!str.trim()) return;
                const tx = pdfjsLib.Util.transform(viewport.transform, item.transform);
                const fontHeight = Math.hypot(tx[2], tx[3]) || Math.abs(tx[0]) || 12;
                const baseLeft = tx[4];
                const baseTop = tx[5] - fontHeight;
                const itemSpanWidth = (item.width || 0) * scale;

                const rawParts = str.split(/(\s+)/).filter(Boolean);
                const totalChars = Math.max(1, str.length);
                let charCursor = 0;

                rawParts.forEach((part) => {
                    const startRatio = charCursor / totalChars;
                    charCursor += part.length;

                    if (/^\s+$/.test(part)) return;
                    const cleanWord = part.replace(/[.,!?;:()"'«»„“]/g, "").trim();
                    if (!cleanWord) return;
                    collectedWords.push(part);

                    const wordLeft =
                        baseLeft +
                        (itemSpanWidth > 0
                            ? startRatio * itemSpanWidth
                            : startRatio * fontHeight * str.length * 0.5);
                    const hl = state.highlightSavedWordsInPdf ? getWordHighlightColors(cleanWord) : null;
                    const highlightCss = hl
                        ? `background-color:${hl.bg};border-bottom:2px solid ${hl.border};border-radius:3px;`
                        : "";

                    const span = document.createElement("span");
                    span.textContent = part;
                    span.setAttribute("data-clean-word", cleanWord);
                    span.style.cssText = `position:absolute;left:${wordLeft}px;top:${baseTop}px;font-size:${fontHeight}px;line-height:1;font-family:sans-serif;color:transparent;cursor:pointer;white-space:pre;${highlightCss}`;

                    span.addEventListener("mouseenter", (e) => {
                        const rect = span.getBoundingClientRect();
                        showWordHoverTooltip({ clientX: rect.left + rect.width / 2, clientY: rect.top }, cleanWord);
                    });
                    span.addEventListener("mouseleave", () => hideWordHoverTooltip());

                    span.addEventListener("click", (cEv) => {
                        const selText = window.getSelection ? String(window.getSelection().toString() || "").trim() : "";
                        if (selText && selText.split(/\s+/).length > 1) return;
                        cEv.stopPropagation();
                        hideWordHoverTooltip();
                        showWordFloatingPopover(cEv, cleanWord);
                    });

                    textLayerDiv.appendChild(span);
                });
            });

            currentPagePlainText = collectedWords.join(" ").trim();
            pageCard.appendChild(textLayerDiv);
            stageEl.appendChild(pageCard);

            topPageBar.querySelector("#pdf-speak-current-page-btn")?.addEventListener("click", () => {
                const textToSpeak = currentPagePlainText || bookItem.text || "";
                if (!textToSpeak.trim()) {
                    if ($("read-last-saved-indicator")) {
                        $("read-last-saved-indicator").textContent = "⚠️ لا يوجد نص مقروء في هذه الصفحة؛ جرّب زر قراءة الصورة (OCR).";
                    }
                    return;
                }
                const { voiceGender, rate } = getEffectiveVoiceAndRate();
                if ($("read-speaking-indicator")) {
                    $("read-speaking-indicator").textContent = `🔊 جاري نطق كامل صفحة ${currentPageNum}...`;
                }
                speakGerman(textToSpeak, rate, voiceGender);
            });

            topPageBar.querySelector("#pdf-bookmark-this-page-btn")?.addEventListener("click", () => {
                recordLastReadingCheckpoint(bookItem, 0, 0, currentPageNum);
                if ($("read-last-saved-indicator")) {
                    $("read-last-saved-indicator").textContent = `🔖 تم حفظ مكانك في صفحة ${currentPageNum}`;
                }
            });
        };

        const attemptMoveToPage = (nextPage) => {
            const target = Math.max(1, Math.min(totalPages, nextPage));
            if (target <= currentPageNum) {
                renderSinglePage(target);
                return;
            }

            const savedInCurrent = (state.pageSavedWords?.[bKey]?.[String(currentPageNum)] || []).length;
            const alreadyUnlocked =
                Boolean(state.unlockedPagesAfterQuiz?.[bKey]?.[String(target)]) || target <= highestUnlockedPage;

            if (!alreadyUnlocked && savedInCurrent >= 1) {
                openPageGateQuizModal(stageEl, bKey, currentPageNum, target, () => {
                    highestUnlockedPage = Math.max(highestUnlockedPage, target);
                    renderSinglePage(target);
                });
                return;
            }

            highestUnlockedPage = Math.max(highestUnlockedPage, target);
            renderSinglePage(target);
        };

        hostEl.querySelector("#pdf-prev-page-btn")?.addEventListener("click", () => {
            attemptMoveToPage(currentPageNum - 1);
        });

        hostEl.querySelector("#pdf-next-page-btn")?.addEventListener("click", () => {
            attemptMoveToPage(currentPageNum + 1);
        });

        hostEl.querySelector("#pdf-toggle-highlight-btn")?.addEventListener("click", (ev) => {
            state.highlightSavedWordsInPdf = !state.highlightSavedWordsInPdf;
            saveState();
            const b = ev.currentTarget;
            if (b) {
                b.textContent = state.highlightSavedWordsInPdf ? "✨ تمييز المحفوظ: مفعّل" : "✨ تمييز المحفوظ: متوقف";
                b.style.background = state.highlightSavedWordsInPdf ? "rgba(16,185,129,0.25)" : "rgba(30,41,59,0.85)";
            }
            refreshSavedWordsHighlightInPdf(stageEl);
        });
        if (!$("book-immersive-style")) {
            const style = document.createElement("style");
            style.id = "book-immersive-style";
            style.textContent = `
      #pdf-single-page-stage.book-immersive {
        position: fixed !important;
        inset: 0 !important;
        z-index: 9990 !important;
        overflow-y: auto !important;
        background: #020617 !important;
        padding: 16px !important;
      }
    `;
            document.head.appendChild(style);
        }

        hostEl.querySelector("#pdf-book-fullscreen-btn")?.addEventListener("click", async () => {
            const isImmersive = stageEl.classList.contains("book-immersive");

            if (isImmersive) {
                stageEl.classList.remove("book-immersive");
                if (document.fullscreenElement) {
                    await document.exitFullscreen().catch(() => { });
                }
                renderSinglePage(currentPageNum);
                return;
            }

            stageEl.classList.add("book-immersive");
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen().catch(() => { });
            }
            renderSinglePage(currentPageNum);
        });

        document.addEventListener("fullscreenchange", () => {
            if (!document.fullscreenElement && stageEl.classList.contains("book-immersive")) {
                stageEl.classList.remove("book-immersive");
                if (document.body.contains(stageEl)) {
                    renderSinglePage(currentPageNum);
                }
            }
        });

        hostEl.querySelector("#pdf-book-night-btn")?.addEventListener("click", (ev) => {
            const current = localStorage.getItem("deutsch_studio_book_night") || "normal";
            const next = current === "normal" ? "warm" : current === "warm" ? "night" : "normal";
            localStorage.setItem("deutsch_studio_book_night", next);
            ev.currentTarget.textContent =
                next === "warm" ? "🟠 إضاءة دافئة" :
                    next === "night" ? "🌙 وضع ليلي" : "☀️ وضع عادي";
            renderSinglePage(currentPageNum);
        });
        stageEl.onmouseup = async (ev) => {
            const selObj = window.getSelection ? window.getSelection() : null;
            const selText = collectSelectedWordsText();
            const qBar = ensureSelectionQuickBar();
            if (selText.length >= 2) {
                lastSelectedSentenceText = selText;
                const trEl = qBar.querySelector("#in-book-sel-tr");
                if (trEl) trEl.textContent = "⏳ جاري الترجمة...";
                qBar.style.display = "flex";
                const left = Math.max(10, Math.min(window.innerWidth - 360, (ev.clientX || 160) - 90));
                const top = Math.max(10, (ev.clientY || 160) - 52);
                qBar.style.left = `${left}px`;
                qBar.style.top = `${top}px`;

                const fastTr = localQuickTranslate(selText, "de-to-ar");
                if (trEl && lastSelectedSentenceText === selText) {
                    trEl.textContent = fastTr;
                }

                const apiAr = await translateTextApi(selText, "de-to-ar");
                if (apiAr && trEl && lastSelectedSentenceText === selText) {
                    trEl.textContent = apiAr;
                }
            } else if (qBar) {
                qBar.style.display = "none";
            }
        };

        await renderSinglePage(currentPageNum);
    } catch (_) {
        hostEl.innerHTML = `<iframe src="${escapeHtml(sourceOrFile)}" style="width:100%;height:620px;border:0;background:#fff;"></iframe>`;
    }
}
// ============================================================================
// [06] DAILY LESSON & EPISODE EXAM GATE
// ============================================================================
function getTargetArticleChoice(word) {
    const guessed = getArticleGuess(word);
    return guessed || "der";
}

function ensureEpisodeExamGate(ep) {
    const completeBtn = $("ep-complete-btn");
    if (!completeBtn || !ep) return;

    const epKey = String(ep.id ?? state.currentEpisodeIdx);
    const passed = Boolean(state.episodeExamPassed?.[epKey]);
    const mainWord = ep.targets?.[2] || ep.targets?.[0] || "Reisepass";
    const correctArticle = getTargetArticleChoice(mainWord);
    const meaningText = lookupArabicMeaning(mainWord) || "كلمة أساسية في الدرس";

    if (!$("ep-exam-gate-box")) {
        const box = document.createElement("div");
        box.id = "ep-exam-gate-box";
        box.style.cssText =
            "margin:14px 0;padding:14px;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:10px;";
        completeBtn.insertAdjacentElement("beforebegin", box);
    }

    const box = $("ep-exam-gate-box");
    box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <strong style="font-size:14px;color:#38bdf8;">اختبار اجتياز الحلقة (أداة الكلمة + تجميع جملة + صيغة الأمر)</strong>
      <span style="font-size:12px;color:${passed ? "#34d399" : "#fbbf24"};font-weight:700;">
        ${passed ? "✓ تم اجتياز الاختبار — متاح إتمام الحلقة" : "🔒 يجب اجتياز الاختبار أولاً لفتح الحلقة التالية"}
      </span>
    </div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
      <span style="font-size:13px;color:#e2e8f0;">1. اختر أداة الكلمة <strong dir="ltr" style="color:#fbbf24;">${escapeHtml(mainWord)}</strong> (${escapeHtml(meaningText)}):</span>
      <select id="ep-exam-article-select" style="padding:6px 10px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);">
        <option value="der">der (مذكر)</option>
        <option value="die">die (مؤنث)</option>
        <option value="das">das (محايد)</option>
      </select>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      <span style="font-size:13px;color:#e2e8f0;">2. اكتب جملة كاملة تستخدم كلمة من الحلقة (أو جرّب صيغة أمر: <span dir="ltr" style="color:#93c5fd;">${escapeHtml(ep.imperativeExample || "")}</span>):</span>
      <input type="text" id="ep-exam-sentence-input" dir="ltr" placeholder="مثال: Ich zeige dir den Plan." style="padding:8px 12px;border-radius:9px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
    </div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <button type="button" id="ep-exam-check-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">تحقق من اختبار الحلقة</button>
      <span id="ep-exam-feedback" style="font-size:12px;color:#cbd5e1;"></span>
    </div>
  `;

    if ($("ep-exam-article-select")) $("ep-exam-article-select").value = passed ? correctArticle : "der";
    completeBtn.disabled = !passed;
    completeBtn.style.opacity = passed ? "1" : "0.5";

    box.querySelector("#ep-exam-check-btn")?.addEventListener("click", () => {
        const chosenArt = $("ep-exam-article-select")?.value || "";
        const sentence = ($("ep-exam-sentence-input")?.value || "").trim();
        const lowerSentence = sentence.toLowerCase();
        const wordsCount = sentence.split(/\s+/).filter(Boolean).length;
        const usesTarget = (ep.targets || []).some((t) => lowerSentence.includes(String(t).toLowerCase()));
        const fbEl = $("ep-exam-feedback");

        if (chosenArt !== correctArticle) {
            if (fbEl) fbEl.textContent = `⚠️ الأداة الصحيحة لـ "${mainWord}" هي "${correctArticle}".`;
            return;
        }
        if (wordsCount < 3 || !usesTarget) {
            if (fbEl) {
                fbEl.textContent = `⚠️ اكتب جملة من 3 كلمات على الأقل وتحتوي على إحدى كلمات الحلقة (${(ep.targets || []).join(" / ")}).`;
            }
            return;
        }

        state.episodeExamPassed[epKey] = true;
        saveState();
        completeBtn.disabled = false;
        completeBtn.style.opacity = "1";
        if (fbEl) fbEl.textContent = "✓ ممتاز! اجتزت اختبار الحلقة، يمكنك الآن الضغط على إتمام الحلقة وفتح التالية.";
    });
}

function renderLessonTargetsAndFeedback(ep) {
    const rawText = ($("ep-output-input")?.value || "").trim();
    const lowerText = rawText.toLowerCase();
    const targets = ep?.targets || [];

    if ($("ep-output-targets")) {
        $("ep-output-targets").innerHTML = targets
            .map((t) => {
                const matched = Boolean(rawText) && lowerText.includes(String(t).toLowerCase());
                return `<span class="chip" style="${matched ? "border-color:#10b981;background:rgba(16,185,129,0.2);color:#6ee7b7;" : ""}">${escapeHtml(t)}${matched ? " ✓" : ""}</span>`;
            })
            .join("");
    }

    const matchedCount = targets.filter((t) => Boolean(rawText) && lowerText.includes(String(t).toLowerCase())).length;
    if ($("ep-output-counter")) $("ep-output-counter").textContent = `الكلمات المفعّلة: ${matchedCount} / ${targets.length}`;
    renderFeedbackBoxForInput("ep-output-feedback", "ep-output-input", rawText);
}

function ensureLessonStep2Tools() {
    const step2 = $("ep-step-2");
    const inputEl = $("ep-output-input");
    if (!step2 || !inputEl) return;

    if (!$("ep-output-char-bar")) {
        const bar = document.createElement("div");
        bar.id = "ep-output-char-bar";
        bar.style.cssText =
            "margin:10px 0 8px;padding:10px 12px;border-radius:12px;background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.32);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;";
        bar.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;" dir="ltr">
        ${GERMAN_SPECIAL_CHARS.map(
            (ch) =>
                `<button type="button" class="ep-de-char-btn" data-char="${escapeHtml(ch)}" style="min-width:36px;height:34px;padding:0 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.92);color:#f8fafc;font-size:15px;font-weight:700;cursor:pointer;">${escapeHtml(ch)}</button>`
        ).join("")}
      </div>
      <span id="ep-output-counter" style="font-size:12px;color:#94a3b8;font-weight:700;"></span>
    `;
        inputEl.insertAdjacentElement("beforebegin", bar);

        bar.querySelectorAll(".ep-de-char-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const ch = btn.getAttribute("data-char") || "";
                if (!ch) return;
                activeWritingTargetId = "ep-output-input";
                const val = inputEl.value || "";
                const start = typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : val.length;
                const end = typeof inputEl.selectionEnd === "number" ? inputEl.selectionEnd : val.length;
                inputEl.value = `${val.slice(0, start)}${ch}${val.slice(end)}`;
                const nextPos = start + ch.length;
                inputEl.focus();
                try { inputEl.setSelectionRange(nextPos, nextPos); } catch (_) { }
                const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
                renderLessonTargetsAndFeedback(curEp);
            });
        });
    }

    if (!$("ep-output-feedback")) {
        const fb = document.createElement("div");
        fb.id = "ep-output-feedback";
        inputEl.insertAdjacentElement("afterend", fb);
    }

    if (!$("ep-output-actions")) {
        const actions = document.createElement("div");
        actions.id = "ep-output-actions";
        actions.className = "row-actions";
        actions.style.cssText = "margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
        actions.innerHTML = `
      <button type="button" id="ep-output-speak-btn" style="padding:7px 13px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;cursor:pointer;">🔊 استمع لجملتك</button>
      <button type="button" id="ep-output-save-sentence-btn" style="padding:7px 13px;border-radius:9px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.18);color:#a7f3d0;font-weight:700;cursor:pointer;">💾 حفظ في مخزن الجمل</button>
      <span id="ep-output-status" style="font-size:12px;color:#94a3b8;"></span>
    `;
        const fbEl = $("ep-output-feedback");
        if (fbEl) fbEl.insertAdjacentElement("afterend", actions);
        else inputEl.insertAdjacentElement("afterend", actions);

        $("ep-output-speak-btn")?.addEventListener("click", () => {
            const txt = (inputEl.value || "").trim();
            if (txt) speakGerman(txt, 1.08, state.readerVoiceGender);
        });

        $("ep-output-save-sentence-btn")?.addEventListener("click", () => {
            const txt = (inputEl.value || "").trim();
            if (!txt) return;
            ensureSentencesState();
            const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
            state.sentences.unshift({
                id: `s-${Date.now()}`,
                cat: "daily",
                de: txt,
                ar: `جملة تطبيقية — ${curEp?.title || "الدرس"}`,
                date: new Date().toISOString().split("T")[0]
            });
            saveState();
            renderSentencesStore();
            if ($("ep-output-status")) $("ep-output-status").textContent = "✓ تم حفظ الجملة في مخزن الجمل (الحياة اليومية)";
        });
    }

    if (!inputEl.dataset.boundLessonOutput) {
        inputEl.dataset.boundLessonOutput = "1";
        inputEl.addEventListener("focus", () => { activeWritingTargetId = "ep-output-input"; });
        inputEl.addEventListener("input", () => {
            activeWritingTargetId = "ep-output-input";
            const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
            renderLessonTargetsAndFeedback(curEp);
        });
    }
}

function renderEpisode() {
    ensureLessonStep2Tools();
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    const sel = $("episode-select");
    if (sel && sel.options.length !== EPISODES.length) {
        sel.innerHTML = EPISODES.map((item, i) => `<option value="${i}">${escapeHtml(item.title)}</option>`).join("");
    }
    if (sel) sel.value = String(state.currentEpisodeIdx);

    if ($("ep-title")) $("ep-title").textContent = ep.title;
    if ($("ep-context")) $("ep-context").textContent = ep.context;
    if ($("ep-scene-prompt")) $("ep-scene-prompt").textContent = ep.scenePrompt;

    ensureEpisodeExamGate(ep);

    renderClickableWords($("ep-german-text"), ep.germanText, (w) => {
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        const art = getArticleGuess(w);
        const insp = $("shared-inspector");
        if (insp) {
            insp.classList.remove("hidden");
            insp.style.display = "block";
            if ($("insp-word")) $("insp-word").textContent = w;
            if ($("insp-article")) $("insp-article").textContent = art || "كلمة";
            const autoMeaning = lookupArabicMeaning(w);
            if ($("insp-meaning")) $("insp-meaning").value = autoMeaning;
            if ($("insp-grammar")) {
                const meaningNote = autoMeaning ? ` — المعنى: ${autoMeaning}` : "";
                $("insp-grammar").textContent = art
                    ? `الأداة التقديرية: ${art}${meaningNote}`
                    : `اضغط حفظ لإضافة الكلمة إلى الخزان.${meaningNote}`;
            }
            if ($("insp-to-vault")) {
                $("insp-to-vault").onclick = () => addToVault(w, art, $("insp-meaning")?.value || autoMeaning);
            }
            if ($("insp-speak")) {
                $("insp-speak").onclick = () => speakGerman(w, rate, voiceGender);
            }
        }
    });

    renderLessonTargetsAndFeedback(ep);
    updateBadges();
}

// ============================================================================
// [07] INTERACTIVE READING LIBRARY, SINGLE-PAGE PDF & RESUME
// ============================================================================
function splitIntoSentences(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const matches = clean.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g);
    return matches ? matches.map((s) => s.trim()).filter(Boolean) : [clean];
}

function getReadingCollection() {
    if (state.readingMode === "books") {
        return [...READING_ITEMS.books, ...(Array.isArray(state.customBooks) ? state.customBooks : [])];
    }
    if (state.readingMode === "chapter_stories") {
        return Array.isArray(state.chapterStories) ? state.chapterStories : [];
    }
    return READING_ITEMS.situations;
}

function getBookPdfSource(bookItem) {
    if (!bookItem) return "";
    if (sessionPdfUrls.has(bookItem.id)) {
        return sessionPdfUrls.get(bookItem.id);
    }
    if (typeof bookItem.pdfDataUrl === "string" && bookItem.pdfDataUrl.startsWith("data:application/pdf")) {
        return bookItem.pdfDataUrl;
    }
    if (typeof bookItem.pdfUrl === "string" && bookItem.pdfUrl) {
        return bookItem.pdfUrl;
    }
    return "";
}

function setBookFormStatus(msg, isError = false) {
    const formBox = $("book-form-box");
    let st = $("book-save-status-msg");
    if (!st && formBox) {
        st = document.createElement("div");
        st.id = "book-save-status-msg";
        st.style.cssText = "margin-top:8px;font-size:12px;font-weight:700;";
        formBox.appendChild(st);
    }
    if (st) {
        st.textContent = msg || "";
        st.style.color = isError ? "#f87171" : "#34d399";
    }
}

function recordLastReadingCheckpoint(item, sentenceIndex = null, scrollTop = null, pageNum = null) {
    if (!item) return;
    const sentences = splitIntoSentences(item.text || "");
    const targetIdx = sentenceIndex !== null ? sentenceIndex : Math.max(0, currentSpeakingSentenceIdx);
    const clampedIdx = Math.min(Math.max(0, targetIdx), Math.max(0, sentences.length - 1));
    const yPos = typeof scrollTop === "number" ? scrollTop : window.scrollY || 0;
    const resolvedPage = typeof pageNum === "number" && pageNum >= 1 ? pageNum : (state.lastReadingPosition?.pageNum || 1);

    state.lastReadingPosition = {
        ...(state.lastReadingPosition || {}),
        mode: state.readingMode,
        itemId: String(item.id),
        itemTitle: String(item.title || ""),
        pageNum: resolvedPage,
        highestUnlockedPage: Math.max(resolvedPage, Number(state.lastReadingPosition?.highestUnlockedPage || 1)),
        sentenceIndex: clampedIdx,
        scrollTop: yPos,
        scrollY: yPos,
        updatedAt: new Date().toLocaleString("ar-EG")
    };

    if (!state.readingBookmarks || typeof state.readingBookmarks !== "object") {
        state.readingBookmarks = {};
    }
    state.readingBookmarks[String(item.id)] = {
        pageNum: resolvedPage,
        sentenceIndex: clampedIdx,
        snippet: sentences[clampedIdx] || "",
        scrollTop: yPos,
        scrollY: yPos
    };

    saveState();
    updateResumeBadgeText();
}

function updateResumeBadgeText() {
    const pos = state.lastReadingPosition;
    const badge = $("read-resume-info-badge");
    if (!badge) return;
    if (pos && pos.itemId) {
        const pagePart = pos.pageNum ? ` — صفحة ${pos.pageNum}` : ` — جملة #${(pos.sentenceIndex || 0) + 1}`;
        badge.textContent = `آخر مكان: ${pos.itemTitle || "كتاب"}${pagePart}`;
    } else {
        badge.textContent = "لا يوجد موضع محفوظ بعد";
    }
}

async function saveSelectedSentenceToStore(sentenceText) {
    const clean = String(sentenceText || "").trim();
    if (!clean) return;
    ensureSentencesState();
    const ar = (await translateTextApi(clean, "de-to-ar")) || "جملة مظللة من القراءة";
    state.sentences.unshift({
        id: `s-${Date.now()}`,
        cat: "daily",
        de: clean,
        ar,
        date: new Date().toISOString().split("T")[0]
    });
    saveState();
    renderSentencesStore();
    if ($("read-last-saved-indicator")) {
        $("read-last-saved-indicator").textContent = `✓ تم إرسال الجملة إلى مخزن الجمل: "${clean.slice(0, 42)}"`;
    }
}

function ensureSelectionQuickBar() {
    if (selectionQuickBarEl) return selectionQuickBarEl;
    const bar = document.createElement("div");
    bar.id = "in-book-selection-bar";
    bar.style.cssText =
        "position:fixed;z-index:9998;display:none;gap:6px;align-items:center;padding:6px 10px;border-radius:10px;background:rgba(15,23,42,0.96);border:1px solid #34d399;box-shadow:0 8px 20px rgba(0,0,0,0.45);font-size:12px;";
    bar.innerHTML = `
    <button type="button" id="in-book-send-sentence" style="padding:4px 10px;border-radius:7px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.24);color:#a7f3d0;font-weight:700;cursor:pointer;">💬 إرسال للجمل</button>
    <button type="button" id="in-book-speak-sentence" style="padding:4px 9px;border-radius:7px;border:1px solid rgba(56,189,248,0.4);background:rgba(14,165,233,0.2);color:#bae6fd;cursor:pointer;">🔊 نطق</button>
    <span id="in-book-sel-tr" style="max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fbbf24;"></span>
  `;
    document.body.appendChild(bar);

    bar.querySelector("#in-book-send-sentence")?.addEventListener("click", async () => {
        if (!lastSelectedSentenceText) return;
        await saveSelectedSentenceToStore(lastSelectedSentenceText);
        bar.style.display = "none";
    });

    bar.querySelector("#in-book-speak-sentence")?.addEventListener("click", () => {
        if (!lastSelectedSentenceText) return;
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        speakGerman(lastSelectedSentenceText, rate, voiceGender);
    });

    selectionQuickBarEl = bar;
    return bar;
}

function ensureReadingControls() {
    const readView = $("view-reading");
    const textBox = $("reading-text");
    if (!readView || !textBox) return;
    if (!$("reading-fullscreen-style")) {
        const style = document.createElement("style");
        style.id = "reading-fullscreen-style";
        style.textContent = `
      #view-reading.reading-immersive {
        position: fixed;
        inset: 0;
        z-index: 9990;
        overflow-y: auto;
        background: #020617;
        padding: 12px;
      }
      #view-reading.reading-immersive .world-container {
        max-width: none;
        width: 100%;
      }
      #view-reading.reading-immersive .panel {
        min-height: calc(100vh - 24px);
      }
    `;
        document.head.appendChild(style);
    }

    if (!$("read-fullscreen-btn")) {
        const fullscreenBtn = document.createElement("button");
        fullscreenBtn.type = "button";
        fullscreenBtn.id = "read-fullscreen-btn";
        fullscreenBtn.className = "primary-btn";
        fullscreenBtn.textContent = "⛶ ملء الشاشة";

        const headerActions = readView.querySelector(".panel-header .row-actions");
        if (headerActions) {
            headerActions.appendChild(fullscreenBtn);
        } else {
            textBox.insertAdjacentElement("beforebegin", fullscreenBtn);
        }

        fullscreenBtn.addEventListener("click", async () => {
            const isImmersive = readView.classList.contains("reading-immersive");

            if (isImmersive) {
                readView.classList.remove("reading-immersive");
                fullscreenBtn.textContent = "⛶ ملء الشاشة";
                if (document.fullscreenElement) {
                    await document.exitFullscreen().catch(() => { });
                }
                return;
            }

            readView.classList.add("reading-immersive");
            fullscreenBtn.textContent = "✕ خروج من ملء الشاشة";

            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen().catch(() => { });
            }
        });

        document.addEventListener("fullscreenchange", () => {
            if (!document.fullscreenElement) {
                readView.classList.remove("reading-immersive");
                fullscreenBtn.textContent = "⛶ ملء الشاشة";
            }
        });
    }

    if (!$("reading-mode-stories-btn")) {
        const storiesBtn = document.createElement("button");
        storiesBtn.type = "button";
        storiesBtn.id = "reading-mode-stories-btn";
        storiesBtn.className = "sub-tab";
        storiesBtn.setAttribute("data-rmode", "chapter_stories");
        storiesBtn.textContent = "قصص من الجمل";
        const booksTab = readView.querySelector('.sub-tab[data-rmode="books"]');
        if (booksTab) booksTab.insertAdjacentElement("afterend", storiesBtn);
    }

    const fileInput = $("book-file-input");
    if (fileInput) {
        fileInput.setAttribute("accept", ".txt,.md,.pdf,text/plain,text/markdown,application/pdf");
    }

    ["read-selection-action-bar", "read-hover-translation-box", "read-inline-editor-box", "read-toggle-edit-btn"].forEach((id) => {
        const old = $(id);
        if (old) old.remove();
    });

    if (!$("reading-studio-toolbar")) {
        const bar = document.createElement("div");
        bar.id = "reading-studio-toolbar";
        bar.style.cssText =
            "margin:12px 0;padding:12px;border-radius:14px;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:10px;";
        bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <label style="font-size:12px;color:#cbd5e1;">الصوت:</label>
          <select id="read-voice-select" style="padding:5px 9px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">
           <option value="female">🎙️ راوية هادئة (Seraphina)</option>
<option value="male">🎙️ راوي هادئ (Florian)</option>
          </select>
          <label style="font-size:12px;color:#cbd5e1;">السرعة:</label>
          <select id="read-speed-select" style="padding:5px 9px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">
            <option value="0.7">بطيء جداً / راحة (0.7x)</option>
            <option value="0.85">بطيء (0.85x)</option>
            <option value="1">عادي (1.0x)</option>
            <option value="1.25">سريع (1.25x)</option>
            <option value="1.45">سريع جداً (1.45x)</option>
          </select>
          <button type="button" id="read-auto-play-btn" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">▶️ قراءة متصلة</button>
          <button type="button" id="read-stop-play-btn" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(248,113,113,0.45);background:rgba(127,29,29,0.25);color:#fca5a5;font-weight:700;cursor:pointer;">⏹️ إيقاف</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" id="read-resume-last-pos-btn" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(52,211,153,0.55);background:rgba(16,185,129,0.22);color:#a7f3d0;font-weight:700;cursor:pointer;">↩️ العودة لآخر مكان وقفت عنده</button>
          <span id="read-resume-info-badge" style="font-size:12px;color:#fbbf24;font-weight:700;"></span>
          <button type="button" id="read-ocr-scan-btn" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(251,191,36,0.45);background:rgba(245,158,11,0.18);color:#fde68a;font-weight:700;cursor:pointer;">🔎 قراءة الصورة (OCR)</button>
        </div>
      </div>
      <div id="read-live-speaker-banner" style="padding:8px 12px;border-radius:10px;background:rgba(14,165,233,0.12);border:1px solid rgba(56,189,248,0.35);font-size:12px;color:#7dd3fc;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span id="read-speaking-indicator">🎙️ مؤشر النطق: جاهز للقراءة داخل الكتاب</span>
        <span id="read-last-saved-indicator" style="color:#34d399;"></span>
      </div>
    `;
        textBox.insertAdjacentElement("beforebegin", bar);

        $("read-voice-select")?.addEventListener("change", (e) => {
            state.readerVoiceGender = e.target.value || "auto";
            saveState();
        });

        $("read-speed-select")?.addEventListener("change", (e) => {
            state.readerSpeed = Number(e.target.value || 1);
            saveState();
        });

        $("read-stop-play-btn")?.addEventListener("click", () => {
            isContinuousReading = false;
            continuousStopToken += 1;
            if (activeAudioEl) {
                activeAudioEl.pause();
                activeAudioEl = null;
            }
            if ("speechSynthesis" in window) {
                try { window.speechSynthesis.cancel(); } catch (_) { }
            }
            if ($("read-speaking-indicator")) {
                $("read-speaking-indicator").textContent = "⏹️ تم إيقاف القراءة";
            }
        });

        $("read-resume-last-pos-btn")?.addEventListener("click", () => {
            const pos = state.lastReadingPosition;
            if (!pos || !pos.itemId) return;
            if (pos.mode && ["books", "situations", "chapter_stories"].includes(pos.mode)) {
                state.readingMode = pos.mode;
            }
            const list = getReadingCollection();
            const foundIdx = list.findIndex((x) => String(x.id) === String(pos.itemId));
            currentSpeakingSentenceIdx = typeof pos.sentenceIndex === "number" ? pos.sentenceIndex : 0;
            renderReading(foundIdx >= 0 ? foundIdx : 0);
            setTimeout(() => {
                const targetCard = document.querySelector(`#reading-text [data-sentence-idx="${currentSpeakingSentenceIdx}"]`);
                if (targetCard) {
                    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            }, 120);
        });
    }

    ensureSelectionQuickBar();
    if ($("read-voice-select")) $("read-voice-select").value = state.readerVoiceGender || "auto";
    if ($("read-speed-select")) $("read-speed-select").value = String(state.readerSpeed || 1);
    updateResumeBadgeText();
}

function getCurrentReadingItem() {
    const list = getReadingCollection();
    const sel = $("reading-select");
    const idx = Math.max(0, Math.min(list.length - 1, Number(sel?.value || 0)));
    return { item: list[idx] || list[0] || null, idx, list };
}

function getEffectiveVoiceAndRate() {
    const voiceMode = state.readerVoiceGender || "male";
    const rate = Number(state.readerSpeed || 1);
    const voiceGender = voiceMode === "female" ? "female" : "male";
    return { voiceGender, rate };
}

function setSpeakingIndicator(sentenceText, index) {
    const ind = $("read-speaking-indicator");
    if (ind) {
        ind.innerHTML = `🔊 <strong>جاري النطق الآن — الجملة #${index + 1}:</strong> <span dir="ltr" style="color:#fbbf24;">${escapeHtml(sentenceText)}</span>`;
    }
}

function renderReading(forcedIndex = null) {
    ensureReadingControls();
    document.querySelectorAll('#view-reading .sub-tab[data-rmode]').forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-rmode") === state.readingMode);
    });

    const list = getReadingCollection();
    const sel = $("reading-select");
    let activeIdx = typeof forcedIndex === "number" ? forcedIndex : Number(sel?.value || 0);
    if (isNaN(activeIdx) || activeIdx < 0 || activeIdx >= list.length) {
        activeIdx = list.length > 0 ? list.length - 1 : 0;
    }

    if (sel) {
        if (!list.length) {
            sel.innerHTML = `<option value="0">لا توجد عناصر في هذا القسم بعد</option>`;
        } else {
            sel.innerHTML = list
                .map((item, idx) => `<option value="${idx}">${escapeHtml(item.title)}</option>`)
                .join("");
            sel.value = String(activeIdx);
            sel.selectedIndex = activeIdx;
        }
    }

    const current = list[activeIdx] || list[0];
    const container = $("reading-text");
    if (!container) return;

    if (!current) {
        container.innerHTML = `<p class="helper-note">لا توجد قصص من الجمل بعد. اضغط «نهاية الفصل» داخل مخزن الجمل لتوليد قصة.</p>`;
        return;
    }

    const bookmark = state.readingBookmarks?.[String(current.id)];
    if (currentSpeakingSentenceIdx < 0 && bookmark && typeof bookmark.sentenceIndex === "number") {
        currentSpeakingSentenceIdx = bookmark.sentenceIndex;
    }

    recordLastReadingCheckpoint(current, currentSpeakingSentenceIdx >= 0 ? currentSpeakingSentenceIdx : 0);

    container.innerHTML = "";

    const pdfFileObj = sessionPdfFiles.get(current.id) || null;
    const pdfSource = pdfFileObj || getBookPdfSource(current);

    if (pdfSource) {
        const pdfHost = document.createElement("div");
        pdfHost.style.cssText =
            "border-radius:12px;overflow:hidden;border:1px solid rgba(56,189,248,0.35);background:#020617;";
        container.appendChild(pdfHost);
        renderInteractivePdfBook(pdfHost, current, pdfSource);
    } else {
        const bookPage = document.createElement("div");
        bookPage.style.cssText =
            "padding:20px;border-radius:12px;background:#0f172a;border:1px solid rgba(56,189,248,0.3);color:#f8fafc;line-height:1.9;font-size:17px;";
        const sentences = splitIntoSentences(current.text || "");
        sentences.forEach((sent, sIdx) => {
            const sSpan = document.createElement("span");
            sSpan.setAttribute("data-sentence-idx", String(sIdx));
            sSpan.dir = "ltr";
            sSpan.style.display = "inline";
            renderClickableWords(sSpan, `${sent} `, null);
            bookPage.appendChild(sSpan);
        });
        container.appendChild(bookPage);
    }

    container.onmouseup = async (ev) => {
        const selObj = window.getSelection ? window.getSelection() : null;
        const selText = collectSelectedWordsText();
        const qBar = ensureSelectionQuickBar();
        if (selText.length >= 2) {
            lastSelectedSentenceText = selText;
            const trEl = qBar.querySelector("#in-book-sel-tr");
            if (trEl) trEl.textContent = "⏳ جاري الترجمة...";
            qBar.style.display = "flex";
            const left = Math.max(10, Math.min(window.innerWidth - 360, (ev.clientX || 160) - 90));
            const top = Math.max(10, (ev.clientY || 160) - 52);
            qBar.style.left = `${left}px`;
            qBar.style.top = `${top}px`;

            const fastTr = localQuickTranslate(selText, "de-to-ar");
            if (trEl && lastSelectedSentenceText === selText) {
                trEl.textContent = fastTr;
            }

            const apiAr = await translateTextApi(selText, "de-to-ar");
            if (apiAr && trEl && lastSelectedSentenceText === selText) {
                trEl.textContent = apiAr;
            }
        } else if (qBar) {
            qBar.style.display = "none";
        }
    };

    $("read-ocr-scan-btn") && ($("read-ocr-scan-btn").onclick = async () => {
        const fileOrUrl = pdfFileObj || getBookPdfSource(current);
        if (!fileOrUrl) {
            if ($("read-last-saved-indicator")) $("read-last-saved-indicator").textContent = "⚠️ لا يوجد ملف PDF لقراءته بالـ OCR.";
            return;
        }
        const extracted = await extractTextFromPdfSource(
            fileOrUrl,
            (msg) => {
                if ($("read-speaking-indicator")) $("read-speaking-indicator").textContent = msg;
            },
            2,
            8
        );
        if (extracted) {
            current.text = extracted;
            saveState();
            if ($("read-last-saved-indicator")) $("read-last-saved-indicator").textContent = "✓ تم قراءة صفحات الكتاب بالـ OCR";
        } else if ($("read-speaking-indicator")) {
            $("read-speaking-indicator").textContent = "⚠️ تعذر استخراج نص واضح من الملف.";
        }
    });

    $("read-auto-play-btn") && ($("read-auto-play-btn").onclick = async () => {
        const sentences = splitIntoSentences(current.text || "");
        if (!sentences.length) return;
        isContinuousReading = true;
        const token = ++continuousStopToken;
        const startIdx = currentSpeakingSentenceIdx >= 0 ? currentSpeakingSentenceIdx : 0;

        for (let i = startIdx; i < sentences.length; i += 1) {
            if (!isContinuousReading || token !== continuousStopToken) break;
            currentSpeakingSentenceIdx = i;
            recordLastReadingCheckpoint(current, i);
            setSpeakingIndicator(sentences[i], i);
            const { voiceGender, rate } = getEffectiveVoiceAndRate();
            speakGerman(sentences[i], rate, voiceGender);
            const estimatedMs = Math.max(1600, Math.min(7500, (sentences[i].length * 75) / Math.max(0.5, rate)));
            await new Promise((r) => setTimeout(r, estimatedMs));
        }
        isContinuousReading = false;
    });
}
// ============================================================================
// [08] WRITING LAB, LINKED PEN INPUT, EDIT/DELETE SENTENCES & QUIZ MODE
// ============================================================================
function updateWritingCounter() {
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    const text = ($("write-editor")?.value || "").toLowerCase();
    const targets = ep?.targets || [];
    const matched = targets.filter((t) => text.includes(t.toLowerCase())).length;
    if ($("write-counter")) $("write-counter").textContent = `${matched} / ${targets.length} مُفعّلة`;
}

function buildKnownGermanWords() {
    const map = new Map();
    const safeCanonical = {
        ich: "Ich",
        du: "du",
        er: "er",
        sie: "sie",
        es: "es",
        wir: "wir",
        ihr: "ihr",
        bin: "bin",
        bist: "bist",
        ist: "ist",
        sind: "sind",
        seid: "seid",
        habe: "habe",
        hast: "hast",
        hat: "hat",
        haben: "haben",
        habt: "habt",
        lerne: "lerne",
        lernst: "lernst",
        lernt: "lernt",
        lernen: "lernen",
        lebe: "lebe",
        lebst: "lebst",
        lebt: "lebt",
        leben: "leben",
        wohne: "wohne",
        wohnst: "wohnst",
        wohnt: "wohnt",
        wohnen: "wohnen",
        arbeite: "arbeite",
        arbeitest: "arbeitest",
        arbeitet: "arbeitet",
        arbeiten: "arbeiten",
        komme: "komme",
        kommst: "kommst",
        kommt: "kommt",
        kommen: "kommen",
        heiße: "heiße",
        heißt: "heißt",
        heißen: "heißen",
        möchte: "möchte",
        möchtest: "möchtest",
        möchten: "möchten",
        jeden: "jeden",
        tag: "Tag",
        heute: "heute",
        jetzt: "jetzt",
        deutsch: "Deutsch",
        ägypten: "Ägypten",
        "saudi-arabien": "Saudi-Arabien",
        reisepass: "Reisepass",
        kaffee: "Kaffee",
        wasser: "Wasser",
        platz: "Platz",
        plan: "Plan",
        lösung: "Lösung"
    };

    Object.entries(safeCanonical).forEach(([k, v]) => map.set(k.toLowerCase(), v));
    Object.entries(SPELLING_CORRECTIONS).forEach(([wrong, right]) => {
        map.set(wrong.toLowerCase(), right);
    });

    state.verbs.forEach((v) => {
        if (v.infinitive && !map.has(v.infinitive.toLowerCase())) {
            map.set(v.infinitive.toLowerCase(), v.infinitive);
        }
        Object.values(v.forms || {}).forEach((form) => {
            String(form || "")
                .replace(/\.\.\./g, " ")
                .split(/\s+/)
                .forEach((tok) => {
                    const clean = tok.replace(/[.,!?;:()"'«»„“]/g, "");
                    if (clean && !map.has(clean.toLowerCase())) {
                        map.set(clean.toLowerCase(), clean);
                    }
                });
        });
    });

    return map;
}

function normalizeForFuzzyMatch(str) {
    return String(str || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
}

function levenshteinDistance(a, b) {
    const s = String(a || ""), t = String(b || ""), m = s.length, n = t.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i += 1) dp[i][0] = i;
    for (let j = 0; j <= n; j += 1) dp[0][j] = j;
    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const cost = s[i - 1] === t[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[m][n];
}

function detectWritingIssues(text) {
    const raw = String(text || "");
    if (!raw.trim()) return [];
    const knownMap = buildKnownGermanWords();
    const issues = [];
    const tokenRegex = /[A-Za-zÄÖÜäöüß]+/g;
    let match;

    while ((match = tokenRegex.exec(raw)) !== null) {
        const word = match[0];
        const start = match.index;
        const end = start + word.length;
        const lower = word.toLowerCase();

        if (SPELLING_CORRECTIONS[lower]) {
            issues.push({
                wrong: word,
                suggestion: SPELLING_CORRECTIONS[lower],
                start,
                end,
                reason: "تعديل Umlaut أو ß"
            });
            continue;
        }

        if (knownMap.has(lower)) {
            const canonical = knownMap.get(lower);
            if (canonical && canonical !== word && canonical.toLowerCase() === lower) {
                issues.push({
                    wrong: word,
                    suggestion: canonical,
                    start,
                    end,
                    reason: "حالة الأحرف الألمانية الصحيحة"
                });
            }
            continue;
        }

        const normWord = normalizeForFuzzyMatch(lower);
        let bestCandidate = "";
        let bestDist = Infinity;

        knownMap.forEach((candidate, candLower) => {
            if (SPELLING_CORRECTIONS[candLower]) return;
            if (normalizeForFuzzyMatch(candLower) === normWord && candLower !== lower) {
                bestCandidate = candidate;
                bestDist = 0;
                return;
            }
            if (Math.abs(candLower.length - lower.length) <= 1 && lower.length >= 5) {
                const d = levenshteinDistance(lower, candLower);
                if (d === 1 && d < bestDist) {
                    bestDist = d;
                    bestCandidate = candidate;
                }
            }
        });

        if (bestCandidate) {
            issues.push({
                wrong: word,
                suggestion: bestCandidate,
                start,
                end,
                reason: "إملاء قريب محتمل"
            });
        }
    }

    return issues;
}

function applySingleCorrection(targetId, issue) {
    const inputEl = $(targetId);
    if (!inputEl || !issue) return;
    const current = inputEl.value || "";
    inputEl.value = `${current.slice(0, issue.start)}${issue.suggestion}${current.slice(issue.end)}`;
    inputEl.focus();
    if (targetId === "write-editor") updateWritingCounter();
    if (targetId === "ep-output-input") {
        const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        renderLessonTargetsAndFeedback(curEp);
    }
    renderWritingDiagnostics();
}

function renderFeedbackBoxForInput(containerId, targetId, text) {
    const box = $(containerId);
    if (!box) return;
    const issues = detectWritingIssues(text);
    if (!String(text || "").trim()) {
        box.innerHTML = "";
        return;
    }
    if (!issues.length) {
        box.innerHTML = `<div style="margin-top:8px;padding:8px 12px;border-radius:10px;background:rgba(6,78,59,0.25);border:1px solid rgba(16,185,129,0.35);color:#6ee7b7;font-size:13px;">✓ لا توجد أخطاء إملائية ظاهرة في النص الحالي.</div>`;
        return;
    }
    box.innerHTML = `
    <div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(127,29,29,0.22);border:1px solid rgba(248,113,113,0.45);display:flex;flex-direction:column;gap:8px;">
      <div style="font-size:13px;font-weight:700;color:#fca5a5;">تنبيه إملائي (${issues.length}) — اضغط على التصحيح لتبديله فوراً:</div>
      ${issues.map((iss, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:7px 10px;border-radius:9px;background:rgba(15,23,42,0.72);border:1px solid rgba(148,163,184,0.2);">
            <div style="font-size:13px;color:#e2e8f0;">
              <span>كتبت خطأ: </span>
              <strong dir="ltr" style="color:#f87171;text-decoration:line-through;">${escapeHtml(iss.wrong)}</strong>
              <span style="color:#94a3b8;margin:0 6px;">←</span>
              <span>الصح: </span>
              <strong dir="ltr" style="color:#34d399;">${escapeHtml(iss.suggestion)}</strong>
              <span style="color:#94a3b8;font-size:12px;margin-right:6px;">(${escapeHtml(iss.reason)})</span>
            </div>
            <button type="button" class="spell-fix-btn" data-fix-idx="${idx}" style="padding:5px 12px;border-radius:8px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.18);color:#a7f3d0;font-size:12px;font-weight:700;cursor:pointer;">تصحيح</button>
          </div>`
    ).join("")}
    </div>`;

    box.querySelectorAll(".spell-fix-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-fix-idx"));
            if (issues[idx]) applySingleCorrection(targetId, issues[idx]);
        });
    });
}

function renderWritingDiagnostics() {
    renderFeedbackBoxForInput("prof-spell-feedback", "prof-de", $("prof-de")?.value || "");
    renderFeedbackBoxForInput("write-spell-feedback", "write-editor", $("write-editor")?.value || "");
    renderFeedbackBoxForInput("ep-output-feedback", "ep-output-input", $("ep-output-input")?.value || "");
}

function insertTextIntoTargetField(targetId, snippet) {
    const field = $(targetId) || $("write-editor") || $("prof-de");
    if (!field || !snippet) return;
    const val = field.value || "";
    const sep = val && !/\s$/.test(val) ? " " : "";
    field.value = `${val}${sep}${snippet}`;
    field.focus();
    if (field.id === "write-editor") updateWritingCounter();
    renderWritingDiagnostics();
}

function insertSpecialCharIntoActiveField(ch) {
    const activeId = document.activeElement?.id || "";
    const targetId = ["prof-de", "write-editor", "ep-output-input"].includes(activeId)
        ? activeId
        : activeWritingTargetId;
    const field = $(targetId) || $("write-editor") || $("prof-de") || $("ep-output-input");
    if (!field) return;

    const val = field.value || "";
    const start = typeof field.selectionStart === "number" ? field.selectionStart : val.length;
    const end = typeof field.selectionEnd === "number" ? field.selectionEnd : val.length;

    field.value = `${val.slice(0, start)}${ch}${val.slice(end)}`;
    const nextPos = start + ch.length;
    field.focus();
    try { field.setSelectionRange(nextPos, nextPos); } catch (_) { }
    if (field.id === "write-editor") updateWritingCounter();
    if (field.id === "ep-output-input") {
        const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        renderLessonTargetsAndFeedback(curEp);
    }
    renderWritingDiagnostics();
}

function attachStylusCanvas(canvasId, clearBtnId) {
    const canvas = $(canvasId);
    const clearBtn = $(clearBtnId);
    if (!canvas || canvas.dataset.boundPen) return;
    canvas.dataset.boundPen = "1";

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let drawing = false;

    const getPos = (ev) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / (rect.width || 1);
        const scaleY = canvas.height / (rect.height || 1);
        return {
            x: (ev.clientX - rect.left) * scaleX,
            y: (ev.clientY - rect.top) * scaleY
        };
    };

    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", (ev) => {
        drawing = true;
        canvas.setPointerCapture?.(ev.pointerId);
        const p = getPos(ev);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener("pointermove", (ev) => {
        if (!drawing) return;
        const p = getPos(ev);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
    });
    const stopDraw = () => {
        drawing = false;
    };
    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    clearBtn?.addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
}

function ensureGermanCharDashboard() {
    const writeView = $("view-writing");
    if (!writeView) return;

    if (!$("german-char-dashboard")) {
        const dash = document.createElement("div");
        dash.id = "german-char-dashboard";
        dash.style.cssText = "margin:14px 0;padding:12px 14px;border-radius:14px;background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:8px;";
        dash.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:14px;color:#38bdf8;">لوحة حروف ألمانية للنسخ والكتابة السريعة</strong>
        <span id="german-char-dashboard-status" style="font-size:12px;color:#94a3b8;">اضغط على أي حرف لإدراجه مباشرة في خانة الكتابة</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;" dir="ltr">
        ${GERMAN_SPECIAL_CHARS.map(
            (ch) => `<button type="button" class="de-special-char-btn" data-char="${escapeHtml(ch)}" style="min-width:42px;height:38px;padding:0 10px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.9);color:#f8fafc;font-size:16px;font-weight:700;cursor:pointer;">${escapeHtml(ch)}</button>`
        ).join("")}
      </div>`;

        const firstCard = writeView.firstElementChild;
        if (firstCard) writeView.insertBefore(dash, firstCard);
        else writeView.prepend(dash);

        dash.querySelectorAll(".de-special-char-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const ch = btn.getAttribute("data-char") || "";
                if (ch) insertSpecialCharIntoActiveField(ch);
            });
        });
    }

    if ($("prof-de") && !$("prof-spell-feedback")) {
        const fb1 = document.createElement("div");
        fb1.id = "prof-spell-feedback";
        $("prof-de").insertAdjacentElement("afterend", fb1);
    }
    if ($("write-editor") && !$("write-spell-feedback")) {
        const fb2 = document.createElement("div");
        fb2.id = "write-spell-feedback";
        $("write-editor").insertAdjacentElement("afterend", fb2);
    }

    if (!$("writing-stylus-card")) {
        const penCard = document.createElement("div");
        penCard.id = "writing-stylus-card";
        penCard.style.cssText =
            "margin:14px 0;padding:14px;border-radius:14px;background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.3);display:flex;flex-direction:column;gap:8px;";
        penCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:14px;color:#38bdf8;">✍️ لوحة الكتابة بالقلم (تسمّع في خانة الكتابة فوقها)</strong>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <input type="text" id="write-pen-text-bridge" dir="ltr" placeholder="اكتب النص المراد إرساله للخانة فوق..." style="padding:5px 10px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
          <button type="button" id="write-pen-send-btn" style="padding:5px 12px;border-radius:8px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">إدراج في الخانة ↑</button>
          <button type="button" id="write-pen-clear-btn" style="padding:5px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">مسح اللوحة</button>
        </div>
      </div>
      <canvas id="write-stylus-canvas" width="760" height="150" style="width:100%;height:140px;border-radius:10px;background:#020617;border:1px solid rgba(148,163,184,0.25);"></canvas>
      <div id="write-pen-live-note" style="font-size:12px;color:#94a3b8;">ارسم بالقلم أو اكتب في الخانة الصغيرة واضغط «إدراج في الخانة ↑» ليسمّع مباشرة في خانة الكتابة أعلاه.</div>
    `;
        const editorEl = $("write-editor");
        if (editorEl) editorEl.insertAdjacentElement("afterend", penCard);

        attachStylusCanvas("write-stylus-canvas", "write-pen-clear-btn");

        const sendPenToAbove = () => {
            const bridge = $("write-pen-text-bridge");
            const txt = (bridge?.value || "").trim();
            if (!txt) return;
            insertTextIntoTargetField("write-editor", txt);
            if (bridge) bridge.value = "";
        };

        $("write-pen-send-btn")?.addEventListener("click", sendPenToAbove);
        $("write-pen-text-bridge")?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                sendPenToAbove();
            }
        });
    }

    const profList = $("prof-list");
    if (profList && !$("prof-identity-controls")) {
        const ctrl = document.createElement("div");
        ctrl.id = "prof-identity-controls";
        ctrl.style.cssText = "margin:10px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
        ctrl.innerHTML = `
      <button type="button" id="prof-auto-translate-btn" style="padding:7px 12px;border-radius:9px;border:1px solid rgba(56,189,248,0.4);background:rgba(14,165,233,0.16);color:#bae6fd;font-weight:700;cursor:pointer;">🌐 ترجمة تلقائية للخانة الأخرى</button>
      <button type="button" id="prof-quiz-toggle-btn" style="padding:7px 12px;border-radius:9px;border:1px solid rgba(251,191,36,0.45);background:rgba(245,158,11,0.16);color:#fde68a;font-weight:700;cursor:pointer;">🧠 وضع اختبار (إخفاء الألماني)</button>
      <span id="prof-identity-status" style="font-size:12px;color:#94a3b8;"></span>
    `;
        profList.insertAdjacentElement("beforebegin", ctrl);

        $("prof-auto-translate-btn")?.addEventListener("click", async () => {
            const deInput = $("prof-de");
            const arInput = $("prof-ar");
            const st = $("prof-identity-status");
            const deVal = (deInput?.value || "").trim();
            const arVal = (arInput?.value || "").trim();

            if (!deVal && arVal) {
                if (st) st.textContent = "⏳ جاري استخراج الترجمة الألمانية...";
                const deOut = await translateTextApi(arVal, "ar-to-de");
                if (deInput) deInput.value = deOut;
                if (st) st.textContent = "✓ تم توليد الجملة الألمانية؛ اضغط إضافة لحفظها تراكمياً.";
                renderWritingDiagnostics();
            } else if (deVal && !arVal) {
                if (st) st.textContent = "⏳ جاري ترجمة الجملة للعربية...";
                const arOut = await translateTextApi(deVal, "de-to-ar");
                if (arInput) arInput.value = arOut;
                if (st) st.textContent = "✓ تم توليد الترجمة العربية؛ اضغط إضافة لحفظها تراكمياً.";
            }
        });

        $("prof-quiz-toggle-btn")?.addEventListener("click", () => {
            profList.classList.toggle("quiz-hide-de");
            renderWriting();
        });
    }
}
let notebookHideAll = true;
const notebookRevealed = new Set();
const notebookDrawings = new Map();

function ensureWritingLayout() {
    const view = $("view-writing");
    if (!view) return;

    const panels = view.querySelectorAll(".studio-grid > .panel");
    if (panels.length >= 2) {
        panels[0].style.display = "none";
        panels[1].style.gridColumn = "1 / -1";
        panels[1].style.maxWidth = "900px";
        panels[1].style.margin = "0 auto";
        panels[1].style.width = "100%";
    }

    if (!$("open-notebook-btn")) {
        const btn = document.createElement("button");
        btn.id = "open-notebook-btn";
        btn.type = "button";
        btn.textContent = "✍️ افتح كراسة الجمل بالقلم";
        btn.style.cssText = "width:100%;margin:12px 0;padding:13px;border-radius:12px;border:1px solid rgba(251,191,36,0.55);background:rgba(245,158,11,0.22);color:#fde68a;font-weight:900;font-size:16px;cursor:pointer;";
        btn.addEventListener("click", openSentenceNotebook);
        $("prof-list")?.insertAdjacentElement("beforebegin", btn);
    }
}

function openSentenceNotebook() {
    document.getElementById("sentence-notebook")?.remove();
    notebookHideAll = true;
    notebookRevealed.clear();

    const overlay = document.createElement("div");
    overlay.id = "sentence-notebook";
    overlay.style.cssText = "position:fixed;inset:0;z-index:9995;background:#020617;overflow-y:auto;padding:18px;";
    overlay.innerHTML = `
      <div style="max-width:1000px;margin:0 auto;">
        <div style="position:sticky;top:0;background:#020617;padding:10px 0;z-index:2;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <h2 style="color:#f8fafc;margin:0;">✍️ كراسة الجمل</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="notebook-toggle-all" type="button" style="padding:9px 16px;border-radius:9px;border:1px solid rgba(251,191,36,0.55);background:rgba(245,158,11,0.22);color:#fde68a;font-weight:800;cursor:pointer;">إظهار كل الألماني</button>
            <button id="notebook-close" type="button" style="padding:9px 16px;border-radius:9px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.3);color:#fca5a5;font-weight:800;cursor:pointer;">إغلاق ✕</button>
          </div>
        </div>
        <div id="notebook-list"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const renderNotebook = () => {
        state.profileSentences.forEach((s, idx) => {
            const oldCanvas = document.getElementById(`notebook-canvas-${idx}`);
            if (oldCanvas) notebookDrawings.set(idx, oldCanvas.toDataURL());
        });

        const list = overlay.querySelector("#notebook-list");
        list.innerHTML = state.profileSentences.map((s, idx) => {
            const cleanAr = !s.ar || s.ar.includes("غير متاحة") ? localQuickTranslate(s.de, "de-to-ar") : s.ar;
            const shown = !notebookHideAll || notebookRevealed.has(idx);
            return `
            <div style="margin:16px 0;padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(148,163,184,0.25);">
              <div style="font-size:19px;font-weight:800;color:#f8fafc;margin-bottom:6px;">${idx + 1}. ${escapeHtml(cleanAr)}</div>
              <div dir="ltr" style="min-height:28px;font-size:18px;font-weight:700;color:${shown ? "#34d399" : "#fbbf24"};margin-bottom:10px;">
                ${shown ? escapeHtml(s.de) : "✏️ اكتب الترجمة الألمانية بالقلم تحت..."}
              </div>
              <canvas id="notebook-canvas-${idx}" width="1100" height="150"
                style="width:100%;height:120px;border-radius:12px;background:#0f172a;border:1px solid rgba(251,191,36,0.3);touch-action:none;"></canvas>
              <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
                <button type="button" class="notebook-reveal" data-i="${idx}" style="padding:8px 16px;border-radius:9px;border:1px solid rgba(52,211,153,0.55);background:rgba(16,185,129,0.22);color:#a7f3d0;font-weight:800;cursor:pointer;">
                  ${shown ? "إخفاء الإجابة" : "إظهار الإجابة"}
                </button>
                <button type="button" class="notebook-clear" data-i="${idx}" style="padding:8px 16px;border-radius:9px;border:1px solid rgba(148,163,184,0.4);background:rgba(30,41,59,0.8);color:#cbd5e1;font-weight:700;cursor:pointer;">مسح كتابتي</button>
                <button type="button" class="notebook-listen" data-i="${idx}" style="padding:8px 16px;border-radius:9px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">🔊 نطق</button>
              </div>
            </div>`;
        }).join("");

        state.profileSentences.forEach((s, idx) => {
            attachStylusCanvas(`notebook-canvas-${idx}`, null);
            const saved = notebookDrawings.get(idx);
            const canvas = document.getElementById(`notebook-canvas-${idx}`);
            if (saved && canvas) {
                const img = new Image();
                img.onload = () => canvas.getContext("2d")?.drawImage(img, 0, 0);
                img.src = saved;
            }
        });

        list.querySelectorAll(".notebook-reveal").forEach((b) => {
            b.addEventListener("click", () => {
                const idx = Number(b.getAttribute("data-i"));
                if (notebookRevealed.has(idx)) notebookRevealed.delete(idx);
                else notebookRevealed.add(idx);
                renderNotebook();
            });
        });

        list.querySelectorAll(".notebook-clear").forEach((b) => {
            b.addEventListener("click", () => {
                const idx = Number(b.getAttribute("data-i"));
                notebookDrawings.delete(idx);
                const canvas = document.getElementById(`notebook-canvas-${idx}`);
                const ctx = canvas?.getContext("2d");
                if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
            });
        });

        list.querySelectorAll(".notebook-listen").forEach((b) => {
            b.addEventListener("click", () => {
                const s = state.profileSentences[Number(b.getAttribute("data-i"))];
                if (s) speakGerman(s.de, 1.08, state.readerVoiceGender);
            });
        });

        const toggleBtn = overlay.querySelector("#notebook-toggle-all");
        toggleBtn.textContent = notebookHideAll ? "إظهار كل الألماني" : "إخفاء كل الألماني";
    };

    overlay.querySelector("#notebook-toggle-all").addEventListener("click", () => {
        notebookHideAll = !notebookHideAll;
        if (notebookHideAll) notebookRevealed.clear();
        renderNotebook();
    });

    overlay.querySelector("#notebook-close").addEventListener("click", () => overlay.remove());

    renderNotebook();
}
function renderWriting() {
    ensureWritingLayout();
    ensureGermanCharDashboard();
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    if ($("write-targets")) {
        $("write-targets").innerHTML = ep.targets.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("");
    }
    if ($("prof-list")) {
        const hideDe = $("prof-list").classList.contains("quiz-hide-de");
        $("prof-list").innerHTML = state.profileSentences.map((s, idx) => {
            const cleanAr = !s.ar || s.ar.includes("غير متاحة") ? localQuickTranslate(s.de, "de-to-ar") : s.ar;
            return `
        <div class="profile-item" style="flex-direction:column;align-items:stretch;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              ${hideDe ? `<div style="color:#fbbf24;font-size:12px;">[وضع الاختبار — اكتب الترجمة الألمانية تحت الجملة]</div>` : `<strong dir="ltr">${escapeHtml(s.de)}</strong>`}
              <div>${escapeHtml(cleanAr)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="prof-listen" data-i="${idx}">نطق</button>
              <button type="button" class="prof-edit-btn" data-i="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:rgba(14,165,233,0.16);color:#bae6fd;cursor:pointer;">تعديل</button>
              <button type="button" class="prof-del-btn" data-i="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(248,113,113,0.4);background:rgba(127,29,29,0.25);color:#fca5a5;cursor:pointer;">حذف</button>
            </div>
          </div>
          <div class="prof-edit-box hidden" data-edit-i="${idx}" style="display:none;flex-direction:column;gap:6px;padding:8px;border-radius:8px;background:rgba(15,23,42,0.85);">
            <input type="text" class="prof-edit-de" dir="ltr" value="${escapeHtml(s.de)}" style="padding:6px 10px;border-radius:7px;background:#020617;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
            <input type="text" class="prof-edit-ar" value="${escapeHtml(cleanAr)}" style="padding:6px 10px;border-radius:7px;background:#020617;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
            <div style="display:flex;gap:6px;">
              <button type="button" class="prof-save-edit-btn" style="padding:5px 12px;border-radius:7px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;cursor:pointer;">حفظ التعديل</button>
            </div>
          </div>
          ${hideDe ? `
            <div style="padding:10px;border-radius:10px;background:rgba(2,6,23,0.75);border:1px solid rgba(251,191,36,0.35);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <input type="text" class="prof-inline-ans" data-i="${idx}" dir="ltr" placeholder="اكتب هنا الترجمة الألمانية..." style="flex:1;min-width:180px;padding:6px 10px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
                <button type="button" class="prof-inline-voice" data-i="${idx}" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.45);background:rgba(14,165,233,0.18);color:#bae6fd;cursor:pointer;">🎤 صوت</button>
                <button type="button" class="prof-inline-check" data-i="${idx}" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">تحقق</button>
              </div>
              <canvas id="prof-line-canvas-${idx}" width="580" height="90" style="width:100%;height:80px;border-radius:8px;background:#0f172a;border:1px solid rgba(148,163,184,0.22);"></canvas>
              <div class="prof-inline-fb" data-i="${idx}" style="font-size:12px;color:#cbd5e1;"></div>
            </div>` : ""}
        </div>`;
        }).join("");

        $("prof-list").querySelectorAll(".prof-listen").forEach((b) => {
            b.addEventListener("click", () => {
                const s = state.profileSentences[Number(b.getAttribute("data-i"))];
                if (s) speakGerman(s.de, 1.08, state.readerVoiceGender);
            });
        });

        $("prof-list").querySelectorAll(".prof-del-btn").forEach((b) => {
            b.addEventListener("click", () => {
                const idx = Number(b.getAttribute("data-i"));
                state.profileSentences.splice(idx, 1);
                saveState();
                renderWriting();
            });
        });

        $("prof-list").querySelectorAll(".prof-edit-btn").forEach((b) => {
            b.addEventListener("click", () => {
                const idx = Number(b.getAttribute("data-i"));
                const box = $("prof-list").querySelector(`.prof-edit-box[data-edit-i="${idx}"]`);
                if (!box) return;
                const hidden = box.classList.contains("hidden");
                box.classList.toggle("hidden", !hidden);
                box.style.display = hidden ? "flex" : "none";
            });
        });

        $("prof-list").querySelectorAll(".prof-save-edit-btn").forEach((b) => {
            b.addEventListener("click", () => {
                const box = b.closest(".prof-edit-box");
                const idx = Number(box?.getAttribute("data-edit-i"));
                const newDe = (box?.querySelector(".prof-edit-de")?.value || "").trim();
                const newAr = (box?.querySelector(".prof-edit-ar")?.value || "").trim();
                if (!newDe && !newAr) return;
                state.profileSentences[idx] = {
                    de: newDe || state.profileSentences[idx].de,
                    ar: newAr || state.profileSentences[idx].ar
                };
                saveState();
                renderWriting();
            });
        });

        if (hideDe) {
            const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
            state.profileSentences.forEach((s, idx) => {
                attachStylusCanvas(`prof-line-canvas-${idx}`, null);
                const card = $("prof-list").children[idx];
                const ansInput = card?.querySelector(".prof-inline-ans");
                const fbEl = card?.querySelector(".prof-inline-fb");
                card?.querySelector(".prof-inline-check")?.addEventListener("click", () => {
                    const given = (ansInput?.value || "").trim().toLowerCase();
                    const expected = (s.de || "").trim().toLowerCase();
                    if (!fbEl) return;
                    if (given && (expected.includes(given) || given === expected)) {
                        fbEl.textContent = `✓ ممتاز! الجملة الألمانية: ${s.de}`;
                    } else {
                        fbEl.textContent = `الجملة الأصلية: ${s.de}`;
                    }
                });
                card?.querySelector(".prof-inline-voice")?.addEventListener("click", () => {
                    if (!SR) {
                        if (fbEl) fbEl.textContent = "المتصفح لا يدعم الإدخال الصوتي المباشر؛ اكتب في الخانة.";
                        return;
                    }
                    const rec = new SR();
                    rec.lang = "de-DE";
                    rec.onresult = (ev) => {
                        const spoken = ev.results?.[0]?.[0]?.transcript || "";
                        if (ansInput) ansInput.value = spoken;
                        if (fbEl) fbEl.textContent = `تم سماع: "${spoken}"`;
                    };
                    try { rec.start(); } catch (_) { }
                });
            });
        }
    }
    updateWritingCounter();
    renderWritingDiagnostics();
    updateBadges();
}
// ============================================================================
// [09] VERBS CONJUGATION & SMART PROGRESSIVE QUIZ LAB
// ============================================================================
const IRREGULAR_VERBS = new Set([
    "sein", "haben", "werden", "wissen", "tun",
    "können", "müssen", "dürfen", "wollen", "sollen", "mögen",
    "sprechen", "sehen", "lesen", "geben", "nehmen", "essen",
    "fahren", "laufen", "schlafen", "tragen", "waschen",
    "helfen", "treffen", "vergessen", "gefallen", "empfehlen",
    "sterben", "werfen", "brechen", "stehlen", "gelten",
    "halten", "lassen", "fangen", "wachsen", "raten", "laden"
]);

const SEPARABLE_PREFIXES = [
    "zurück", "zusammen", "weiter", "vorbei", "herein", "hinein",
    "heraus", "hinaus", "herunter", "hinunter", "auf", "aus", "an",
    "ab", "bei", "ein", "mit", "nach", "vor", "weg", "zu", "los",
    "fest", "frei", "hin", "her", "um", "unter", "über", "durch",
    "wieder", "teil", "statt", "fern", "kennen"
];

const INSEPARABLE_VERBS = new Set([
    "verstehen", "bekommen", "beginnen", "besuchen", "bezahlen",
    "erklären", "erzählen", "gehören", "gefallen", "vergessen",
    "verkaufen", "verlieren", "versuchen", "empfehlen", "entscheiden",
    "entstehen", "entwickeln", "zerstören", "missverstehen"
]);

function detectVerbType(infinitive) {
    const inf = String(infinitive || "").trim().toLowerCase();
    if (!inf) return "regular";

    const existing = state.verbs.find(
        (v) => String(v.infinitive || "").toLowerCase() === inf
    );
    if (existing?.type) return existing.type;

    if (!INSEPARABLE_VERBS.has(inf)) {
        const prefix = SEPARABLE_PREFIXES.find(
            (p) => inf.startsWith(p) && inf.length > p.length + 3
        );
        if (prefix) return "compound";
    }

    if (IRREGULAR_VERBS.has(inf)) return "irregular";
    return "regular";
}

async function translateTextApi(text, direction = "de-to-ar") {
    const clean = String(text || "").trim();
    if (!clean) return "";

    try {
        const response = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: clean, direction })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) return "";
        return String(data.translation || "").trim();
    } catch (_) {
        return "";
    }
}

let verbInfoRequestId = 0;

let lastVerbNotice = "";

async function fillVerbInfoFromInput() {
    const infinitiveInput = $("verb-infinitive-input");
    const typeSelect = $("verb-type-select");
    const meaningInput = $("verb-meaning-input");
    if (!infinitiveInput || !typeSelect || !meaningInput) return;

    const typed = infinitiveInput.value.trim().toLowerCase();
    if (!typed) return;

    const infinitive = guessVerbInfinitive(typed);
    const existing = state.verbs.find(
        (v) => String(v.infinitive || "").toLowerCase() === infinitive
    );

    if (infinitive !== typed) {
        infinitiveInput.value = infinitive;
        const notice = existing
            ? `⚠️ "${typed}" تصريف من "${infinitive}"، والفعل موجود عندك قبل كده، مش هيتضاف تاني.`
            : `✏️ "${typed}" تصريف، أصل الفعل "${infinitive}"، صلّحته لك.`;
        if (lastVerbNotice !== notice) {
            lastVerbNotice = notice;
            alert(notice);
        }
    } else if (existing) {
        const notice = `⚠️ الفعل "${infinitive}" موجود عندك قبل كده، مش هيتضاف تاني.`;
        if (lastVerbNotice !== notice) {
            lastVerbNotice = notice;
            alert(notice);
        }
    }

    if (existing) {
        typeSelect.value = existing.type || detectVerbType(infinitive);
        meaningInput.value = existing.meaning || "";
        return;
    }

    typeSelect.value = detectVerbType(infinitive);

    const localMeaning = lookupArabicMeaning(infinitive);
    if (localMeaning) {
        meaningInput.value = localMeaning;
        return;
    }

    const requestId = ++verbInfoRequestId;
    meaningInput.placeholder = "جاري ترجمة الفعل...";
    const translated = await Promise.race([
        translateTextApi(infinitive, "de-to-ar").catch(() => ""),
        new Promise((resolve) => setTimeout(() => resolve(""), 10000)),
    ]);
    if (requestId !== verbInfoRequestId) return;
    if (translated && !translated.includes("ترجمة مباشرة")) {
        meaningInput.value = translated;
    }
    meaningInput.placeholder = "معنى الفعل بالعربي";
}
const IRREGULAR_FORM_TO_INFINITIVE = {
    bin: "sein", bist: "sein", ist: "sein", sind: "sein", seid: "sein",
    habe: "haben", hast: "haben", hat: "haben", habt: "haben",
    werde: "werden", wirst: "werden", wird: "werden", werdet: "werden",
    kann: "können", kannst: "können", könnt: "können",
    muss: "müssen", musst: "müssen", müsst: "müssen",
    will: "wollen", willst: "wollen", wollt: "wollen",
    darf: "dürfen", darfst: "dürfen", dürft: "dürfen",
    soll: "sollen", sollst: "sollen", sollt: "sollen",
    mag: "mögen", magst: "mögen", mögt: "mögen",
    weiß: "wissen", weißt: "wissen", wisst: "wissen",
    sprichst: "sprechen", spricht: "sprechen",
    hilfst: "helfen", hilft: "helfen",
    isst: "essen", vergisst: "vergessen",
    liest: "lesen", siehst: "sehen", sieht: "sehen",
    fährst: "fahren", fährt: "fahren",
    läufst: "laufen", läuft: "laufen",
    schläfst: "schlafen", schläft: "schlafen",
    trägst: "tragen", trägt: "tragen",
    gibst: "geben", gibt: "geben",
    nimmst: "nehmen", nimmt: "nehmen",
    triffst: "treffen", trifft: "treffen"
};

function guessVerbInfinitive(rawWord) {
    const clean = String(rawWord || "").trim().toLowerCase().replace(/[.,!?;:()"'«»„“]/g, "");
    if (!clean) return "";

    const existing = findMatchingVerb(clean);
    if (existing) return String(existing.infinitive || clean).toLowerCase();

    if (IRREGULAR_FORM_TO_INFINITIVE[clean]) return IRREGULAR_FORM_TO_INFINITIVE[clean];
    if (clean.endsWith("en") || clean.endsWith("ern") || clean.endsWith("eln")) return clean;
    if (clean.endsWith("est")) return `${clean.slice(0, -3)}en`;
    if (clean.endsWith("st")) return `${clean.slice(0, -2)}en`;
    if (clean.endsWith("et")) return `${clean.slice(0, -2)}en`;
    if (clean.endsWith("t")) return `${clean.slice(0, -1)}en`;
    if (clean.endsWith("e")) return `${clean}n`;
    return clean;
}
function conjugateVerb(inf, type) {
    const clean = String(inf || "").trim();
    const stem = clean.endsWith("en") ? clean.slice(0, -2) : clean;
    if (type === "compound") {
        return {
            ich: `${stem}e ...`, du: `${stem}st ...`, "er/sie/es": `${stem}t ...`,
            wir: `${stem}en ...`, ihr: `${stem}t ...`, "sie/Sie": `${stem}en ...`
        };
    }
    return {
        ich: `${stem}e`, du: `${stem}st`, "er/sie/es": `${stem}t`,
        wir: `${stem}en`, ihr: `${stem}t`, "sie/Sie": `${stem}en`
    };
}

function buildImperativeForm(verbObj) {
    const inf = String(verbObj?.infinitive || "").trim();
    const stem = inf.endsWith("en") ? inf.slice(0, -2) : inf;
    if (verbObj?.type === "compound" && inf.includes("auf")) {
        const base = inf.replace(/^auf/, "");
        const bStem = base.endsWith("en") ? base.slice(0, -2) : base;
        return `${bStem[0].toUpperCase()}${bStem.slice(1)} ... auf!`;
    }
    return `${stem[0].toUpperCase()}${stem.slice(1)}!`;
}

let activeVerbQuizSession = null;

const VERB_SENTENCE_EXAMPLES = {
    lernen: {
        ich: "Ich ___ Deutsch.",
        du: "Du ___ Deutsch.",
        "er/sie/es": "Er ___ Deutsch.",
        wir: "Wir ___ Deutsch.",
        ihr: "Ihr ___ Deutsch.",
        "sie/Sie": "Sie ___ Deutsch."
    },
    sprechen: {
        ich: "Ich ___ Deutsch.",
        du: "Du ___ Deutsch.",
        "er/sie/es": "Er ___ Deutsch.",
        wir: "Wir ___ Deutsch.",
        ihr: "Ihr ___ Deutsch.",
        "sie/Sie": "Sie ___ Deutsch."
    },
    verstehen: {
        ich: "Ich ___ das Wort.",
        du: "Du ___ das Wort.",
        "er/sie/es": "Er ___ das Wort.",
        wir: "Wir ___ das Wort.",
        ihr: "Ihr ___ das Wort.",
        "sie/Sie": "Sie ___ das Wort."
    },
    wohnen: {
        ich: "Ich ___ in Berlin.",
        du: "Du ___ in Berlin.",
        "er/sie/es": "Er ___ in Berlin.",
        wir: "Wir ___ in Berlin.",
        ihr: "Ihr ___ in Berlin.",
        "sie/Sie": "Sie ___ in Berlin."
    },
    arbeiten: {
        ich: "Ich ___ hier.",
        du: "Du ___ hier.",
        "er/sie/es": "Er ___ hier.",
        wir: "Wir ___ hier.",
        ihr: "Ihr ___ hier.",
        "sie/Sie": "Sie ___ hier."
    },
    gehen: {
        ich: "Ich ___ nach Hause.",
        du: "Du ___ nach Hause.",
        "er/sie/es": "Er ___ nach Hause.",
        wir: "Wir ___ nach Hause.",
        ihr: "Ihr ___ nach Hause.",
        "sie/Sie": "Sie ___ nach Hause."
    },
    kommen: {
        ich: "Ich ___ aus Ägypten.",
        du: "Du ___ aus Ägypten.",
        "er/sie/es": "Er ___ aus Ägypten.",
        wir: "Wir ___ aus Ägypten.",
        ihr: "Ihr ___ aus Ägypten.",
        "sie/Sie": "Sie ___ aus Ägypten."
    },
    haben: {
        ich: "Ich ___ ein Buch.",
        du: "Du ___ ein Buch.",
        "er/sie/es": "Er ___ ein Buch.",
        wir: "Wir ___ ein Buch.",
        ihr: "Ihr ___ ein Buch.",
        "sie/Sie": "Sie ___ ein Buch."
    },
    sein: {
        ich: "Ich ___ müde.",
        du: "Du ___ müde.",
        "er/sie/es": "Er ___ müde.",
        wir: "Wir ___ müde.",
        ihr: "Ihr ___ müde.",
        "sie/Sie": "Sie ___ müde."
    },
    machen: {
        ich: "Ich ___ die Arbeit.",
        du: "Du ___ die Arbeit.",
        "er/sie/es": "Er ___ die Arbeit.",
        wir: "Wir ___ die Arbeit.",
        ihr: "Ihr ___ die Arbeit.",
        "sie/Sie": "Sie ___ die Arbeit."
    },
    zeigen: {
        ich: "Ich ___ den Plan.",
        du: "Du ___ den Plan.",
        "er/sie/es": "Er ___ den Plan.",
        wir: "Wir ___ den Plan.",
        ihr: "Ihr ___ den Plan.",
        "sie/Sie": "Sie ___ den Plan."
    },
    bleiben: {
        ich: "Ich ___ hier.",
        du: "Du ___ hier.",
        "er/sie/es": "Er ___ hier.",
        wir: "Wir ___ hier.",
        ihr: "Ihr ___ hier.",
        "sie/Sie": "Sie ___ hier."
    },
    heißen: {
        ich: "Ich ___ Ahmed.",
        du: "Du ___ Ahmed.",
        "er/sie/es": "Er ___ Ahmed.",
        wir: "Wir ___ Ahmed.",
        ihr: "Ihr ___ Ahmed.",
        "sie/Sie": "Sie ___ Ahmed."
    },
    aufstehen: {
        ich: "Ich ___ um 7 Uhr auf.",
        du: "Du ___ um 7 Uhr auf.",
        "er/sie/es": "Er ___ um 7 Uhr auf.",
        wir: "Wir ___ um 7 Uhr auf.",
        ihr: "Ihr ___ um 7 Uhr auf.",
        "sie/Sie": "Sie ___ um 7 Uhr auf."
    }
};

const GENERIC_FILL_SENTENCES = [
    "___ das Buch.",
    "___ heute.",
    "___ zusammen.",
    "___ hier.",
    "___ die Arbeit."
];

const PRONOUN_SUBJECT_LABEL = {
    ich: "Ich",
    du: "Du",
    "er/sie/es": "Er",
    wir: "Wir",
    ihr: "Ihr",
    "sie/Sie": "Sie"
};

function buildFillSentenceForVerb(verbObj, pronounPick) {
    const key = String(verbObj?.infinitive || "").trim().toLowerCase();
    const examples = VERB_SENTENCE_EXAMPLES[key];
    if (examples && examples[pronounPick]) {
        return examples[pronounPick];
    }
    const subject = PRONOUN_SUBJECT_LABEL[pronounPick] || "Ich";
    const generic = GENERIC_FILL_SENTENCES[Math.floor(Math.random() * GENERIC_FILL_SENTENCES.length)];
    return `${subject} ${generic}`;
}

function playQuizSound(isCorrect) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        if (isCorrect) {
            osc.type = "sine";
            osc.frequency.setValueAtTime(660, ctx.currentTime);
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
            osc.start();
            osc.stop(ctx.currentTime + 0.22);
        } else {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(220, ctx.currentTime);
            osc.frequency.setValueAtTime(160, ctx.currentTime + 0.12);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
            osc.start();
            osc.stop(ctx.currentTime + 0.25);
        }
    } catch (_) { }
}

function getTodayDateKey() {
    return new Date().toISOString().split("T")[0];
}

function ensureDailySessionReset() {
    ensureVerbQuizState();
    const today = getTodayDateKey();
    const last = state.verbQuizProgress.lastSessionDate || "";
    if (last !== today) {
        state.verbQuizProgress.lastSessionDate = today;
        state.verbQuizProgress.streak = 0;
        saveState();
    }
}

function getVerbKey(verbObj) {
    return String(verbObj?.infinitive || "").trim().toLowerCase();
}

function getVerbStars(verbKey) {
    const stats = state.verbQuizProgress?.stats?.[verbKey] || {};
    return Number(stats.stars || 0);
}

function pickNextVerbForSession(usedKeys) {
    ensureVerbQuizState();
    const vqp = state.verbQuizProgress;
    const allVerbs = state.verbs || [];
    const candidates = allVerbs.filter((v) => !v.frozen && !usedKeys.has(getVerbKey(v)));
    if (!candidates.length) return null;

    const weak = candidates.filter((v) => Boolean(vqp.needsPractice?.[getVerbKey(v)]));
    if (weak.length) {
        return weak[Math.floor(Math.random() * weak.length)];
    }

    const unseen = candidates.filter((v) => !vqp.mastered?.[getVerbKey(v)] && !vqp.stats?.[getVerbKey(v)]);
    if (unseen.length) {
        return unseen[Math.floor(Math.random() * unseen.length)];
    }

    const notMastered = candidates.filter((v) => !vqp.mastered?.[getVerbKey(v)]);
    if (notMastered.length) {
        return notMastered[Math.floor(Math.random() * notMastered.length)];
    }

    return candidates[Math.floor(Math.random() * candidates.length)];
}

function pickQuestionTypeForVerb(verbObj, level) {
    const key = getVerbKey(verbObj);
    const stars = getVerbStars(key);
    const opts = [];
    if (level === 1 || stars < 1) opts.push("meaning");
    if (stars >= 1 || level >= 2) opts.push("conjugation");
    if (stars >= 2 || level >= 3) opts.push("imperative");
    if (!opts.length) opts.push("meaning");
    return opts[Math.floor(Math.random() * opts.length)];
}

function buildVerbQuestion(verbObj, qType) {
    const key = getVerbKey(verbObj);
    if (qType === "meaning") {
        const correct = verbObj.meaning || "معنى غير محدد";
        const others = (state.verbs || [])
            .filter((v) => getVerbKey(v) !== key && v.meaning && v.meaning !== correct)
            .map((v) => v.meaning);
        const uniqOthers = Array.from(new Set(others)).slice(0, 3);
        const fallback = ["يأتي / من", "يكون", "يملك / لديه", "يفعل / يصنع"];
        fallback.forEach((f) => {
            if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
        });
        const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
        return {
            verbKey: key,
            verbObj,
            kind: "meaning",
            promptHtml: `ما معنى الفعل <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong>؟`,
            correctAnswer: correct,
            options,
            voiceText: verbObj.infinitive
        };
    }

    if (qType === "conjugation") {
        const variantPick = Math.random();
        const forms = verbObj.forms || {};

        if (variantPick < 0.3) {
            const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
            const correct = String(forms[pronounPick] || "").trim();
            if (!correct) return buildVerbQuestion(verbObj, "meaning");
            const others = PRONOUNS.map((pr) => String(forms[pr] || "").trim()).filter(
                (f) => f && f !== correct
            );
            const uniqOthers = Array.from(new Set(others));
            const fallbackForms = ["komme", "kommst", "kommt", "kommen"];
            fallbackForms.forEach((f) => {
                if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
            });
            const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
            return {
                verbKey: key,
                verbObj,
                kind: "conjugation",
                pronoun: pronounPick,
                promptHtml: `ما تصريف الفعل <strong dir="ltr" style="color:#fbbf24;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong> مع الضمير <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(pronounPick)}</strong>؟`,
                correctAnswer: correct,
                options,
                voiceText: `${pronounPick} ${correct}`
            };
        }

        if (variantPick < 0.6) {
            const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
            const correct = String(forms[pronounPick] || "").trim();
            if (!correct) return buildVerbQuestion(verbObj, "meaning");
            const others = PRONOUNS.map((pr) => String(forms[pr] || "").trim()).filter(
                (f) => f && f !== correct
            );
            const uniqOthers = Array.from(new Set(others));
            const fallbackForms = ["komme", "kommst", "kommt", "kommen"];
            fallbackForms.forEach((f) => {
                if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
            });
            const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
            const sentence = buildFillSentenceForVerb(verbObj, pronounPick);
            const hasExample = Boolean(VERB_SENTENCE_EXAMPLES[key]);
            return {
                verbKey: key,
                verbObj,
                kind: "conjugation-fill",
                pronoun: pronounPick,
                promptHtml: `أكمل الجملة الصحيحة: <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(sentence)}</strong><br/><span style="font-size:13px;color:#94a3b8;">(الفعل: ${escapeHtml(verbObj.infinitive)}${hasExample ? "" : " — جملة عامة"})</span>`,
                correctAnswer: correct,
                options,
                voiceText: sentence.replace("___", correct)
            };
        }

        if (variantPick < 0.8) {
            const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
            const correctForm = String(forms[pronounPick] || "").trim();
            if (!correctForm) return buildVerbQuestion(verbObj, "meaning");
            const uniqueFormsToPronoun = {};
            PRONOUNS.forEach((pr) => {
                const f = String(forms[pr] || "").trim();
                if (f && !uniqueFormsToPronoun[f]) uniqueFormsToPronoun[f] = pr;
            });
            const matchedPronoun = uniqueFormsToPronoun[correctForm] || pronounPick;
            const others = Object.values(uniqueFormsToPronoun).filter((pr) => pr !== matchedPronoun);
            const uniqOthers = Array.from(new Set(others));
            const fallbackPronouns = ["ich", "du", "er/sie/es", "wir"];
            fallbackPronouns.forEach((p) => {
                if (uniqOthers.length < 3 && p !== matchedPronoun && !uniqOthers.includes(p)) uniqOthers.push(p);
            });
            const options = [matchedPronoun, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
            return {
                verbKey: key,
                verbObj,
                kind: "pronoun-match",
                promptHtml: `أي ضمير يناسب التصريف <strong dir="ltr" style="color:#fbbf24;margin:0 4px;">${escapeHtml(correctForm)}</strong> للفعل <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong>؟`,
                correctAnswer: matchedPronoun,
                options,
                voiceText: `${matchedPronoun} ${correctForm}`
            };
        }

        const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
        const correctForm = String(forms[pronounPick] || "").trim();
        if (!correctForm) return buildVerbQuestion(verbObj, "meaning");
        const isCorrectFlag = Math.random() < 0.5;
        let displayedForm = correctForm;
        if (!isCorrectFlag) {
            const wrongCandidates = PRONOUNS.map((pr) => String(forms[pr] || "").trim()).filter(
                (f) => f && f !== correctForm
            );
            if (wrongCandidates.length) {
                displayedForm = wrongCandidates[Math.floor(Math.random() * wrongCandidates.length)];
            }
        }
        const correctAnswer = isCorrectFlag ? "✓ صحيح" : "✗ خطأ";
        return {
            verbKey: key,
            verbObj,
            kind: "true-false",
            pronoun: pronounPick,
            promptHtml: `هل التصريف <strong dir="ltr" style="color:#fbbf24;margin:0 4px;">${escapeHtml(displayedForm)}</strong> صحيح للفعل <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong> مع الضمير <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(pronounPick)}</strong>؟`,
            correctAnswer,
            options: ["✓ صحيح", "✗ خطأ"],
            voiceText: `${pronounPick} ${displayedForm}`
        };
    }

    const correctImp = buildImperativeForm(verbObj);
    const otherVerbs = (state.verbs || []).filter((v) => getVerbKey(v) !== key);
    const others = otherVerbs.slice(0, 3).map((v) => buildImperativeForm(v));
    const fallbackImp = ["Komm!", "Zeig!", "Schreib!"];
    fallbackImp.forEach((f) => {
        if (others.length < 3 && f !== correctImp && !others.includes(f)) others.push(f);
    });
    const options = [correctImp, ...others.slice(0, 3)].sort(() => Math.random() - 0.5);
    return {
        verbKey: key,
        verbObj,
        kind: "imperative",
        promptHtml: `ما صيغة الأمر (Imperativ) للفعل <strong dir="ltr" style="color:#a78bfa;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong>؟`,
        correctAnswer: correctImp,
        options,
        voiceText: correctImp
    };
}

function buildVerbQuizQueue() {
    ensureVerbQuizState();
    const vqp = state.verbQuizProgress;
    const allVerbs = state.verbs || [];
    const masteredCount = allVerbs.filter((v) => vqp.mastered?.[getVerbKey(v)]).length;

    const currentLevel = vqp.currentLevel || 1;
    const usedKeys = new Set();
    const queue = [];

    const unmasteredCount = allVerbs.length - masteredCount;
    const targetCount = unmasteredCount > 0 ? unmasteredCount : allVerbs.length;

    while (queue.length < targetCount) {
        const picked = pickNextVerbForSession(usedKeys);
        if (!picked) break;
        const pickedKey = getVerbKey(picked);
        usedKeys.add(pickedKey);
        const qType = pickQuestionTypeForVerb(picked, currentLevel);
        const question = buildVerbQuestion(picked, qType);
        queue.push(question);
    }

    const shuffled = queue.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 10);
}

function buildConjugationPhaseQueue(verbKeysFromPhase1) {
    ensureVerbQuizState();
    const allVerbs = state.verbs || [];
    const uniqueKeys = Array.from(new Set(verbKeysFromPhase1)).filter(Boolean);
    const queue = [];
    uniqueKeys.forEach((key) => {
        const verbObj = allVerbs.find((v) => getVerbKey(v) === key);
        if (!verbObj) return;
        const forms = verbObj.forms || {};
        const pronounPick = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
        const correct = String(forms[pronounPick] || "").trim();
        if (!correct) return;
        const others = PRONOUNS.map((pr) => String(forms[pr] || "").trim()).filter(
            (f) => f && f !== correct
        );
        const uniqOthers = Array.from(new Set(others));
        const fallbackForms = ["komme", "kommst", "kommt", "kommen"];
        fallbackForms.forEach((f) => {
            if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
        });
        const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
        queue.push({
            verbKey: key,
            verbObj,
            kind: "conjugation-phase2",
            pronoun: pronounPick,
            promptHtml: `ما تصريف الفعل <strong dir="ltr" style="color:#fbbf24;margin:0 4px;">${escapeHtml(verbObj.infinitive)}</strong> مع الضمير <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(pronounPick)}</strong>؟`,
            correctAnswer: correct,
            options,
            voiceText: `${pronounPick} ${correct}`
        });
    });
    return queue;
}

function renderSmartVerbQuestion() {
    const lab = $("verb-quiz-lab");
    if (!lab || !activeVerbQuizSession) return;

    const session = activeVerbQuizSession;
    const q = session.queue[session.idx];
    if (!q) {
        if (session.phase === 1) {
            const phase1Keys = session.phase1VerbKeys || [];
            if (phase1Keys.length) {
                const phase2Queue = buildConjugationPhaseQueue(phase1Keys);
                if (phase2Queue.length) {
                    activeVerbQuizSession = {
                        queue: phase2Queue,
                        idx: 0,
                        startedAt: session.startedAt,
                        phase: 2,
                        phase1VerbKeys: phase1Keys
                    };
                    renderSmartVerbQuestion();
                    return;
                }
            }
        }
        finishSmartVerbSession();
        return;
    }

    const total = session.queue.length;
    const vqp = state.verbQuizProgress;
    const allVerbs = state.verbs || [];
    const masteredCount = allVerbs.filter((v) => vqp.mastered?.[getVerbKey(v)]).length;
    const percent = Math.round(((session.idx) / total) * 100);

    const levelNames = { 1: "المستوى 1 — تعرّف", 2: "المستوى 2 — تصريف", 3: "المستوى 3 — أمر" };
    const levelColors = { 1: "#38bdf8", 2: "#f59e0b", 3: "#a78bfa" };
    const levelColor = levelColors[vqp.currentLevel] || "#38bdf8";
    const phaseLabel = session.phase === 2
        ? `<span style="padding:3px 10px;border-radius:8px;background:rgba(245,158,11,0.25);color:#fbbf24;font-weight:800;font-size:12px;">مرحلة 2 — تثبيت التصريفات</span>`
        : `<span style="padding:3px 10px;border-radius:8px;background:rgba(56,189,248,0.2);color:#7dd3fc;font-weight:800;font-size:12px;">مرحلة 1 — الأسئلة المتنوعة</span>`;

    lab.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:2px solid ${levelColor};box-shadow:0 8px 26px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:${levelColor};font-size:15px;">🧠 ${escapeHtml(levelNames[vqp.currentLevel] || "اختبار الأفعال")}</strong>
        ${phaseLabel}
        <span style="font-size:12px;color:#cbd5e1;">سؤال ${session.idx + 1} من ${total} • أتقنت ${masteredCount} / ${allVerbs.length}</span>
      </div>

      <div style="height:8px;border-radius:999px;background:rgba(30,41,59,0.9);overflow:hidden;">
        <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,${levelColor},#34d399);transition:width 0.35s;"></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-size:12px;color:#94a3b8;">🔥 Combo: ${vqp.streak} | أفضل: ${vqp.bestStreak}</span>
        <button type="button" id="vq-speak-btn" style="padding:6px 12px;border-radius:9px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">🔊 اسمع</button>
      </div>

      <div dir="ltr" style="font-size:20px;font-weight:700;color:#f8fafc;padding:12px;border-radius:10px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.18);">
        ${q.promptHtml}
      </div>

      <div id="vq-options-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">
        ${q.options.map(
        (opt) => `<button type="button" class="vq-opt-btn" data-val="${escapeHtml(opt)}" style="padding:11px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.8);color:#f8fafc;font-weight:700;cursor:pointer;font-size:14px;">${escapeHtml(opt)}</button>`
    ).join("")}
      </div>

      <div id="vq-feedback" style="min-height:22px;font-size:13px;font-weight:700;"></div>

      <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
        <button type="button" id="vq-skip-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">تخطي</button>
        <button type="button" id="vq-exit-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(248,113,113,0.4);background:rgba(127,29,29,0.22);color:#fca5a5;font-weight:700;cursor:pointer;">إنهاء الجلسة</button>
      </div>
    </div>
  `;

    lab.querySelector("#vq-speak-btn")?.addEventListener("click", () => {
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        if (typeof stopAllAudio === "function") stopAllAudio();
        speakGerman(q.voiceText || q.verbObj.infinitive, rate, voiceGender);
    });

    lab.querySelector("#vq-exit-btn")?.addEventListener("click", () => {
        activeVerbQuizSession = null;
        renderVerbs();
    });

    lab.querySelector("#vq-skip-btn")?.addEventListener("click", () => {
        const fb = lab.querySelector("#vq-feedback");
        if (fb) {
            fb.style.color = "#fbbf24";
            fb.textContent = `⏭️ تم تخطي السؤال — الإجابة الصحيحة: ${q.correctAnswer}`;
        }
        const key = q.verbKey;
        const vqp = state.verbQuizProgress;
        vqp.needsPractice[key] = true;
        saveState();
        setTimeout(() => {
            session.idx += 1;
            renderSmartVerbQuestion();
        }, 900);
    });

    lab.querySelectorAll(".vq-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const chosen = btn.getAttribute("data-val") || "";
            const isCorrect = chosen === q.correctAnswer;
            const fb = lab.querySelector("#vq-feedback");
            const vqp = state.verbQuizProgress;
            const key = q.verbKey;

            if (isCorrect) {
                playQuizSound(true);
                vqp.totalCorrect += 1;
                vqp.streak += 1;
                if (vqp.streak > vqp.bestStreak) vqp.bestStreak = vqp.streak;
                const stats = vqp.stats[key] || { stars: 0, correct: 0, wrong: 0 };
                stats.correct += 1;
                stats.stars = Math.min(3, (stats.stars || 0) + 1);
                vqp.stats[key] = stats;
                delete vqp.needsPractice[key];

                if (q.kind === "meaning" && stats.correct >= 1) {
                    vqp.mastered[key] = true;
                } else if (stats.stars >= 2) {
                    vqp.mastered[key] = true;
                }

                if (fb) {
                    fb.style.color = "#34d399";
                    fb.textContent = `✓ إجابة صحيحة! (${vqp.streak > 1 ? `🔥 Combo × ${vqp.streak}` : ""})`;
                }
                btn.style.background = "rgba(16,185,129,0.3)";
                btn.style.borderColor = "#34d399";

                saveState();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVerbQuestion();
                }, 700);
            } else {
                playQuizSound(false);
                vqp.totalWrong += 1;
                vqp.streak = 0;
                vqp.needsPractice[key] = true;
                const stats = vqp.stats[key] || { stars: 0, correct: 0, wrong: 0 };
                stats.wrong += 1;
                vqp.stats[key] = stats;

                if (fb) {
                    fb.style.color = "#fca5a5";
                    fb.textContent = `✗ خطأ — الصح: ${q.correctAnswer} — هيرجع تاني قريب.`;
                }
                btn.style.background = "rgba(127,29,29,0.35)";
                btn.style.borderColor = "#f87171";

                session.queue.push({
                    ...q,
                    _isRetry: true
                });
                saveState();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVerbQuestion();
                }, 1200);
            }
        });
    });
}

function finishSmartVerbSession() {
    const lab = $("verb-quiz-lab");
    if (!lab) return;
    const vqp = state.verbQuizProgress;
    const allVerbs = state.verbs || [];
    const masteredCount = allVerbs.filter((v) => vqp.mastered?.[getVerbKey(v)]).length;

    let levelMsg = "";
    if (masteredCount >= allVerbs.length && allVerbs.length > 0) {
        if (vqp.currentLevel < 3) {
            vqp.currentLevel += 1;
            levelMsg = `🎉 مبروك! اتقنت كل أفعال المستوى الحالي، تم ترقيتك للمستوى ${vqp.currentLevel}!`;
        } else {
            levelMsg = "👑 أسطورة! خلصت كل المستويات واتقنت كل الأفعال!";
        }
    }

    saveState();

    lab.innerHTML = `
    <div style="padding:18px;border-radius:16px;background:linear-gradient(135deg,rgba(15,23,42,0.98),rgba(2,6,23,0.98));border:2px solid #34d399;box-shadow:0 12px 34px rgba(0,0,0,0.5);color:#f8fafc;display:flex;flex-direction:column;gap:12px;">
      <strong style="font-size:17px;color:#34d399;">📊 ملخص جلسة الاختبار</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">صح</div>
          <div style="font-size:20px;font-weight:800;color:#34d399;">${vqp.totalCorrect}</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">غلط</div>
          <div style="font-size:20px;font-weight:800;color:#f87171;">${vqp.totalWrong}</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">أفضل Combo</div>
          <div style="font-size:20px;font-weight:800;color:#fbbf24;">${vqp.bestStreak}🔥</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">أتقنت</div>
          <div style="font-size:20px;font-weight:800;color:#38bdf8;">${masteredCount} / ${allVerbs.length}</div>
        </div>
      </div>
      ${levelMsg ? `<div style="padding:10px;border-radius:10px;background:rgba(251,191,36,0.15);border:1px solid #fbbf24;color:#fde68a;font-weight:700;text-align:center;">${escapeHtml(levelMsg)}</div>` : ""}
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button type="button" id="vq-restart-btn" style="padding:9px 16px;border-radius:10px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.25);color:#a7f3d0;font-weight:800;cursor:pointer;">🔁 ابدأ جلسة جديدة</button>
        <button type="button" id="vq-back-btn" style="padding:9px 16px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">↩️ رجوع للتبويب</button>
      </div>
    </div>
  `;

    lab.querySelector("#vq-back-btn")?.addEventListener("click", () => {
        activeVerbQuizSession = null;
        renderVerbs();
    });

    lab.querySelector("#vq-restart-btn")?.addEventListener("click", () => {
        startSmartVerbSession();
    });
}

function startSmartVerbSession() {
    ensureVerbQuizState();
    ensureDailySessionReset();
    const queue = buildVerbQuizQueue();
    if (!queue.length) {
        const lab = $("verb-quiz-lab");
        if (lab) {
            lab.innerHTML = `<div style="padding:16px;border-radius:14px;background:rgba(15,23,42,0.9);border:1px solid rgba(52,211,153,0.4);color:#a7f3d0;font-weight:700;text-align:center;">✅ لا توجد أفعال متبقية للاختبار. كل الأفعال متقنة!</div>`;
        }
        return;
    }
    const phase1VerbKeys = queue.map((q) => q.verbKey);
    activeVerbQuizSession = {
        queue,
        idx: 0,
        startedAt: Date.now(),
        phase: 1,
        phase1VerbKeys
    };
    renderSmartVerbQuestion();
}

function renderVerbQuizDashboard() {
    const lab = $("verb-quiz-lab");
    if (!lab) return;
    ensureVerbQuizState();
    const vqp = state.verbQuizProgress;
    const allVerbs = state.verbs || [];
    const total = allVerbs.length;
    const masteredCount = allVerbs.filter((v) => vqp.mastered?.[getVerbKey(v)]).length;
    const weakCount = allVerbs.filter((v) => vqp.needsPractice?.[getVerbKey(v)]).length;
    const unseenCount = total - masteredCount;
    const percent = total ? Math.round((masteredCount / total) * 100) : 0;
    const levelNames = { 1: "المستوى 1 — تعرّف (معاني)", 2: "المستوى 2 — تصريف", 3: "المستوى 3 — أمر (Imperativ)" };

    lab.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:15px;color:#38bdf8;">🧠 مختبر الاختبار الذكي التتابعي (Smart Verb Lab)</strong>
        <span style="font-size:12px;color:#94a3b8;">${escapeHtml(levelNames[vqp.currentLevel] || "")}</span>
      </div>

      <div style="height:8px;border-radius:999px;background:rgba(30,41,59,0.9);overflow:hidden;">
        <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,#38bdf8,#34d399);"></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">متقن</div>
          <div style="font-size:17px;font-weight:800;color:#34d399;">${masteredCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">جديد</div>
          <div style="font-size:17px;font-weight:800;color:#38bdf8;">${unseenCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">محتاج تقوية</div>
          <div style="font-size:17px;font-weight:800;color:#fbbf24;">${weakCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">أفضل Combo</div>
          <div style="font-size:17px;font-weight:800;color:#f87171;">${vqp.bestStreak}🔥</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" id="vq-start-btn" style="padding:9px 18px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;font-size:14px;">▶️ ابدأ الجلسة الذكية</button>
        <button type="button" id="vq-reset-progress-btn" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(248,113,113,0.45);background:rgba(127,29,29,0.22);color:#fca5a5;font-weight:700;cursor:pointer;font-size:12px;">🔄 إعادة تعيين التقدم</button>
      </div>

      <div id="vq-dashboard-hint" style="font-size:12px;color:#94a3b8;line-height:1.7;">
        الجلسة الذكية = <strong>مرحلة 1</strong> (10 أسئلة متنوعة: معاني / تصريفات / أمر / صح-خطأ) + <strong>مرحلة 2</strong> (تثبيت التصريفات — سؤال تصريف لكل فعل من الـ 10). الأفعال اللي بتتقنها بتحوّل لـ «متقن» ومش تظهر تاني إلا في اختبار نهائي. اللي بتغلط فيها بترجع تاني لحد ما تتقنها.
      </div>
    </div>
  `;

    lab.querySelector("#vq-start-btn")?.addEventListener("click", () => startSmartVerbSession());
    lab.querySelector("#vq-reset-progress-btn")?.addEventListener("click", () => {
        if (!confirm("هل أنت متأكد من إعادة تعيين تقدم اختبار الأفعال؟")) return;
        state.verbQuizProgress = {
            mastered: {},
            needsPractice: {},
            stats: {},
            lastSessionDate: getTodayDateKey(),
            currentLevel: 1,
            totalCorrect: 0,
            totalWrong: 0,
            streak: 0,
            bestStreak: 0
        };
        saveState();
        renderVerbQuizDashboard();
    });
}

function ensureVerbQuizBox() {
    const verbsView = $("view-verbs");
    if (!verbsView || $("verb-quiz-lab")) return;

    const lab = document.createElement("div");
    lab.id = "verb-quiz-lab";
    lab.style.cssText = "margin:14px 0 18px;";

    const quizHeading = document.createElement("div");
    quizHeading.id = "verb-quiz-heading";
    quizHeading.style.cssText =
        "margin:0 0 10px;font-size:15px;font-weight:800;color:#a78bfa;";
    quizHeading.textContent = "🧠 اختبار الأفعال الذكي";

    const firstChild = verbsView.firstElementChild;
    if (firstChild) {
        verbsView.insertBefore(quizHeading, firstChild);
        verbsView.insertBefore(lab, firstChild);
    } else {
        verbsView.appendChild(quizHeading);
        verbsView.appendChild(lab);
    }
}

function renderVerbs() {
    ensureVerbQuizBox();
    const quizHeadingEl = $("verb-quiz-heading");
    if (quizHeadingEl) quizHeadingEl.style.display = activeVerbQuizSession ? "none" : "block";

    if (activeVerbQuizSession) {
        renderSmartVerbQuestion();
    } else {
        renderVerbQuizDashboard();
    }

    const v = state.verbs.find((item) => item.infinitive === state.selectedVerbInfinitive) || state.verbs[0];
    if (!v) return;
    if ($("verb-preview-title")) $("verb-preview-title").textContent = `أصل الفعل: ${v.infinitive}`;
    if ($("verb-conjugation-grid")) {
        $("verb-conjugation-grid").innerHTML = PRONOUNS.map((pr) => `
      <div class="custom-box" style="margin:0;">
        <strong dir="ltr">${escapeHtml(pr)}</strong>
        <div dir="ltr" style="margin-top:6px;font-weight:700;">${escapeHtml(v.forms[pr] || "")}</div>
      </div>`
        ).join("");
    }
    ["regular", "irregular", "compound"].forEach((type) => {
        const col = $(`verbs-col-${type}`);
        if (!col) return;
        col.innerHTML = state.verbs
            .filter((item) => item.type === type)
            .map((item) => `<div class="custom-box verb-hover-card" style="margin:0;cursor:pointer;${item.frozen ? "opacity:.55;" : ""}" data-verb="${escapeHtml(item.infinitive)}"><strong dir="ltr">${escapeHtml(item.infinitive)}</strong> — ${escapeHtml(item.meaning || "")}${item.frozen ? " ❄️" : ""}<span style="float:left;display:inline-flex;gap:6px;"><button type="button" class="verb-speak-btn" data-verb="${escapeHtml(item.infinitive)}" title="نطق الفعل" style="cursor:pointer;">🔊</button><button type="button" class="verb-freeze-btn" data-verb="${escapeHtml(item.infinitive)}" title="${item.frozen ? "فك التجميد" : "تجميد"}" style="cursor:pointer;">${item.frozen ? "🔥" : "❄️"}</button></span></div>`)
            .join("");
        col.querySelectorAll(".verb-speak-btn").forEach((btn) => {
            btn.addEventListener("click", (ev) => {
                ev.stopPropagation();
                speakGerman(btn.getAttribute("data-verb") || "");
            });
        });
        col.querySelectorAll(".verb-freeze-btn").forEach((btn) => {
            btn.addEventListener("click", (ev) => {
                ev.stopPropagation();
                const target = state.verbs.find((x) => x.infinitive === btn.getAttribute("data-verb"));
                if (!target) return;
                target.frozen = !target.frozen;
                saveState();
                renderVerbs();
            });
        });
        col.querySelectorAll("[data-verb]").forEach((el) => {
            const verbName = el.getAttribute("data-verb") || v.infinitive;
            const targetVerb = state.verbs.find((x) => x.infinitive === verbName) || v;
            el.addEventListener("mouseenter", (ev) => showVerbPopoverForEvent(ev, targetVerb));
            el.addEventListener("mousemove", (ev) => showVerbPopoverForEvent(ev, targetVerb));
            el.addEventListener("mouseleave", hideVerbPopover);
            el.addEventListener("click", () => {
                state.selectedVerbInfinitive = verbName;
                renderVerbs();
            });
        });
    });
    updateBadges();
}
// ============================================================================
// [10] WORD VAULT, BRAIN DIAGRAM & SMART VAULT QUIZ LAB
// ============================================================================
const VAULT_QUIZ_STORAGE_KEY = "deutsch_studio_vault_quiz_v1";

let activeVaultQuizSession = null;
let vaultQuizProgressCache = null;

function addToVault(word, article = "", meaning = "", plural = "") {
    const raw = String(word || "").trim().replace(/[.,!?;:()"'«»„“]/g, "");
    if (!raw) return false;

    const parts = raw.split(/\s+/);
    const hasArticle = ["der", "die", "das"].includes(parts[0].toLowerCase());
    const clean = hasArticle ? parts.slice(1).join(" ") : raw;
    const cleanArticle = hasArticle ? parts[0].toLowerCase() : article;
    if (!clean) return false;

    const existing = state.vault.find((v) => {
        const vw = String(v.word || "").trim().toLowerCase().replace(/^(der|die|das)\s+/, "");
        return vw === clean.toLowerCase();
    });

    if (existing) {
        alert(`⚠️ الكلمة "${clean}" موجودة في الخزان قبل كده، مش هتتضاف تاني.`);
        return false;
    }

    const resolvedArticle = cleanArticle || getArticleGuess(clean) || "der";
    const resolvedMeaning = resolveMeaning(clean, meaning);
    state.vault.push({ word: clean, article: resolvedArticle, meaning: resolvedMeaning, plural: String(plural || "").trim(), mastery: 1 });
    saveState();
    renderVault();
    updateBadges();
    return true;
}
function getVaultTodayDateKey() {
    return new Date().toISOString().split("T")[0];
}

function defaultVaultQuizProgress() {
    return {
        mastered: {},
        needsPractice: {},
        stats: {},
        lastSessionDate: "",
        totalCorrect: 0,
        totalWrong: 0,
        streak: 0,
        bestStreak: 0
    };
}

function loadVaultQuizProgress() {
    if (vaultQuizProgressCache) return vaultQuizProgressCache;
    try {
        const raw = localStorage.getItem(VAULT_QUIZ_STORAGE_KEY);
        if (!raw) {
            vaultQuizProgressCache = defaultVaultQuizProgress();
            return vaultQuizProgressCache;
        }
        const parsed = JSON.parse(raw);
        const merged = {
            ...defaultVaultQuizProgress(),
            ...parsed,
            mastered: parsed?.mastered && typeof parsed.mastered === "object" ? parsed.mastered : {},
            needsPractice: parsed?.needsPractice && typeof parsed.needsPractice === "object" ? parsed.needsPractice : {},
            stats: parsed?.stats && typeof parsed.stats === "object" ? parsed.stats : {}
        };
        vaultQuizProgressCache = merged;
        return merged;
    } catch (_) {
        vaultQuizProgressCache = defaultVaultQuizProgress();
        return vaultQuizProgressCache;
    }
}

function saveVaultQuizProgress() {
    try {
        localStorage.setItem(VAULT_QUIZ_STORAGE_KEY, JSON.stringify(vaultQuizProgressCache || defaultVaultQuizProgress()));
    } catch (_) { }
}

function ensureDailyVaultSessionReset() {
    const vqp = loadVaultQuizProgress();
    const today = getVaultTodayDateKey();
    if ((vqp.lastSessionDate || "") !== today) {
        vqp.lastSessionDate = today;
        vqp.streak = 0;
        saveVaultQuizProgress();
    }
}

function getVaultItemKey(item) {
    return String(item?.word || "").trim().toLowerCase();
}

function getVaultStars(key) {
    const vqp = loadVaultQuizProgress();
    const stats = vqp?.stats?.[key] || {};
    return Number(stats.stars || 0);
}

function getVaultQuizPool() {
    if (state.vault.length) {
        return state.vault.filter((item) => !item.frozen).map((item) => ({
            ...item,
            spokenWord: formatWordWithArticle(item),
            meaning: resolveMeaning(item.word, item.meaning),
            key: getVaultItemKey(item)
        }));
    }
    return [
        { word: "der Ausgang", spokenWord: "der Ausgang", article: "der", meaning: "المخرج", key: "der ausgang" },
        { word: "der Koffer", spokenWord: "der Koffer", article: "der", meaning: "حقيبة سفر", key: "der koffer" },
        { word: "das Wasser", spokenWord: "das Wasser", article: "das", meaning: "الماء", key: "das wasser" },
        { word: "die Lösung", spokenWord: "die Lösung", article: "die", meaning: "الحل", key: "die lösung" }
    ];
}

function pickNextVaultItemForSession(usedKeys, pool) {
    const vqp = loadVaultQuizProgress();
    const candidates = pool.filter((it) => !usedKeys.has(it.key));
    if (!candidates.length) return null;

    const weak = candidates.filter((it) => Boolean(vqp.needsPractice?.[it.key]));
    if (weak.length) return weak[Math.floor(Math.random() * weak.length)];

    const unseen = candidates.filter((it) => !vqp.mastered?.[it.key] && !vqp.stats?.[it.key]);
    if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];

    const notMastered = candidates.filter((it) => !vqp.mastered?.[it.key]);
    if (notMastered.length) return notMastered[Math.floor(Math.random() * notMastered.length)];

    return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildVaultMeaningQuestion(item, pool) {
    const correct = item.meaning || "معنى غير محدد";
    const others = pool
        .filter((p) => p.key !== item.key && p.meaning && p.meaning !== correct)
        .map((p) => p.meaning);
    const uniqOthers = Array.from(new Set(others)).slice(0, 3);
    const fallbacks = ["جواز السفر", "مخرج", "طاولة", "قهوة", "خطة", "حل"];
    fallbacks.forEach((f) => {
        if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
    });
    const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
    const displayWord = item.spokenWord || formatWordWithArticle(item) || item.word;
    return {
        itemKey: item.key,
        item,
        kind: "vault-meaning",
        promptHtml: `ما معنى الكلمة <strong dir="ltr" style="color:#38bdf8;margin:0 4px;">${escapeHtml(displayWord)}</strong>؟`,
        correctAnswer: correct,
        options,
        voiceText: displayWord
    };
}

function buildVaultArticleQuestion(item) {
    const correctArticle = String(item.article || getArticleGuess(item.word) || "der").toLowerCase();
    const options = ["der", "die", "das"].map((a) => `${a} (${a === "der" ? "مذكر" : a === "die" ? "مؤنث" : "محايد"})`);
    const correctLabel = `${correctArticle} (${correctArticle === "der" ? "مذكر" : correctArticle === "die" ? "مؤنث" : "محايد"})`;
    const displayWord = String(item.word || "").replace(/^(der|die|das)\s+/i, "");
    return {
        itemKey: item.key,
        item,
        kind: "vault-article",
        promptHtml: `ما أداة التعريف الصحيحة للكلمة <strong dir="ltr" style="color:#fbbf24;margin:0 4px;">${escapeHtml(displayWord)}</strong>؟`,
        correctAnswer: correctLabel,
        options: options.sort(() => Math.random() - 0.5),
        voiceText: `${correctArticle} ${displayWord}`
    };
}

function buildVaultReverseQuestion(item, pool) {
    const correct = item.spokenWord || formatWordWithArticle(item) || item.word;
    const others = pool
        .filter((p) => p.key !== item.key)
        .map((p) => p.spokenWord || formatWordWithArticle(p) || p.word);
    const uniqOthers = Array.from(new Set(others)).slice(0, 3);
    const fallbacks = ["der Ausgang", "der Koffer", "das Wasser", "die Lösung"];
    fallbacks.forEach((f) => {
        if (uniqOthers.length < 3 && f !== correct && !uniqOthers.includes(f)) uniqOthers.push(f);
    });
    const options = [correct, ...uniqOthers.slice(0, 3)].sort(() => Math.random() - 0.5);
    return {
        itemKey: item.key,
        item,
        kind: "vault-reverse",
        promptHtml: `أي كلمة ألمانية تعني: <strong style="color:#34d399;margin:0 4px;">${escapeHtml(item.meaning)}</strong>؟`,
        correctAnswer: correct,
        options,
        voiceText: correct
    };
}

function normalizeVaultWritingAnswer(value) {
    return String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[.,;:!?]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function buildVaultWritingQuestion(item) {
    const isGeneral = String(item.article || "").toLowerCase() === "adj";
    const singular = String(item.word || "").replace(/^(der|die|das)\s+/i, "").trim();
    const article = String(item.article || "").toLowerCase();
    const plural = String(item.plural || "").replace(/^(der|die|das)\s+/i, "").trim();

    let correctAnswer = singular;
    let instruction = "اكتب الكلمة الألمانية من غير اختيارات:";

    if (!isGeneral && plural) {
        correctAnswer = `${article} ${singular}, die ${plural}`;
        instruction = "اكتب: الأداة + المفرد + الجمع، : ";
    } else if (!isGeneral) {
        correctAnswer = `${article} ${singular}`;
        instruction = "الجمع مش محفوظ للكلمة دي، اكتب الأداة + المفرد بس:";
    }

    return {
        itemKey: item.key,
        item,
        kind: "vault-writing",
        inputMode: "writing",
        promptHtml: `${instruction}<br><strong style="color:#34d399;font-size:24px;">${escapeHtml(item.meaning)}</strong>`,
        correctAnswer,
        options: [],
        voiceText: correctAnswer
    };
}

function buildVaultQuestion(item, pool) {
    const isGeneral = String(item.article || "").toLowerCase() === "adj";
    if (isGeneral) return buildVaultWritingQuestion(item);
    return Math.random() < 0.8
        ? buildVaultWritingQuestion(item)
        : buildVaultArticleQuestion(item);
}

function buildVaultQuizQueue() {
    const pool = getVaultQuizPool();
    const vqp = loadVaultQuizProgress();
    const masteredCount = pool.filter((it) => vqp.mastered?.[it.key]).length;
    const unmasteredCount = pool.length - masteredCount;
    const targetCount = unmasteredCount > 0 ? unmasteredCount : pool.length;

    const usedKeys = new Set();
    const queue = [];
    while (queue.length < targetCount) {
        const picked = pickNextVaultItemForSession(usedKeys, pool);
        if (!picked) break;
        usedKeys.add(picked.key);
        queue.push(buildVaultQuestion(picked, pool));
    }
    const shuffled = queue.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 10);
}

function buildVaultPhase2Queue(itemKeys) {
    const pool = getVaultQuizPool();
    const queue = [];
    const uniqueKeys = Array.from(new Set(itemKeys)).filter(Boolean);
    uniqueKeys.forEach((key) => {
        const item = pool.find((p) => p.key === key);
        if (!item) return;
        queue.push(buildVaultWritingQuestion(item));
    });
    return queue;
}

function renderSmartVaultQuestion() {
    const box = $("vault-quiz-box");
    if (!box || !activeVaultQuizSession) return;

    const session = activeVaultQuizSession;
    const q = session.queue[session.idx];
    if (!q) {
        if (session.phase === 1) {
            const phase1Keys = session.phase1ItemKeys || [];
            if (phase1Keys.length) {
                const phase2Queue = buildVaultPhase2Queue(phase1Keys);
                if (phase2Queue.length) {
                    activeVaultQuizSession = {
                        queue: phase2Queue,
                        idx: 0,
                        startedAt: session.startedAt,
                        phase: 2,
                        phase1ItemKeys: phase1Keys
                    };
                    renderSmartVaultQuestion();
                    return;
                }
            }
        }
        finishSmartVaultSession();
        return;
    }

    const total = session.queue.length;
    const vqp = loadVaultQuizProgress();
    const pool = getVaultQuizPool();
    const masteredCount = pool.filter((it) => vqp.mastered?.[it.key]).length;
    const percent = Math.round((session.idx / total) * 100);
    const phaseLabel = session.phase === 2
        ? `<span style="padding:3px 10px;border-radius:8px;background:rgba(245,158,11,0.25);color:#fbbf24;font-weight:800;font-size:12px;">مرحلة 2 — تثبيت المعاني</span>`
        : `<span style="padding:3px 10px;border-radius:8px;background:rgba(56,189,248,0.2);color:#7dd3fc;font-weight:800;font-size:12px;">مرحلة 1 — الأسئلة المتنوعة</span>`;

    box.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:2px solid #38bdf8;box-shadow:0 8px 26px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:#38bdf8;font-size:15px;">🧠 مختبر اختبار الكلمات الذكي</strong>
        ${phaseLabel}
        <span style="font-size:12px;color:#cbd5e1;">سؤال ${session.idx + 1} من ${total} • أتقنت ${masteredCount} / ${pool.length}</span>
      </div>

      <div style="height:8px;border-radius:999px;background:rgba(30,41,59,0.9);overflow:hidden;">
        <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,#38bdf8,#34d399);transition:width 0.35s;"></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-size:12px;color:#94a3b8;">🔥 Combo: ${vqp.streak} | أفضل: ${vqp.bestStreak}</span>
        <button type="button" id="vq2-speak-btn" style="padding:6px 12px;border-radius:9px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">🔊 اسمع</button>
      </div>

      <div dir="ltr" style="font-size:20px;font-weight:700;color:#f8fafc;padding:12px;border-radius:10px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.18);">
        ${q.promptHtml}
      </div>

      ${q.inputMode === "writing"
            ? '<div style="display:flex;flex-direction:column;gap:10px;">'
            + '<input id="vq2-writing-input" type="text" dir="ltr" autocomplete="off" placeholder="der Tisch, die Tische" style="padding:13px 14px;border-radius:10px;border:1px solid rgba(56,189,248,0.55);background:#020617;color:#f8fafc;font-size:18px;font-weight:700;" />'
            + '<div style="display:flex;gap:6px;flex-wrap:wrap;">'
            + ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((ch) => '<button type="button" class="vq2-char-btn" data-vq-char="' + ch + '" style="padding:7px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;font-weight:800;cursor:pointer;">' + ch + '</button>').join("")
            + '</div>'
            + '<button type="button" id="vq2-check-writing-btn" style="padding:11px 16px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:900;cursor:pointer;">صحح إجابتي</button>'
            + '</div>'
            : '<div id="vq2-options-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">'
            + q.options.map((opt) => '<button type="button" class="vq2-opt-btn" data-val="' + escapeHtml(opt) + '" style="padding:11px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.8);color:#f8fafc;font-weight:700;cursor:pointer;font-size:14px;">' + escapeHtml(opt) + '</button>').join("")
            + '</div>'}

      <div id="vq2-feedback" style="min-height:22px;font-size:13px;font-weight:700;"></div>

      <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
        <button type="button" id="vq2-skip-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">تخطي</button>
        <button type="button" id="vq2-exit-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(248,113,113,0.4);background:rgba(127,29,29,0.22);color:#fca5a5;font-weight:700;cursor:pointer;">إنهاء الجلسة</button>
      </div>
    </div>
  `;

    box.querySelector("#vq2-speak-btn")?.addEventListener("click", () => {
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        if (typeof stopAllAudio === "function") stopAllAudio();
        speakGerman(q.voiceText || q.correctAnswer, rate, voiceGender);
    });

    box.querySelector("#vq2-exit-btn")?.addEventListener("click", () => {
        activeVaultQuizSession = null;
        renderVault();
    });

    box.querySelector("#vq2-skip-btn")?.addEventListener("click", () => {
        const fb = box.querySelector("#vq2-feedback");
        if (fb) {
            fb.style.color = "#fbbf24";
            fb.textContent = `⏭️ تم تخطي السؤال — الإجابة الصحيحة: ${q.correctAnswer}`;
        }
        const vqp = loadVaultQuizProgress();
        vqp.needsPractice[q.itemKey] = true;
        saveVaultQuizProgress();
        setTimeout(() => {
            session.idx += 1;
            renderSmartVaultQuestion();
        }, 900);
    });
    const writingInput = box.querySelector("#vq2-writing-input");
    if (writingInput) {
        writingInput.focus();
        box.querySelectorAll(".vq2-char-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const ch = btn.getAttribute("data-vq-char") || "";
                const start = writingInput.selectionStart ?? writingInput.value.length;
                const end = writingInput.selectionEnd ?? writingInput.value.length;
                writingInput.value = writingInput.value.slice(0, start) + ch + writingInput.value.slice(end);
                writingInput.focus();
                writingInput.setSelectionRange(start + ch.length, start + ch.length);
            });
        });

        const checkWritingAnswer = () => {
            const fb = box.querySelector("#vq2-feedback");
            const userAnswer = normalizeVaultWritingAnswer(writingInput.value);
            if (!userAnswer) {
                if (fb) {
                    fb.style.color = "#fbbf24";
                    fb.textContent = "اكتب الإجابة الأول يا صاحبي.";
                }
                return;
            }

            const isCorrect = userAnswer === normalizeVaultWritingAnswer(q.correctAnswer);
            const vqp = loadVaultQuizProgress();
            const key = q.itemKey;
            const stats = vqp.stats[key] || { stars: 0, correct: 0, wrong: 0 };

            writingInput.disabled = true;
            const checkBtn = box.querySelector("#vq2-check-writing-btn");
            if (checkBtn) checkBtn.disabled = true;

            if (isCorrect) {
                if (typeof playQuizSound === "function") playQuizSound(true);
                vqp.totalCorrect += 1;
                vqp.streak += 1;
                if (vqp.streak > vqp.bestStreak) vqp.bestStreak = vqp.streak;
                stats.correct += 1;
                stats.stars = Math.min(3, (stats.stars || 0) + 1);
                vqp.stats[key] = stats;
                delete vqp.needsPractice[key];
                if (stats.stars >= 2) vqp.mastered[key] = true;
                if (fb) {
                    fb.style.color = "#34d399";
                    fb.textContent = `✓ صح! ${q.correctAnswer}`;
                }
                saveVaultQuizProgress();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVaultQuestion();
                }, 1000);
            } else {
                if (typeof playQuizSound === "function") playQuizSound(false);
                vqp.totalWrong += 1;
                vqp.streak = 0;
                vqp.needsPractice[key] = true;
                stats.wrong += 1;
                stats.stars = Math.max(0, (stats.stars || 0) - 1);
                vqp.stats[key] = stats;
                delete vqp.mastered[key];
                if (fb) {
                    fb.style.color = "#fca5a5";
                    fb.textContent = `✗ غلط — الصح: ${q.correctAnswer} — هترجع لك تاني في نفس الجلسة.`;
                }
                session.queue.push({ ...q, _isRetry: true });
                saveVaultQuizProgress();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVaultQuestion();
                }, 2200);
            }
        };

        box.querySelector("#vq2-check-writing-btn")?.addEventListener("click", checkWritingAnswer);
        writingInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") checkWritingAnswer();
        });
    }

    box.querySelectorAll(".vq2-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const chosen = btn.getAttribute("data-val") || "";
            const isCorrect = chosen === q.correctAnswer;
            const fb = box.querySelector("#vq2-feedback");
            const vqp = loadVaultQuizProgress();
            const key = q.itemKey;

            if (isCorrect) {
                if (typeof playQuizSound === "function") playQuizSound(true);
                vqp.totalCorrect += 1;
                vqp.streak += 1;
                if (vqp.streak > vqp.bestStreak) vqp.bestStreak = vqp.streak;
                const stats = vqp.stats[key] || { stars: 0, correct: 0, wrong: 0 };
                stats.correct += 1;
                stats.stars = Math.min(3, (stats.stars || 0) + 1);
                vqp.stats[key] = stats;
                delete vqp.needsPractice[key];

                if (q.kind === "vault-meaning" && stats.correct >= 1) {
                    vqp.mastered[key] = true;
                } else if (stats.stars >= 2) {
                    vqp.mastered[key] = true;
                }

                if (fb) {
                    fb.style.color = "#34d399";
                    fb.textContent = `✓ إجابة صحيحة! (${vqp.streak > 1 ? `🔥 Combo × ${vqp.streak}` : ""})`;
                }
                btn.style.background = "rgba(16,185,129,0.3)";
                btn.style.borderColor = "#34d399";

                saveVaultQuizProgress();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVaultQuestion();
                }, 700);
            } else {
                if (typeof playQuizSound === "function") playQuizSound(false);
                vqp.totalWrong += 1;
                vqp.streak = 0;
                vqp.needsPractice[key] = true;
                const stats = vqp.stats[key] || { stars: 0, correct: 0, wrong: 0 };
                stats.wrong += 1;
                vqp.stats[key] = stats;

                if (fb) {
                    fb.style.color = "#fca5a5";
                    fb.textContent = `✗ خطأ — الصح: ${q.correctAnswer} — هيرجع تاني قريب.`;
                }
                btn.style.background = "rgba(127,29,29,0.35)";
                btn.style.borderColor = "#f87171";

                session.queue.push({ ...q, _isRetry: true });
                saveVaultQuizProgress();
                setTimeout(() => {
                    session.idx += 1;
                    renderSmartVaultQuestion();
                }, 1200);
            }
        });
    });
}

function finishSmartVaultSession() {
    const box = $("vault-quiz-box");
    if (!box) return;
    const vqp = loadVaultQuizProgress();
    const pool = getVaultQuizPool();
    const masteredCount = pool.filter((it) => vqp.mastered?.[it.key]).length;
    saveVaultQuizProgress();

    box.innerHTML = `
    <div style="padding:18px;border-radius:16px;background:linear-gradient(135deg,rgba(15,23,42,0.98),rgba(2,6,23,0.98));border:2px solid #34d399;box-shadow:0 12px 34px rgba(0,0,0,0.5);color:#f8fafc;display:flex;flex-direction:column;gap:12px;">
      <strong style="font-size:17px;color:#34d399;">📊 ملخص جلسة اختبار الكلمات</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">صح</div>
          <div style="font-size:20px;font-weight:800;color:#34d399;">${vqp.totalCorrect}</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">غلط</div>
          <div style="font-size:20px;font-weight:800;color:#f87171;">${vqp.totalWrong}</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">أفضل Combo</div>
          <div style="font-size:20px;font-weight:800;color:#fbbf24;">${vqp.bestStreak}🔥</div>
        </div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:12px;color:#94a3b8;">أتقنت</div>
          <div style="font-size:20px;font-weight:800;color:#38bdf8;">${masteredCount} / ${pool.length}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button type="button" id="vq2-restart-btn" style="padding:9px 16px;border-radius:10px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.25);color:#a7f3d0;font-weight:800;cursor:pointer;">🔁 ابدأ جلسة جديدة</button>
        <button type="button" id="vq2-back-btn" style="padding:9px 16px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">↩️ رجوع للخزان</button>
      </div>
    </div>
  `;

    box.querySelector("#vq2-back-btn")?.addEventListener("click", () => {
        activeVaultQuizSession = null;
        renderVault();
    });

    box.querySelector("#vq2-restart-btn")?.addEventListener("click", () => {
        startSmartVaultSession();
    });
}
function startMasteredReviewSession() {
    ensureDailyVaultSessionReset();
    const pool = getVaultQuizPool();
    const vqp = loadVaultQuizProgress();
    const mastered = pool.filter((item) => vqp.mastered?.[item.key]);
    const box = $("vault-quiz-box");
    if (!mastered.length) {
        if (box) {
            box.innerHTML = `<div style="padding:16px;border-radius:14px;background:rgba(15,23,42,0.9);border:1px solid rgba(245,158,11,0.45);color:#fde68a;font-weight:700;text-align:center;">لسه مفيش كلمات متقنة للمراجعة.</div>`;
        }
        return;
    }
    const queue = mastered
        .sort(() => Math.random() - 0.5)
        .map((item) => buildVaultWritingQuestion(item));
    activeVaultQuizSession = {
        queue,
        idx: 0,
        startedAt: Date.now(),
        phase: 2,
        phase1ItemKeys: queue.map((q) => q.itemKey),
        reviewOnly: true
    };
    renderSmartVaultQuestion();
}

function startSmartVaultSession() {
    ensureDailyVaultSessionReset();
    const queue = buildVaultQuizQueue();
    const box = $("vault-quiz-box");
    if (!queue.length) {
        if (box) {
            box.innerHTML = `<div style="padding:16px;border-radius:14px;background:rgba(15,23,42,0.9);border:1px solid rgba(52,211,153,0.4);color:#a7f3d0;font-weight:700;text-align:center;">✅ لا توجد كلمات متبقية للاختبار. كل الكلمات متقنة!</div>`;
        }
        return;
    }
    const phase1ItemKeys = queue.map((q) => q.itemKey);
    activeVaultQuizSession = {
        queue,
        idx: 0,
        startedAt: Date.now(),
        phase: 1,
        phase1ItemKeys
    };
    renderSmartVaultQuestion();
}

function renderVaultQuiz() {
    const box = $("vault-quiz-box");
    if (!box) return;

    if (activeVaultQuizSession) {
        renderSmartVaultQuestion();
        return;
    }

    const vqp = loadVaultQuizProgress();
    const pool = getVaultQuizPool();
    const total = pool.length;
    const masteredCount = pool.filter((it) => vqp.mastered?.[it.key]).length;
    const weakCount = pool.filter((it) => vqp.needsPractice?.[it.key]).length;
    const unseenCount = total - masteredCount;
    const percent = total ? Math.round((masteredCount / total) * 100) : 0;

    box.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:15px;color:#38bdf8;">🧠 مختبر اختبار الكلمات الذكي</strong>
        <span style="font-size:12px;color:#94a3b8;">${masteredCount} / ${total} متقنة</span>
      </div>

      <div style="height:8px;border-radius:999px;background:rgba(30,41,59,0.9);overflow:hidden;">
        <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,#38bdf8,#34d399);"></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">متقن</div>
          <div style="font-size:17px;font-weight:800;color:#34d399;">${masteredCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">جديد</div>
          <div style="font-size:17px;font-weight:800;color:#38bdf8;">${unseenCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">محتاج تقوية</div>
          <div style="font-size:17px;font-weight:800;color:#fbbf24;">${weakCount}</div>
        </div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;">
          <div style="font-size:11px;color:#94a3b8;">أفضل Combo</div>
          <div style="font-size:17px;font-weight:800;color:#f87171;">${vqp.bestStreak}🔥</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" id="vq2-start-btn" style="padding:9px 18px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;font-size:14px;">▶️ ابدأ الجلسة الذكية</button>
        <button type="button" id="vq2-review-mastered-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(245,158,11,0.55);background:rgba(245,158,11,0.18);color:#fde68a;font-weight:800;cursor:pointer;font-size:14px;">⭐ مراجعة المتقن فقط</button>
        <button type="button" id="vq2-reset-progress-btn" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(248,113,113,0.45);background:rgba(127,29,29,0.22);color:#fca5a5;font-weight:700;cursor:pointer;font-size:12px;">🔄 إعادة تعيين التقدم</button>
      </div>

      <div style="font-size:12px;color:#94a3b8;line-height:1.7;">
        الجلسة = <strong>مرحلة 1</strong> (10 أسئلة متنوعة: معنى الكلمة / أداة التعريف / الكلمة العكسية) + <strong>مرحلة 2</strong> (تثبيت المعاني — سؤال لكل كلمة من الـ 10). الكلمات اللي تتقنها مش هتظهر تاني إلا في الاختبار النهائي. اللي تغلط فيها هترجعلك لحد ما تتقنها.
      </div>
    </div>
  `;

    box.querySelector("#vq2-start-btn")?.addEventListener("click", () => startSmartVaultSession());
    box.querySelector("#vq2-review-mastered-btn")?.addEventListener("click", () => startMasteredReviewSession());
    box.querySelector("#vq2-reset-progress-btn")?.addEventListener("click", () => {
        if (!confirm("هل أنت متأكد من إعادة تعيين تقدم اختبار الكلمات؟")) return;
        vaultQuizProgressCache = defaultVaultQuizProgress();
        vaultQuizProgressCache.lastSessionDate = getVaultTodayDateKey();
        saveVaultQuizProgress();
        renderVaultQuiz();
    });
}

function renderBrainDiagram() {
    const wrap = $("vault-brain-diagram");
    if (!wrap) return;
    const counts = { die: 0, das: 0, der: 0 };
    state.vault.forEach((item) => {
        const g = classifyVaultGender(item);
        if (counts[g] !== undefined) counts[g] += 1;
    });

    wrap.innerHTML = `
    <div style="display:flex;justify-content:center;align-items:center;padding:18px 10px;">
      <div dir="ltr" style="display:flex;align-items:stretch;width:100%;max-width:560px;">
        <div style="flex:1.35;min-height:145px;border-radius:110px 18px 18px 110px;background:rgba(131,24,67,0.45);border:2px solid #db2777;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:12px 16px;">
          <strong style="color:#f472b6;font-size:16px;">المؤنث (die)</strong>
          <span style="font-size:13px;color:#e2e8f0;margin-top:6px;">${counts.die} كلمات</span>
        </div>
        <div style="flex:0.62;min-height:145px;margin:0 -2px;border-radius:18px;background:rgba(6,78,59,0.58);border:2px solid #10b981;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:10px 6px;z-index:2;">
          <strong style="color:#34d399;font-size:14px;line-height:1.35;">المحايد<br/>(das)</strong>
          <span style="font-size:12px;color:#e2e8f0;margin-top:6px;">${counts.das} كلمات</span>
        </div>
        <div style="flex:1.35;min-height:145px;border-radius:18px 110px 110px 18px;background:rgba(30,58,138,0.5);border:2px solid #3b82f6;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:12px 16px;">
          <strong style="color:#60a5fa;font-size:16px;">المذكر (der)</strong>
          <span style="font-size:13px;color:#e2e8f0;margin-top:6px;">${counts.der} كلمات</span>
        </div>
      </div>
    </div>`;
}
function detectArticleByEnding(word) {
    const clean = String(word || "").trim().toLowerCase().replace(/^(der|die|das)\s+/, "");
    const guessed = getArticleGuess(clean);
    if (guessed) return guessed;

    if (/(ung|heit|keit|schaft|tät|ion|ei|ie|ik|ur)$/.test(clean)) return "die";
    if (/(chen|lein|ment|um|ma)$/.test(clean)) return "das";
    if (/(ling|ismus|or|er)$/.test(clean)) return "der";
    if (clean.endsWith("e")) return "die";
    return "der";
}

let vaultWordTimer = null;
let lastVaultNotice = "";

function ensureVaultAddForm() {
    const vaultView = $("view-vault");
    if (!vaultView || $("vault-add-form")) return;

    const form = document.createElement("div");
    form.id = "vault-add-form";
    form.style.cssText = "margin:14px 0;padding:14px;border-radius:14px;background:rgba(15,23,42,0.85);border:1px solid rgba(251,191,36,0.35);display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
    form.innerHTML = `
      <input id="vault-word-input" type="text" placeholder="اكتب الكلمة الألمانية، مثال: Tisch" dir="ltr"
        style="flex:1;min-width:180px;padding:9px 12px;border-radius:9px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
      <select id="vault-article-select"
        style="padding:9px 12px;border-radius:9px;background:#0f172a;color:#fbbf24;border:1px solid rgba(251,191,36,0.45);font-weight:800;">
        <option value="der">der (مذكر)</option>
        <option value="die">die (مؤنث)</option>
        <option value="das">das (محايد)</option>
      </select>
      <input id="vault-meaning-input" type="text" placeholder="المعنى بالعربي (هيتملى لوحده)"
        style="flex:1;min-width:180px;padding:9px 12px;border-radius:9px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);" />
      <button id="vault-add-btn" type="button"
        style="padding:9px 18px;border-radius:9px;border:1px solid rgba(52,211,153,0.55);background:rgba(16,185,129,0.25);color:#a7f3d0;font-weight:800;cursor:pointer;">
        + إضافة للخزان
      </button>
      <span id="vault-add-status" style="width:100%;font-size:12px;color:#fbbf24;font-weight:700;"></span>
    `;

    const quizBox = $("vault-quiz-box");
    if (quizBox) quizBox.insertAdjacentElement("beforebegin", form);
    else vaultView.querySelector(".panel")?.appendChild(form);

    const wordInput = $("vault-word-input");
    const articleSelect = $("vault-article-select");
    const meaningInput = $("vault-meaning-input");
    const status = $("vault-add-status");

    const fillWordInfo = async () => {
        const raw = wordInput.value.trim();
        if (!raw) return;

        const parts = raw.split(/\s+/);
        const hasArticle = ["der", "die", "das"].includes(parts[0].toLowerCase());
        const clean = hasArticle ? parts.slice(1).join(" ") : raw;
        if (!clean) return;

        const existing = state.vault.find((v) => {
            const vw = String(v.word || "").trim().toLowerCase().replace(/^(der|die|das)\s+/, "");
            return vw === clean.toLowerCase();
        });

        if (existing) {
            articleSelect.value = existing.article || detectArticleByEnding(clean);
            status.textContent = `⚠️ الكلمة "${clean}" موجودة في الخزان قبل كده (${articleSelect.value})، مش هتتضاف تاني.`;
            meaningInput.value = existing.meaning || "";
            return;
        }

        status.textContent = "⏳ جاري فحص الكلمة والأداة...";
        meaningInput.placeholder = "جاري فحص الكلمة...";

        try {
            const res = await fetch(`${API_BASE}/api/word-info`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ word: clean })
            });
            const data = await res.json().catch(() => ({}));

            if (res.ok && data.ok) {
                wordInput.dataset.wordType = data.type || "other";
                wordInput.dataset.articleVerified = data.article ? "yes" : "no";
                wordInput.dataset.plural = data.plural || "";
                if (data.word) wordInput.value = data.word;
                if (data.article) articleSelect.value = data.article;
                else if (hasArticle) articleSelect.value = parts[0].toLowerCase();
                if (data.meaningAr) meaningInput.value = data.meaningAr;

                if (data.type === "verb") {
                    status.textContent = `⚠️ "${data.word || clean}" ده فعل، مكانه مختبر الأفعال مش خزان الكلمات.`;
                } else if (data.article) {
                    status.textContent = `✅ الأداة المؤكدة: ${data.article}${data.plural ? ` — الجمع: die ${data.plural}` : ""}`;
                } else {
                    status.textContent = "⚠️ الكلمة مش اسم، فملهاش أداة. راجعها قبل الإضافة.";
                }
                meaningInput.placeholder = "المعنى بالعربي (هيتملى لوحده)";
                return;
            }
            throw new Error(data.error || "word-info failed");
        } catch (_) {
            articleSelect.value = hasArticle ? parts[0].toLowerCase() : detectArticleByEnding(clean);
            status.textContent = `⚠️ الفحص فشل، والأداة الظاهرة (${articleSelect.value}) تخمين غير مؤكد. ما تضيفش الكلمة إلا لو متأكد من أداتها.`;

            const localMeaning = lookupArabicMeaning(clean);
            if (localMeaning) {
                meaningInput.value = localMeaning;
            } else {
                const translated = await translateTextApi(clean, "de-to-ar");
                if (translated && !translated.includes("ترجمة مباشرة")) {
                    meaningInput.value = translated;
                }
            }
            meaningInput.placeholder = "المعنى بالعربي (هيتملى لوحده)";
        }
    };
    wordInput.addEventListener("input", () => {
        clearTimeout(vaultWordTimer);
        vaultWordTimer = setTimeout(fillWordInfo, 700);
    });
    wordInput.addEventListener("blur", fillWordInfo);
    $("vault-add-btn").addEventListener("click", async () => {
        await fillWordInfo();
        const raw = wordInput.value.trim();
        if (!raw) return;

        const wordType = wordInput.dataset.wordType || "";
        if (wordType === "verb") {
            status.textContent = `⛔ "${raw}" فعل ومكانه مختبر الأفعال، مش خزان الكلمات.`;
            return;
        }

        const targetArticle = wordType && wordType !== "noun" ? "adj" : articleSelect.value;
        const added = addToVault(raw, targetArticle, meaningInput.value.trim(), wordInput.dataset.plural || "");
        if (added) {
            status.textContent = targetArticle === "adj"
                ? `✅ اتضافت "${raw}" في قسم الصفات والكلمات العامة.`
                : `✅ اتضافت "${raw}" في قسم ${articleSelect.value}.`;
            wordInput.value = "";
            meaningInput.value = "";
            delete wordInput.dataset.wordType;
        }
    });
}
function editVaultItem(idx) {
    const item = state.vault[idx];
    if (!item) return;
    const isGeneral = String(item.article || "").toLowerCase() === "adj";
    const word = window.prompt("الكلمة الألمانية:", item.word || "");
    if (word === null || !word.trim()) return;
    const meaning = window.prompt("المعنى بالعربي:", item.meaning || "");
    if (meaning === null) return;
    item.word = word.trim();
    item.meaning = meaning.trim();
    if (!isGeneral) {
        const article = window.prompt("الأداة (der / die / das):", item.article || "der");
        if (article === null) return;
        const cleanArticle = article.trim().toLowerCase();
        if (["der", "die", "das"].includes(cleanArticle)) item.article = cleanArticle;
        const plural = window.prompt("الجمع من غير die:", String(item.plural || "").replace(/^die\s+/i, ""));
        if (plural === null) return;
        item.plural = plural.trim().replace(/^die\s+/i, "");
    }
    saveState();
    renderVault();
}
function renderVaultSearch() {
    const quizBox = $("vault-quiz-box");
    if (!quizBox) return;
    let wrap = $("vault-search-wrap");
    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "vault-search-wrap";
        wrap.style.cssText = "margin:14px 0;padding:14px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(167,139,250,0.4);";
        wrap.innerHTML = `<input id="vault-search-input" type="text" placeholder="🔎 ابحث عن كلمة بالألماني أو العربي..." style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(2,6,23,0.7);color:#f8fafc;font-size:15px;outline:none;"><div id="vault-search-results" style="display:flex;flex-direction:column;gap:8px;margin-top:10px;"></div>`;
        quizBox.after(wrap);
        wrap.querySelector("#vault-search-input").addEventListener("input", renderVaultSearch);
    }
    const q = wrap.querySelector("#vault-search-input").value.trim().toLowerCase();
    const results = wrap.querySelector("#vault-search-results");
    results.innerHTML = "";
    if (!q) return;
    const matches = state.vault
        .map((item, idx) => ({ ...item, _idx: idx }))
        .filter((item) => `${item.article || ""} ${item.word} ${item.plural || ""} ${item.meaning || ""}`.toLowerCase().includes(q))
        .slice(0, 12);
    if (!matches.length) {
        results.innerHTML = `<div style="color:#94a3b8;font-size:13px;">لا توجد كلمة مطابقة في الخزان.</div>`;
        return;
    }
    matches.forEach((item) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.2);";
        const title = item.article ? `${item.article} ${item.word}` : item.word;
        row.innerHTML = `<div><strong dir="ltr" style="color:#93c5fd;">${escapeHtml(title)}</strong>${item.plural ? ` <span dir="ltr" style="color:#94a3b8;font-size:13px;">die ${escapeHtml(item.plural)}</span>` : ""}<div style="color:#e2e8f0;font-size:14px;margin-top:3px;">${escapeHtml(item.meaning || "")}${item.frozen ? " ❄️" : ""}</div></div><div style="display:flex;gap:8px;"><button type="button" class="vs-edit" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">✏️ تعديل</button><button type="button" class="vs-freeze" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">${item.frozen ? "🔥 فك التجميد" : "❄️ تجميد"}</button></div>`;
        row.querySelector(".vs-edit").addEventListener("click", () => editVaultItem(item._idx));
        row.querySelector(".vs-freeze").addEventListener("click", () => {
            state.vault[item._idx].frozen = !state.vault[item._idx].frozen;
            saveState();
            renderVault();
        });
        results.appendChild(row);
    });
}
function renderVault() {
    ensureVaultAddForm();
    renderVaultQuiz();
    renderVaultSearch();
    renderBrainDiagram();
    const grid = $("vault-grid");
    if (!grid) return;

    grid.setAttribute("dir", "rtl");
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(3, minmax(220px, 1fr))";
    grid.style.gap = "16px";
    grid.style.alignItems = "stretch";
    grid.innerHTML = "";

    const orderedCols = [
        BRAIN_GENDER_COLUMNS.find((c) => c.id === "der") || BRAIN_GENDER_COLUMNS[2],
        BRAIN_GENDER_COLUMNS.find((c) => c.id === "das") || BRAIN_GENDER_COLUMNS[1],
        BRAIN_GENDER_COLUMNS.find((c) => c.id === "die") || BRAIN_GENDER_COLUMNS[0]
    ];

    orderedCols.forEach((colDef) => {
        const items = state.vault
            .map((item, idx) => ({ ...item, meaning: resolveMeaning(item.word, item.meaning), _idx: idx }))
            .filter((item) => classifyVaultGender(item) === colDef.id);

        const col = document.createElement("div");
        col.style.padding = "18px";
        col.style.minHeight = "420px";
        col.style.maxHeight = "720px";
        col.style.overflowY = "auto";
        col.style.borderRadius = "18px";
        col.style.background = "rgba(15, 23, 42, 0.55)";
        col.style.border = `2px solid ${colDef.accent}`;
        col.style.display = "flex";
        col.style.flexDirection = "column";
        col.style.gap = "14px";

        col.innerHTML = `<div style="position:sticky;top:-18px;z-index:2;display:flex;justify-content:flex-start;align-items:center;margin:-18px -18px 4px;padding:18px 18px 12px;background:rgba(13,20,38,0.98);border-radius:16px 16px 0 0;"><strong style="color:${colDef.accent};font-size:17px;">${escapeHtml(colDef.title)}</strong></div>`;
        if (!items.length) {
            const empty = document.createElement("div");
            empty.style.fontSize = "14px";
            empty.style.color = "#94a3b8";
            empty.textContent = colDef.id === "die"
                ? "لا توجد كلمات مؤنث (die) بعد."
                : colDef.id === "das"
                    ? "لا توجد كلمات محايد (das) بعد."
                    : "لا توجد كلمات مذكر (der) بعد.";
            col.appendChild(empty);
        } else {
            items.forEach((item) => {
                const card = document.createElement("div");
                card.style.padding = "16px";
                card.style.borderRadius = "14px";
                card.style.background = "rgba(15, 23, 42, 0.85)";
                card.style.border = "1px solid rgba(59, 130, 246, 0.35)";

                const displayWord = item.word.toLowerCase().startsWith(`${colDef.id} `) ? item.word : `${colDef.id} ${item.word}`;
                card.innerHTML = `
          <div dir="ltr" style="font-weight:700;font-size:17px;color:#60a5fa;text-align:left;">${escapeHtml(displayWord)}</div>
          ${item.plural ? `<div dir="ltr" style="margin-top:4px;font-size:14px;color:#94a3b8;text-align:left;">die ${escapeHtml(item.plural)}</div>` : ""}
          <div style="margin-top:10px;font-weight:700;font-size:15px;color:#f8fafc;text-align:right;">${escapeHtml(item.meaning || "")}</div>
          <div style="margin-top:6px;font-size:13px;color:#94a3b8;text-align:right;">إتقان: ${item.mastery || 1} / 3</div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;flex-wrap:wrap;">
            <button type="button" class="v-del" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.7);color:#e2e8f0;cursor:pointer;">حذف</button>
            <button type="button" class="v-say" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">🔊 نطق بالأداة</button>
         <button type="button" class="v-edit" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">✏️ تعديل</button>
            <button type="button" class="v-freeze" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">${item.frozen ? "🔥 فك التجميد" : "❄️ تجميد"}</button>
            </div>`;

                card.querySelector(".v-say")?.addEventListener("click", () => speakGerman(displayWord, 1.05, state.readerVoiceGender));
                if (item.frozen) card.style.opacity = ".55";
                card.querySelector(".v-edit")?.addEventListener("click", () => editVaultItem(item._idx));
                card.querySelector(".v-freeze")?.addEventListener("click", () => {
                    state.vault[item._idx].frozen = !state.vault[item._idx].frozen;
                    saveState();
                    renderVault();
                });
                card.querySelector(".v-del")?.addEventListener("click", () => {
                    state.vault.splice(item._idx, 1);
                    saveState();
                    renderVault();
                });
                col.appendChild(card);
            });
        }
        grid.appendChild(col);
    });

    const adjItems = state.vault
        .map((item, idx) => ({ ...item, meaning: resolveMeaning(item.word, item.meaning), _idx: idx }))
        .filter((item) => classifyVaultGender(item) === "adj");

    const adjSection = document.createElement("div");
    adjSection.style.gridColumn = "1 / -1";
    adjSection.style.padding = "18px";
    adjSection.style.borderRadius = "18px";
    adjSection.style.background = "rgba(15, 23, 42, 0.55)";
    adjSection.style.border = "2px solid #a78bfa";
    adjSection.innerHTML = `<div style="margin-bottom:12px;"><strong style="color:#a78bfa;font-size:17px;">صفات وكلمات عامة — من غير أداة</strong></div>`;

    if (!adjItems.length) {
        const empty = document.createElement("div");
        empty.style.fontSize = "14px";
        empty.style.color = "#94a3b8";
        empty.textContent = "لا توجد صفات أو كلمات عامة بعد.";
        adjSection.appendChild(empty);
    } else {
        const adjGrid = document.createElement("div");
        adjGrid.style.display = "grid";
        adjGrid.style.gridTemplateColumns = "repeat(auto-fill, minmax(220px, 1fr))";
        adjGrid.style.gap = "14px";
        adjGrid.style.maxHeight = "560px";
        adjGrid.style.overflowY = "auto";
        adjGrid.style.paddingLeft = "6px";
        adjItems.forEach((item) => {
            const card = document.createElement("div");
            card.style.padding = "16px";
            card.style.borderRadius = "14px";
            card.style.background = "rgba(15, 23, 42, 0.85)";
            card.style.border = "1px solid rgba(167, 139, 250, 0.4)";
            card.innerHTML = `
      <div dir="ltr" style="font-weight:700;font-size:17px;color:#c4b5fd;text-align:left;">${escapeHtml(item.word)}</div>
      <div style="margin-top:10px;font-weight:700;font-size:15px;color:#f8fafc;text-align:right;">${escapeHtml(item.meaning || "")}</div>
      <div style="margin-top:6px;font-size:13px;color:#94a3b8;text-align:right;">إتقان: ${item.mastery || 1} / 3</div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;flex-wrap:wrap;">
        <button type="button" class="v-del" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.7);color:#e2e8f0;cursor:pointer;">حذف</button>
        <button type="button" class="v-say" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">🔊 نطق</button>
        <button type="button" class="v-edit" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">✏️ تعديل</button>
<button type="button" class="v-freeze" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:rgba(30,41,59,0.9);color:#f8fafc;cursor:pointer;">${item.frozen ? "🔥 فك التجميد" : "❄️ تجميد"}</button>
      </div>`;
            card.querySelector(".v-say")?.addEventListener("click", () => speakGerman(item.word, 1.05, state.readerVoiceGender));
            if (item.frozen) card.style.opacity = ".55";
            card.querySelector(".v-edit")?.addEventListener("click", () => editVaultItem(item._idx));
            card.querySelector(".v-freeze")?.addEventListener("click", () => {
                state.vault[item._idx].frozen = !state.vault[item._idx].frozen;
                saveState();
                renderVault();
            });
            card.querySelector(".v-del")?.addEventListener("click", () => {
                state.vault.splice(item._idx, 1);
                saveState();
                renderVault();
            });
            adjGrid.appendChild(card);
        });
        adjSection.appendChild(adjGrid);
    }
    grid.appendChild(adjSection);
    updateBadges();
}
// ============================================================================
// [11] SENTENCES STORE & "END OF CHAPTER" CUMULATIVE STORY BUILDER
// ============================================================================
function handleEndOfChapterStory() {
    ensureSentencesState();
    const allDe = state.sentences
        .map((s) => String(s.de || "").trim())
        .filter(Boolean);
    if (!allDe.length) return;

    let storyObj = state.chapterStories[0];
    if (!storyObj) {
        storyObj = {
            id: `chapter-story-${Date.now()}`,
            title: "قصة الفصل من مخزن الجمل",
            text: allDe.join(" "),
            appendedSentences: [...allDe]
        };
        state.chapterStories.unshift(storyObj);
    } else {
        const existingSet = new Set(storyObj.appendedSentences || []);
        const newOnes = allDe.filter((line) => !existingSet.has(line));
        if (newOnes.length) {
            storyObj.text = `${storyObj.text} ${newOnes.join(" ")}`.trim();
            storyObj.appendedSentences = [...(storyObj.appendedSentences || []), ...newOnes];
        }
    }

    saveState();
    const statusEl = $("sentence-chapter-status");
    if (statusEl) {
        statusEl.textContent = "✓ تم تحديث قصة الفصل وإضافتها إلى قسم القراءة («قصص من الجمل») مع الحفاظ على السياق القديم.";
    }
}

function renderSentencesStore() {
    ensureSentencesState();
    updateBadges();

    const saveBtn = $("sentence-save-btn");
    if (saveBtn && !$("sentence-end-chapter-btn")) {
        const endBtn = document.createElement("button");
        endBtn.type = "button";
        endBtn.id = "sentence-end-chapter-btn";
        endBtn.style.cssText =
            "padding:8px 14px;border-radius:10px;border:1px solid rgba(251,191,36,0.45);background:rgba(245,158,11,0.18);color:#fde68a;font-weight:700;cursor:pointer;";
        endBtn.textContent = "📖 نهاية الفصل";
        saveBtn.insertAdjacentElement("afterend", endBtn);

        const st = document.createElement("span");
        st.id = "sentence-chapter-status";
        st.style.cssText = "font-size:12px;color:#34d399;margin-right:8px;";
        endBtn.insertAdjacentElement("afterend", st);

        endBtn.addEventListener("click", () => {
            handleEndOfChapterStory();
            state.readingMode = "chapter_stories";
            showView("view-reading");
        });
    }

    ["core", "templates", "daily", "review"].forEach((catKey) => {
        const box = $(`scat-box-${catKey}`);
        const listEl = $(`sentences-list-${catKey}`);
        if (!box || !listEl) return;

        const visibleCat = activeSentenceFilter === "all" || activeSentenceFilter === catKey;
        box.style.display = visibleCat ? "block" : "none";
        if (!visibleCat) return;

        const items = state.sentences.filter((s) => s.cat === catKey);
        if (!items.length) {
            listEl.innerHTML = `<p class="helper-note" style="margin-top:8px;">لا توجد جمل في هذا القسم بعد.</p>`;
            return;
        }

        listEl.innerHTML = items.map((item) => `
          <div class="sentence-item" data-sid="${escapeHtml(item.id)}">
            <div class="sentence-de" dir="ltr">${escapeHtml(item.de)}</div>
            <div class="sentence-ar">${escapeHtml(item.ar || "")}</div>
            <div class="row-actions" style="margin-top:4px;">
              <button type="button" class="s-speak-btn">🔊 نطق</button>
              ${catKey !== "review"
                ? `<button type="button" class="s-move-btn" data-to="review">📌 للتثبيت</button>`
                : `<button type="button" class="s-move-btn" data-to="daily">✅ تم التثبيت</button>`}
              <button type="button" class="s-del-btn">حذف</button>
            </div>
          </div>`
        ).join("");

        listEl.querySelectorAll(".sentence-item").forEach((card) => {
            const sid = card.getAttribute("data-sid");
            const target = state.sentences.find((x) => String(x.id) === String(sid));
            if (!target) return;

            card.querySelector(".s-speak-btn")?.addEventListener("click", () => speakGerman(target.de, 1.05, state.readerVoiceGender));
            card.querySelector(".s-move-btn")?.addEventListener("click", (ev) => {
                target.cat = ev.currentTarget.getAttribute("data-to") || "daily";
                saveState();
                renderSentencesStore();
            });
            card.querySelector(".s-del-btn")?.addEventListener("click", () => {
                state.sentences = state.sentences.filter((x) => String(x.id) !== String(sid));
                saveState();
                renderSentencesStore();
            });
        });
    });
}

function setupSentencesStore() {
    ensureSentencesState();
    $("sentence-save-btn")?.addEventListener("click", () => {
        const cat = $("sentence-cat-select")?.value || "core";
        const de = ($("sentence-de-input")?.value || "").trim();
        const ar = ($("sentence-ar-input")?.value || "").trim();
        if (!de) return;

        state.sentences.unshift({
            id: `s-${Date.now()}`,
            cat,
            de,
            ar: ar || "جملة محفوظة",
            date: new Date().toISOString().split("T")[0]
        });

        if ($("sentence-de-input")) $("sentence-de-input").value = "";
        if ($("sentence-ar-input")) $("sentence-ar-input").value = "";
        saveState();
        renderSentencesStore();
    });

    document.querySelectorAll("#sentence-filter-bar .sub-tab[data-scat]").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeSentenceFilter = btn.getAttribute("data-scat") || "all";
            document.querySelectorAll("#sentence-filter-bar .sub-tab[data-scat]").forEach((b) => b.classList.toggle("active", b === btn));
            renderSentencesStore();
        });
    });
}

// ============================================================================
// [12] GEMINI FIXED CHAT EXPORT & GOOGLE DRIVE PERSISTENT SYNC
// ============================================================================
function getGeminiSetupPromptText() {
    return [
        "أنت شريك ممارسة عملية للغة الألمانية في محادثة ثابتة.",
        "1. سأرسل لك ملخصات تراكمية بكلماتي وجُملي والدرس الحالي من تطبيقي.",
        "2. تكلم معي بعربي مصري بسيط ومختصر جداً بدون شرح قواعد نظرية طويلة.",
        "3. التزم بمستواي والكلمات والقوالب التي أرسلتها لك، ولا تُدخل مفردات معقدة.",
        "4. ابدأ معي بموقف قصير أو سؤال واحد بالألماني في كل مرة، وانتظر ردي، ثم صحّح لي بلطف وبسرعة."
    ].join("\n");
}

function buildGeminiTodayExportText() {
    ensureSentencesState();
    const today = new Date().toISOString().split("T")[0];
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    const recentWords = state.vault.slice(-8);
    const todaySentences = state.sentences.filter((s) => s.date === today);
    const activeSentences = (todaySentences.length ? todaySentences : state.sentences).slice(0, 8);
    const reviewSentences = state.sentences.filter((s) => s.cat === "review");

    const lines = [
        `📌 تحديث تقدمي (${today})`,
        `الدرس الحالي: ${ep?.title || ""}`,
        "",
        "🧠 كلمات من الخزان:",
        ...(recentWords.length
            ? recentWords.map((w) => `- ${formatWordWithArticle(w)} = ${resolveMeaning(w.word, w.meaning)}`)
            : ["- لا توجد كلمات مضافة في الخزان بعد"]),
        "",
        "💬 جمل مخزن الجمل:",
        ...activeSentences.map((s) => `- [${SENTENCE_CAT_LABELS[s.cat] || s.cat}] ${s.de} (${s.ar || ""})`)
    ];

    if (reviewSentences.length) {
        lines.push("", "⚠️ جمل تحتاج تثبيت:");
        reviewSentences.slice(0, 6).forEach((s) => lines.push(`- ${s.de}`));
    }

    lines.push("", "🎯 المطلوب: احفظ هذا التحديث في ذاكرة محادثتنا واسألني سؤالاً عملياً واحداً بالألماني بناءً عليه.");
    return lines.join("\n");
}

function buildGeminiFullExportText() {
    ensureSentencesState();
    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    const lines = [
        "📦 ملخص الحالة الكاملة (مضغوط)",
        `الدرس الحالي: ${ep?.title || ""}`,
        `الإجمالي: ${state.vault.length} كلمة | ${state.sentences.length} جملة | ${state.verbs.length} فعل`,
        "",
        "🧠 الكلمات:",
        ...state.vault.map((w) => `• ${formatWordWithArticle(w)} (${resolveMeaning(w.word, w.meaning)})`),
        "",
        "💬 الجمل حسب الأقسام الأربعة:"
    ];

    Object.keys(SENTENCE_CAT_LABELS).forEach((catKey) => {
        const list = state.sentences.filter((s) => s.cat === catKey);
        if (list.length) {
            lines.push(`\n${SENTENCE_CAT_LABELS[catKey]}:`);
            list.forEach((s) => lines.push(`- ${s.de} — ${s.ar || ""}`));
        }
    });

    return lines.join("\n");
}

function copyTextToClipboard(text) {
    if (!text) return;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => { });
}

function renderDriveSnapshotsList() {
    const listEl = $("gdrive-snapshots-list");
    if (!listEl) return;
    const snaps = Array.isArray(state.googleDriveConfig?.snapshots) ? state.googleDriveConfig.snapshots : [];
    if (!snaps.length) {
        listEl.innerHTML = `<div style="font-size:12px;color:#94a3b8;">لم يتم تسجيل لقطات حفظ بعد.</div>`;
        return;
    }
    listEl.innerHTML = snaps
        .map(
            (sp) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:rgba(2,6,23,0.7);border:1px solid rgba(148,163,184,0.2);font-size:12px;flex-wrap:wrap;">
        <span>🕒 <strong>${escapeHtml(sp.savedAtArabic || "")}</strong> — صفحة ${sp.pageNum || 1}</span>
        <span style="color:#93c5fd;">${sp.vaultCount || 0} كلمة | ${sp.sentencesCount || 0} جملة | ${sp.verbsCount || 0} فعل</span>
      </div>`
        )
        .join("");
}

function ensureDriveSyncPanel() {
    const syncView = $("view-gemini-sync");
    if (!syncView || $("gdrive-sync-panel")) return;

    const panel = document.createElement("div");
    panel.id = "gdrive-sync-panel";
    panel.style.cssText =
        "margin:16px 0;padding:14px;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:10px;";
    panel.innerHTML = `
    <strong style="font-size:15px;color:#38bdf8;">☁️ قاعدة بيانات ثابتة ومزامنة Google Drive</strong>
    <div style="font-size:12px;color:#cbd5e1;">
      احفظ أو استرجع كامل بياناتك في ملف ثابت باسم:
      <strong dir="ltr">${escapeHtml(state.googleDriveConfig?.fileName || "deutsch-studio-cloud-db.json")}</strong>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <button type="button" id="gdrive-export-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">⬆️ حفظ النسخة الحالية لـ Google Drive</button>
      <label style="padding:7px 14px;border-radius:9px;border:1px solid rgba(56,189,248,0.45);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">
        ⬇️ استرجاع نسخة من Google Drive
        <input type="file" id="gdrive-import-file" accept=".json,application/json" style="display:none;" />
      </label>
      <span id="gdrive-sync-status" style="font-size:12px;color:#94a3b8;">${state.googleDriveConfig?.lastSyncedAt ? `آخر مزامنة: ${escapeHtml(state.googleDriveConfig.lastSyncedAt)}` : "لم تتم مزامنة بعد"}</span>
    </div>
    <div id="gdrive-snapshots-list" style="display:flex;flex-direction:column;gap:6px;margin-top:4px;"></div>
  `;

    syncView.appendChild(panel);
    renderDriveSnapshotsList();

    panel.querySelector("#gdrive-export-btn")?.addEventListener("click", () => {
        saveCurrentVersionToDrive(panel.querySelector("#gdrive-sync-status"));
    });

    panel.querySelector("#gdrive-import-file")?.addEventListener("change", (ev) => {
        const file = ev.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result || "{}"));
                const restoredState = parsed?.state && typeof parsed.state === "object" ? parsed.state : parsed;
                Object.assign(state, restoredState);
                saveState();
                renderAll();
                const st = panel.querySelector("#gdrive-sync-status");
                if (st) st.textContent = "✓ تم استرجاع النسخة وحفظها محلياً بنجاح.";
            } catch (_) { }
        };
        reader.readAsText(file);
    });
}

function setupGeminiSync() {
    const preview = $("gemini-export-preview");
    if (preview && !preview.value) preview.value = buildGeminiTodayExportText();
    ensureDriveSyncPanel();

    $("btn-gemini-sync")?.addEventListener("click", () => {
        showView("view-gemini-sync");
        ensureDriveSyncPanel();
        renderDriveSnapshotsList();
        if ($("gemini-export-preview")) $("gemini-export-preview").value = buildGeminiTodayExportText();
    });

    $("copy-gemini-setup-btn")?.addEventListener("click", () => {
        const txt = getGeminiSetupPromptText();
        if ($("gemini-export-preview")) $("gemini-export-preview").value = txt;
        copyTextToClipboard(txt);
    });

    $("export-gemini-today-btn")?.addEventListener("click", () => {
        const txt = buildGeminiTodayExportText();
        if ($("gemini-export-preview")) $("gemini-export-preview").value = txt;
        copyTextToClipboard(txt);
    });

    $("export-gemini-full-btn")?.addEventListener("click", () => {
        const txt = buildGeminiFullExportText();
        if ($("gemini-export-preview")) $("gemini-export-preview").value = txt;
        copyTextToClipboard(txt);
    });
}

// ============================================================================
// [13] AI ROLEPLAY CHAT WITH RESILIENT FALLBACK
// ============================================================================
function buildLocalCoachFallback(userMessage = "", scenario = "airport") {
    const clean = String(userMessage || "").trim();
    if (scenario === "colleague") {
        return {
            feedbackAr: `عاش يا بطل! 🔥 ردك "${clean}" حلو، كمل مع زميلك في المكتب.`,
            germanReply: "Schön, dich kennenzulernen! Was machst du heute?",
            germanTranslation: "سعيد بمعرفتك! ماذا تفعل اليوم؟",
            nextHint: "قوله: Ich arbeite heute an meinem Platz. 💼"
        };
    }
    if (scenario === "manager") {
        return {
            feedbackAr: `ممتاز يا صاحبي! 👏 وضّح خطوتك الجاية بثقة.`,
            germanReply: "Das klingt gut. Wie ist dein nächster Schritt?",
            germanTranslation: "يبدو هذا جيداً. ما خطوتك القادمة؟",
            nextHint: "قوله: Zuerst zeige ich den Plan. 🎯"
        };
    }
    return {
        feedbackAr: `أهلاً بك يا صاحبي! 😎 كمل كلامك في الجوازات ببساطة.`,
        germanReply: "Hallo! Haben Sie Ihren Reisepass dabei?",
        germanTranslation: "أهلاً! هل جواز سفرك معك؟",
        nextHint: "قوله: Ja, hier ist mein Reisepass. 🛂"
    };
}

function appendAiBubble({ sender, germanReply = "", germanTranslation = "", feedbackAr = "", nextHint = "" }) {
    const log = $("ai-chat-log");
    if (!log) return;

    const div = document.createElement("div");
    div.style.padding = "10px 12px";
    div.style.borderRadius = "10px";
    div.style.marginBottom = "8px";
    div.style.border = "1px solid var(--border, #cbd5e1)";

    if (sender === "user") {
        div.innerHTML = `<div><strong>أنت:</strong> <span dir="ltr">${escapeHtml(germanReply)}</span></div>`;
    } else {
        const transText = germanTranslation || localQuickTranslate(germanReply, "de-to-ar");
        const safeTitle = escapeHtml(transText);
        const safeReply = escapeHtml(germanReply);
        const safeFeedback = feedbackAr ? `<div>${escapeHtml(feedbackAr)}</div>` : "";
        const safeHint = nextHint ? `<div class="helper-note" dir="ltr">Hint: ${escapeHtml(nextHint)}</div>` : "";

        div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div>
          <div class="de-hover-sentence" dir="ltr" title="${safeTitle}" style="font-weight:700;margin-bottom:4px;cursor:help;">${safeReply}</div>
          <div class="de-inline-translation" style="display:block;color:#0f766e;font-weight:600;margin-bottom:6px;">🌐 الترجمة: ${safeTitle}</div>
          ${safeFeedback}
          ${safeHint}
        </div>
        <div class="row-actions" style="flex-wrap:wrap;">
          <button type="button" class="de-play-btn">استمع (ألماني)</button>
          <button type="button" class="de-slow-btn">بطيء</button>
          <button type="button" class="de-trans-btn">إخفاء/إظهار الترجمة</button>
          <button type="button" class="de-vault-btn">+ للمخزن</button>
        </div>
      </div>`;

        const inlineTrans = div.querySelector(".de-inline-translation");
        const hoverDe = div.querySelector(".de-hover-sentence");
        const vaultBtn = div.querySelector(".de-vault-btn");
        const matchedVerb = findMatchingVerb(germanReply);

        if (matchedVerb && hoverDe) {
            hoverDe.addEventListener("mouseenter", (ev) => showVerbPopoverForEvent(ev, matchedVerb));
            hoverDe.addEventListener("mousemove", (ev) => showVerbPopoverForEvent(ev, matchedVerb));
            hoverDe.addEventListener("mouseleave", hideVerbPopover);
        }

        div.querySelector(".de-play-btn")?.addEventListener("click", () => speakGerman(germanReply, 1.12, state.readerVoiceGender));
        div.querySelector(".de-slow-btn")?.addEventListener("click", () => speakGerman(germanReply, 0.85, state.readerVoiceGender));
        div.querySelector(".de-trans-btn")?.addEventListener("click", () => {
            if (!inlineTrans) return;
            inlineTrans.style.display = inlineTrans.style.display === "none" ? "block" : "none";
        });
        vaultBtn?.addEventListener("click", () => {
            addToVault(germanReply, "der", transText);
            vaultBtn.textContent = "تم الحفظ ✓";
            vaultBtn.disabled = true;
        });
    }

    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
}
function buildLearnerProfile() {
    const sessionDataSafe =
        typeof loadSessionData === "function" ? loadSessionData() : {};
    const history = Array.isArray(sessionDataSafe.sessionsHistory)
        ? sessionDataSafe.sessionsHistory.slice(-3)
        : [];

    return {
        level:
            typeof getCurrentCefrLevel === "function"
                ? getCurrentCefrLevel()?.short || "A0"
                : "A0",
        counts: {
            words: state.vault?.length || 0,
            verbs: state.verbs?.length || 0,
            sentences: state.sentences?.length || 0,
            completedEpisodes: state.completedEpisodes?.length || 0,
            completedSessions: history.length
        },
        recentWords: (state.vault || [])
            .slice(-25)
            .map((w) => `${w.article || ""} ${w.word || ""} = ${w.meaning || ""}`.trim()),
        recentVerbs: (state.verbs || [])
            .slice(-18)
            .map((v) => `${v.infinitive || ""} = ${v.meaning || ""}`),
        recentSentences: (state.sentences || [])
            .slice(-8)
            .map((s) => s.de || s),
        completedEpisodeTitles: (state.completedEpisodes || [])
            .slice(-5)
            .map(
                (id) =>
                    EPISODES.find((ep) => String(ep.id) === String(id))?.title || id
            ),
        lastSessions: history.map((s) => ({
            title: s.title || "",
            level: s.level || "",
            questions: (s.testQuestions || []).slice(-6).map((q) => ({
                q: q.prompt || q.question || q.text || "",
                a: q.correct || q.answer || ""
            }))
        }))
    };
}
let coachConversationStarted = false;
async function startCoachConversation() {
    const aiView = $("view-ai");
    if (!aiView || aiView.classList.contains("hidden") || aiView.style.display === "none") {
        return;
    }
    await sendCoachTurn("__START__", { isStart: true });
}
async function sendCoachTurn(text, options = {}) {
    const clean = String(text || "").trim();
    if (!clean) return;

    const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
    const scenario = $("ai-scenario-select")?.value || "airport";

    if (!options.isStart) {
        appendAiBubble({ sender: "user", germanReply: clean });
        state.messages.push({ role: "user", content: clean });
    }
    if ($("ai-status")) $("ai-status").textContent = "⏳ جاري إعداد الرد...";

    let data = null;
    try {
        const resp = await fetch(`${API_BASE}/api/coach`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                scenario,
                episodeTitle: ep?.title || "",
                episodeContext: ep?.context || "",
                targetWords: ep?.targets || [],
                targetWords: ep?.targets || [],
                learnerProfile: buildLearnerProfile(),
                messages: state.messages.slice(-4),
                messages: state.messages.slice(-4),
                userMessage: clean
            })
        });
        if (resp.ok) data = await resp.json();
    } catch (_) { }

    if (!data || !data.germanReply) {
        data = buildLocalCoachFallback(clean, scenario);
    }

    appendAiBubble({
        sender: "ai",
        germanReply: data.germanReply || "",
        germanTranslation: data.germanTranslation || "",
        feedbackAr: data.feedbackAr || "",
        nextHint: data.nextHint || ""
    });

    state.messages.push({
        role: "assistant",
        content: `${data.germanReply || ""} ${data.feedbackAr || ""}`.trim()
    });
    saveState();
    speakCoachReply(data);
    if ($("ai-status")) $("ai-status").textContent = "🎙️ جاهز — اكتب أو تحدث بالألمانية";
}

// ============================================================================
// [14] EVENT LISTENERS & INITIALIZATION
// ============================================================================
function setupEvents() {
    ensureTopDriveBackupButton();

    document.addEventListener("click", (ev) => {
        const el = ev.target instanceof Element ? ev.target : null;
        const pop = $("word-floating-translation-popover");
        if (pop && pop.style.display !== "none") {
            const clickedInsidePop = Boolean(el && el.closest("#word-floating-translation-popover"));
            const clickedOnWord = Boolean(el && el.closest("[data-clean-word], .word-token"));
            if (!clickedInsidePop && !clickedOnWord) {
                pop.style.display = "none";
            }
        }

        if (!el) return;

        const card = el.closest(".world-card[data-world]");
        if (card) {
            const w = card.getAttribute("data-world");
            const map = { lesson: "view-lesson", reading: "view-reading", writing: "view-writing", ai: "view-ai" };
            if (map[w]) showView(map[w]);
            return;
        }

        if (el.closest("#btn-home")) showView("view-home");
        else if (el.closest("#btn-session")) showView("view-session");
        else if (el.closest("#btn-session-builder")) showView("view-session-builder");
        else if (el.closest("#btn-roadmap")) showView("view-roadmap");
        else if (el.closest("#btn-srs")) showView("view-srs");
        else if (el.closest("#btn-profile")) showView("view-profile");
        else if (el.closest("#btn-verbs")) showView("view-verbs");
        else if (el.closest("#btn-vault") || el.closest("#gate-open-btn")) showView("view-vault");
        else if (el.closest("#btn-sentences")) showView("view-sentences");
        else if (el.closest("#ep-go-ai")) showView("view-ai");
        else if (el.closest("#ep-go-writing")) showView("view-writing");
        else if (el.closest("#hero-start-session-btn")) showView("view-session");
        else if (el.closest("#hero-roadmap-btn")) showView("view-roadmap");
    });

    $("episode-select")?.addEventListener("change", (e) => {
        state.currentEpisodeIdx = Number(e.target.value || 0);
        saveState();
        renderEpisode();
        renderWriting();
    });

    $("ep-speak-normal")?.addEventListener("click", () => speakGerman((EPISODES[state.currentEpisodeIdx] || EPISODES[0]).germanText, 1.12, state.readerVoiceGender));
    $("ep-speak-slow")?.addEventListener("click", () => speakGerman((EPISODES[state.currentEpisodeIdx] || EPISODES[0]).germanText, 0.85, state.readerVoiceGender));

    $("copy-full-prompt")?.addEventListener("click", () => {
        const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        navigator.clipboard?.writeText(ep.scenePrompt || "").catch(() => { });
    });

    $("ep-scene-regenerate-btn")?.addEventListener("click", async () => {
        const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        if (typeof regenerateEpisodeImage === "function") {
            const newUrl = await regenerateEpisodeImage(ep);
            if (newUrl) renderEpisodeImageBox(ep, newUrl);
        }
    });

    $("ep-complete-btn")?.addEventListener("click", () => {
        const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        const epKey = String(ep.id ?? state.currentEpisodeIdx);
        if (!state.episodeExamPassed?.[epKey]) {
            if ($("ep-done-msg")) $("ep-done-msg").textContent = "⚠️ يجب اجتياز اختبار الحلقة أولاً قبل إتمام الحلقة.";
            return;
        }
        if (!state.completedEpisodes.includes(ep.id)) state.completedEpisodes.push(ep.id);
        if (state.currentEpisodeIdx < EPISODES.length - 1) state.currentEpisodeIdx += 1;
        saveState();
        renderEpisode();
        renderWriting();
        if ($("ep-done-msg")) $("ep-done-msg").textContent = "تم إتمام الحلقة وحفظ تقدمك بنجاح ✓";
    });

    document.querySelectorAll(".step-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            const n = Number(pill.getAttribute("data-step") || 1);
            document.querySelectorAll(".step-pill").forEach((p) => p.classList.toggle("active", Number(p.getAttribute("data-step")) === n));
            [1, 2, 3].forEach((idx) => {
                const panel = $(`ep-step-${idx}`);
                if (panel) {
                    panel.classList.toggle("hidden", idx !== n);
                    panel.style.display = idx === n ? "block" : "none";
                }
            });
            if (n === 2) {
                const curEp = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
                ensureLessonStep2Tools();
                renderLessonTargetsAndFeedback(curEp);
            }
        });
    });

    document.addEventListener("click", (ev) => {
        const tab = ev.target instanceof Element ? ev.target.closest("#view-reading .sub-tab[data-rmode]") : null;
        if (!tab) return;
        state.readingMode = tab.getAttribute("data-rmode") || "situations";
        renderReading();
    });

    $("reading-select")?.addEventListener("change", () => renderReading());

    $("read-speak-normal")?.addEventListener("click", () => {
        const { item } = getCurrentReadingItem();
        if (item?.text) speakGerman(item.text, state.readerSpeed || 1.12, state.readerVoiceGender);
    });

    $("read-speak-slow")?.addEventListener("click", () => {
        const { item } = getCurrentReadingItem();
        if (item?.text) speakGerman(item.text, 0.75, state.readerVoiceGender);
    });

    $("toggle-book-form")?.addEventListener("click", () => {
        const box = $("book-form-box");
        if (!box) return;
        const isHidden = box.classList.contains("hidden") || box.style.display === "none";
        box.classList.toggle("hidden", !isHidden);
        box.style.display = isHidden ? "block" : "none";
    });

    $("cancel-book-btn")?.addEventListener("click", () => {
        const box = $("book-form-box");
        if (!box) return;
        box.classList.add("hidden");
        box.style.display = "none";
    });

    $("book-file-input")?.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if ($("book-file-name")) $("book-file-name").textContent = file.name;
        if ($("new-book-title") && !$("new-book-title").value.trim()) {
            $("new-book-title").value = file.name.replace(/\.[^.]+$/, "");
        }

        if (file.name.toLowerCase().endsWith(".pdf")) {
            if (pendingPdfObjectUrl) URL.revokeObjectURL(pendingPdfObjectUrl);
            pendingPdfObjectUrl = URL.createObjectURL(file);
            pendingPdfDataUrl = "";
            pendingPdfExtractedText = "";
            pendingPdfFileObj = file;
            setBookFormStatus(`⏳ جاري تجهيز PDF: ${file.name}...`);

            if (file.size <= 2500000) {
                const dataReader = new FileReader();
                dataReader.onload = () => {
                    pendingPdfDataUrl = String(dataReader.result || "");
                };
                dataReader.readAsDataURL(file);
            }

            setBookFormStatus(`📄 تم تجهيز ملف PDF: ${file.name} — اضغط «حفظ الكتاب»`);
            return;
        }

        pendingPdfObjectUrl = "";
        pendingPdfDataUrl = "";
        pendingPdfExtractedText = "";
        pendingPdfFileObj = null;
        const reader = new FileReader();
        reader.onload = () => {
            if ($("new-book-text")) $("new-book-text").value = String(reader.result || "");
            setBookFormStatus("📝 تم تحميل النص — اضغط «حفظ الكتاب»");
        };
        reader.readAsText(file);
    });

    $("save-book-btn")?.addEventListener("click", () => {
        const titleInput = $("new-book-title");
        const textInput = $("new-book-text");
        const fileNameEl = $("book-file-name");
        const fileInput = $("book-file-input");

        const title =
            (titleInput?.value || "").trim() ||
            (fileNameEl?.textContent || "").trim().replace(/\.pdf$/i, "") ||
            "كتاب مضاف";
        const text = (textInput?.value || "").trim() || pendingPdfExtractedText || "";
        const pdfSource = pendingPdfObjectUrl || pendingPdfDataUrl || "";

        if (!text && !pdfSource) {
            setBookFormStatus("⚠️ اختر ملف كتاب أو اكتب نصاً أولاً قبل الضغط على حفظ الكتاب.", true);
            return;
        }

        const bookId = `custom-${Date.now()}`;
        if (pdfSource) {
            sessionPdfUrls.set(bookId, pdfSource);
        }
        if (pendingPdfFileObj) {
            sessionPdfFiles.set(bookId, pendingPdfFileObj);
        }

        const newItem = {
            id: bookId,
            title,
            text,
            pdfUrl: pdfSource,
            pdfDataUrl: pendingPdfDataUrl || ""
        };

        if (!Array.isArray(state.customBooks)) state.customBooks = [];
        state.customBooks.push(newItem);

        pendingPdfObjectUrl = "";
        pendingPdfDataUrl = "";
        pendingPdfExtractedText = "";
        pendingPdfFileObj = null;
        state.readingMode = "books";
        saveState();

        if (titleInput) titleInput.value = "";
        if (textInput) textInput.value = "";
        if (fileNameEl) fileNameEl.textContent = "";
        if (fileInput) fileInput.value = "";
        setBookFormStatus("");

        const box = $("book-form-box");
        if (box) {
            box.classList.add("hidden");
            box.style.display = "none";
        }

        const list = getReadingCollection();
        const newIdx = Math.max(0, list.findIndex((x) => x.id === bookId));
        renderReading(newIdx);
    });

    $("prof-de")?.addEventListener("focus", () => { activeWritingTargetId = "prof-de"; });
    $("prof-de")?.addEventListener("input", () => {
        activeWritingTargetId = "prof-de";
        renderWritingDiagnostics();
    });

    $("write-editor")?.addEventListener("focus", () => { activeWritingTargetId = "write-editor"; });
    $("write-editor")?.addEventListener("input", () => {
        activeWritingTargetId = "write-editor";
        updateWritingCounter();
        renderWritingDiagnostics();
    });

    $("write-speak-btn")?.addEventListener("click", () => {
        const txt = ($("write-editor")?.value || "").trim();
        if (txt) speakGerman(txt, 1.1, state.readerVoiceGender);
    });
    $("write-clear-btn")?.addEventListener("click", () => {
        if ($("write-editor")) $("write-editor").value = "";
        updateWritingCounter();
        renderWritingDiagnostics();
    });

    $("prof-add-btn")?.addEventListener("click", async () => {
        let de = ($("prof-de")?.value || "").trim();
        let ar = ($("prof-ar")?.value || "").trim();
        if (!de && !ar) return;
        if (!ar && de) ar = (await translateTextApi(de, "de-to-ar")) || localQuickTranslate(de, "de-to-ar");
        if (!de && ar) de = (await translateTextApi(ar, "ar-to-de")) || localQuickTranslate(ar, "ar-to-de");

        state.profileSentences.push({ de, ar });
        saveState();
        if ($("prof-de")) $("prof-de").value = "";
        if ($("prof-ar")) $("prof-ar").value = "";
        renderWriting();
    });

    let verbInfoTimer = null;

    $("verb-infinitive-input")?.addEventListener("input", () => {
        clearTimeout(verbInfoTimer);
        verbInfoTimer = setTimeout(fillVerbInfoFromInput, 700);
    });

    $("verb-infinitive-input")?.addEventListener("blur", fillVerbInfoFromInput);

    $("verb-save-btn")?.addEventListener("click", async () => {
        const inf = ($("verb-infinitive-input")?.value || "").trim().toLowerCase();
        if (!inf) return;

        await fillVerbInfoFromInput();

        const type = $("verb-type-select")?.value || detectVerbType(inf);
        const meaning = ($("verb-meaning-input")?.value || "").trim();
        const existing = state.verbs.find(
            (v) => String(v.infinitive || "").toLowerCase() === inf
        );

        if (existing) {
            existing.type = type;
            if (meaning) existing.meaning = meaning;
            existing.forms = conjugateVerb(inf, type);
        } else {
            state.verbs.push({
                infinitive: inf,
                type,
                meaning,
                forms: conjugateVerb(inf, type)
            });
        }

        state.selectedVerbInfinitive = inf;
        saveState();
        if ($("verb-infinitive-input")) $("verb-infinitive-input").value = "";
        if ($("verb-meaning-input")) $("verb-meaning-input").value = "";
        renderVerbs();
    });
    const sendBtn = $("ai-send-btn");
    const inputEl = $("ai-text-input");
    const submit = () => {
        if (!inputEl) return;
        const v = inputEl.value;
        inputEl.value = "";
        sendCoachTurn(v);
    };
    sendBtn?.addEventListener("click", submit);
    inputEl?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            submit();
        }
    });

    $("ai-reset-btn")?.addEventListener("click", () => {
        state.messages = [];
        saveState();
        if ($("ai-chat-log")) $("ai-chat-log").innerHTML = "";

    });

    startCoachConversation();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if ($("ai-mic-btn") && SR) {
        const rec = new SR();
        rec.lang = "de-DE";
        rec.interimResults = false;
        rec.onresult = (ev) => {
            const t = ev.results?.[0]?.[0]?.transcript || "";
            if (t) {
                if (inputEl) inputEl.value = t;
                sendCoachTurn(t);
            }
        };
        $("ai-mic-btn").addEventListener("click", () => {
            try {
                rec.start();
                if ($("ai-status")) $("ai-status").textContent = "🎤 جاري الاستماع...";
            } catch (_) { }
        });
    }

    $("export-btn")?.addEventListener("click", () => {
        saveCurrentVersionToDrive();
    });

    $("import-input")?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result || "{}"));
                const restored = parsed?.state && typeof parsed.state === "object" ? parsed.state : parsed;
                if (restored.episodeExamPassed && typeof restored.episodeExamPassed === "object") {
                    state.episodeExamPassed = restored.episodeExamPassed;
                }
                if (Array.isArray(restored.chapterStories)) state.chapterStories = restored.chapterStories;
                if (restored.readingBookmarks && typeof restored.readingBookmarks === "object") {
                    state.readingBookmarks = restored.readingBookmarks;
                }
                if (restored.lastReadingPosition && typeof restored.lastReadingPosition === "object") {
                    state.lastReadingPosition = restored.lastReadingPosition;
                }
                if (restored.pageSavedWords && typeof restored.pageSavedWords === "object") {
                    state.pageSavedWords = restored.pageSavedWords;
                }
                if (restored.unlockedPagesAfterQuiz && typeof restored.unlockedPagesAfterQuiz === "object") {
                    state.unlockedPagesAfterQuiz = restored.unlockedPagesAfterQuiz;
                }
                if (typeof restored.highlightSavedWordsInPdf === "boolean") {
                    state.highlightSavedWordsInPdf = restored.highlightSavedWordsInPdf;
                }
                if (Array.isArray(restored.vault)) {
                    state.vault = restored.vault.map((item) => ({ ...item, meaning: resolveMeaning(item.word, item.meaning) }));
                }
                if (Array.isArray(restored.customBooks)) state.customBooks = restored.customBooks;
                if (Array.isArray(restored.profileSentences) && restored.profileSentences.length) {
                    state.profileSentences = restored.profileSentences;
                }
                if (Array.isArray(restored.verbs) && restored.verbs.length) state.verbs = restored.verbs;
                if (Array.isArray(restored.sentences) && restored.sentences.length) state.sentences = restored.sentences;
                if (typeof restored.currentEpisodeIdx === "number") state.currentEpisodeIdx = restored.currentEpisodeIdx;
                saveState();
                renderAll();
            } catch (_) { }
        };
        reader.readAsText(file);
    });

    $("theme-toggle")?.addEventListener("click", () => {
        state.darkMode = !state.darkMode;
        applyTheme();
        saveState();
    });
}

function renderAll() {
    ensureSentencesState();
    renderEpisode();
    renderReading();
    renderWriting();
    renderVerbs();
    renderVault();
    renderSentencesStore();
    renderDriveSnapshotsList();
    updateBadges();
    if (typeof renderHomeHeroStats === "function") renderHomeHeroStats();
}

function init() {
    loadState();
    ensureSentencesState();
    applyTheme();
    setupEvents();
    setupSentencesStore();
    setupGeminiSync();
    renderAll();
    showView("view-home");
    // ✅ Google Drive Sync (auto + manual)
    if (typeof setupGoogleDriveSync === "function") {
        setupGoogleDriveSync();
    }
}

document.addEventListener("DOMContentLoaded", init);
// ============================================================================
// [15] GOOGLE DRIVE SYNC (AUTO + MANUAL)
// ============================================================================
const GDRIVE_CLIENT_ID = "254844456324-mtf60m1d0ra7bug7602l1f3q8i9es4f4.apps.googleusercontent.com";
const GDRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
const GDRIVE_FILE_NAME = "deutsch-studio-sync.json";

let gdriveAccessToken = "";
let gdriveTokenExpiresAt = 0;
let gdriveTokenClient = null;
let gdriveFileIdCache = "";
let gdriveAutoSyncTimer = null;
let gdriveSyncInProgress = false;

function gdriveHasValidToken() {
    return Boolean(gdriveAccessToken) && Date.now() < (gdriveTokenExpiresAt - 30000);
}

function ensureGdriveTokenClient() {
    if (gdriveTokenClient) return gdriveTokenClient;
    if (!window.google?.accounts?.oauth2) return null;

    gdriveTokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: GDRIVE_CLIENT_ID,
        scope: GDRIVE_SCOPE,
        callback: () => { }
    });
    return gdriveTokenClient;
}

function requestGdriveToken() {
    return new Promise((resolve, reject) => {
        if (!window.google?.accounts?.oauth2) {
            reject(new Error("Google Identity not loaded yet"));
            return;
        }
        const client = ensureGdriveTokenClient();
        if (!client) {
            reject(new Error("Token client failed"));
            return;
        }
        client.callback = (resp) => {
            if (resp?.error) {
                reject(new Error(resp.error));
                return;
            }
            if (resp?.access_token) {
                gdriveAccessToken = resp.access_token;
                localStorage.setItem("deutsch_studio_gdrive_connected", "1");
                const expiresIn = Number(resp.expires_in || 3600);
                gdriveTokenExpiresAt = Date.now() + expiresIn * 1000;
                localStorage.setItem("deutsch_studio_gdrive_token", gdriveAccessToken);
                localStorage.setItem("deutsch_studio_gdrive_token_expires", String(gdriveTokenExpiresAt));
                resolve(gdriveAccessToken);
                return;
            }
            reject(new Error("No access token"));
        };
        const wasConnected = localStorage.getItem("deutsch_studio_gdrive_connected") === "1";
        client.requestAccessToken({ prompt: wasConnected ? "" : "consent" });
    });
}

async function ensureGdriveToken() {
    if (gdriveHasValidToken()) return gdriveAccessToken;
    const savedToken = localStorage.getItem("deutsch_studio_gdrive_token") || "";
    const savedExpires = Number(localStorage.getItem("deutsch_studio_gdrive_token_expires") || 0);
    if (savedToken && savedExpires > Date.now() + 60000) {
        gdriveAccessToken = savedToken;
        gdriveTokenExpiresAt = savedExpires;
        return gdriveAccessToken;
    }
    return await requestGdriveToken();
}
function setGdriveStatus(msg, isError = false) {
    const el = $("gdrive-cloud-status");
    if (el) {
        el.textContent = msg || "";
        el.style.color = isError ? "#fca5a5" : "#7dd3fc";
    }
}

async function findDriveSyncFileId() {
    if (gdriveFileIdCache) return gdriveFileIdCache;
    const token = await ensureGdriveToken();
    const q = encodeURIComponent(`name='${GDRIVE_FILE_NAME}' and trashed=false`);
    const url = `https://www.googleapis.com/drive/v3/files?q=${q}&spaces=drive&fields=files(id,name)&pageSize=1`;

    const resp = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
    });
    if (!resp.ok) return "";
    const data = await resp.json();
    const fileId = data?.files?.[0]?.id || "";
    if (fileId) gdriveFileIdCache = fileId;
    return fileId;
}

async function uploadToGoogleDrive(silent = false) {
    if (gdriveSyncInProgress) return false;
    gdriveSyncInProgress = true;
    try {
        if (!silent) setGdriveStatus("⏳ جاري الرفع إلى Google Drive...");
        const token = await ensureGdriveToken();
        const payload = createCleanBackupPayload();
        const bodyContent = JSON.stringify(payload, null, 2);
        const existingId = await findDriveSyncFileId();

        let fileId = existingId;

        if (!fileId) {
            const boundary = "-------deutsch-studio-boundary-" + Date.now();
            const metadata = {
                name: GDRIVE_FILE_NAME,
                mimeType: "application/json"
            };
            const multipartBody =
                `--${boundary}\r\n` +
                `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
                `${JSON.stringify(metadata)}\r\n` +
                `--${boundary}\r\n` +
                `Content-Type: application/json\r\n\r\n` +
                `${bodyContent}\r\n` +
                `--${boundary}--`;

            const uploadResp = await fetch(
                "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": `multipart/related; boundary=${boundary}`
                    },
                    body: multipartBody
                }
            );
            if (!uploadResp.ok) {
                const errText = await uploadResp.text().catch(() => "");
                throw new Error(`Upload failed: ${uploadResp.status} ${errText}`);
            }
            const uploadData = await uploadResp.json();
            fileId = uploadData?.id || "";
            if (fileId) gdriveFileIdCache = fileId;
        } else {
            const updateResp = await fetch(
                `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(fileId)}?uploadType=media`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: bodyContent
                }
            );
            if (!updateResp.ok) {
                const errText = await updateResp.text().catch(() => "");
                throw new Error(`Update failed: ${updateResp.status} ${errText}`);
            }
        }

        state.googleDriveConfig.lastSyncedAt = new Date().toLocaleString("ar-EG");
        saveState(true);
        if (!silent) setGdriveStatus(`✓ تمت المزامنة مع Google Drive (${state.googleDriveConfig.lastSyncedAt})`);
        return true;
    } catch (err) {
        if (!silent) setGdriveStatus(`✗ فشلت المزامنة: ${err.message || err}`, true);
        return false;
    } finally {
        gdriveSyncInProgress = false;
    }
}

async function downloadFromGoogleDrive() {
    if (gdriveSyncInProgress) return false;
    gdriveSyncInProgress = true;
    try {
        setGdriveStatus("⏳ جاري الاسترجاع من Google Drive...");
        const token = await ensureGdriveToken();
        const fileId = await findDriveSyncFileId();
        if (!fileId) {
            setGdriveStatus("⚠️ لا توجد نسخة محفوظة في Google Drive بعد.", true);
            return false;
        }

        const resp = await fetch(
            `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!resp.ok) {
            setGdriveStatus(`✗ فشل الاسترجاع (${resp.status})`, true);
            return false;
        }
        const parsed = await resp.json();
        const restored = parsed?.state && typeof parsed.state === "object" ? parsed.state : parsed;

        if (restored.episodeExamPassed && typeof restored.episodeExamPassed === "object") {
            state.episodeExamPassed = restored.episodeExamPassed;
        }
        if (Array.isArray(restored.chapterStories)) state.chapterStories = restored.chapterStories;
        if (restored.readingBookmarks && typeof restored.readingBookmarks === "object") {
            state.readingBookmarks = restored.readingBookmarks;
        }
        if (restored.lastReadingPosition && typeof restored.lastReadingPosition === "object") {
            state.lastReadingPosition = restored.lastReadingPosition;
        }
        if (restored.pageSavedWords && typeof restored.pageSavedWords === "object") {
            state.pageSavedWords = restored.pageSavedWords;
        }
        if (restored.unlockedPagesAfterQuiz && typeof restored.unlockedPagesAfterQuiz === "object") {
            state.unlockedPagesAfterQuiz = restored.unlockedPagesAfterQuiz;
        }
        if (typeof restored.highlightSavedWordsInPdf === "boolean") {
            state.highlightSavedWordsInPdf = restored.highlightSavedWordsInPdf;
        }
        if (Array.isArray(restored.vault)) {
            state.vault = restored.vault.map((item) => ({ ...item, meaning: resolveMeaning(item.word, item.meaning) }));
        }
        if (Array.isArray(restored.customBooks)) state.customBooks = restored.customBooks;
        if (Array.isArray(restored.profileSentences) && restored.profileSentences.length) {
            state.profileSentences = restored.profileSentences;
        }
        if (Array.isArray(restored.verbs) && restored.verbs.length) state.verbs = restored.verbs;
        if (Array.isArray(restored.sentences) && restored.sentences.length) state.sentences = restored.sentences;
        if (typeof restored.currentEpisodeIdx === "number") state.currentEpisodeIdx = restored.currentEpisodeIdx;
        if (restored.verbQuizProgress && typeof restored.verbQuizProgress === "object") {
            state.verbQuizProgress = { ...state.verbQuizProgress, ...restored.verbQuizProgress };
            ensureVerbQuizState();
        }

        // ✅ حقول جديدة (Session + SRS + Roadmap + Gamification + Episode Images)
        if (restored.sessionData && typeof restored.sessionData === "object") {
            sessionData = { ...defaultSessionData(), ...restored.sessionData };
            saveSessionData();
        }
        if (restored.srsData && typeof restored.srsData === "object") {
            srsData = { ...defaultSrsData(), ...restored.srsData };
            saveSrsData();
        }
        if (restored.roadmapData && typeof restored.roadmapData === "object") {
            roadmapData = { ...defaultRoadmapData(), ...restored.roadmapData };
            saveRoadmapData();
        }
        if (restored.gamificationData && typeof restored.gamificationData === "object") {
            gamificationData = { ...defaultGamificationData(), ...restored.gamificationData };
            saveGamificationData();
        }
        if (restored.episodeImagesData && typeof restored.episodeImagesData === "object") {
            episodeImagesData = restored.episodeImagesData;
            saveEpisodeImagesData();
        }

        saveState(true);
        renderAll();
        setGdriveStatus(`✓ تم الاسترجاع من Google Drive (${new Date().toLocaleString("ar-EG")})`);
        return true;
    } catch (err) {
        setGdriveStatus(`✗ فشل الاسترجاع: ${err.message || err}`, true);
        return false;
    } finally {
        gdriveSyncInProgress = false;
    }
}
function mergeQuizProgress(local, remote) {
    const result = { ...(local || {}) };
    result.mastered = { ...(remote?.mastered || {}), ...(local?.mastered || {}) };
    result.needsPractice = { ...(remote?.needsPractice || {}), ...(local?.needsPractice || {}) };
    result.stats = { ...(remote?.stats || {}) };
    Object.entries(local?.stats || {}).forEach(([key, stats]) => {
        const other = result.stats[key] || {};
        result.stats[key] = { ...other, ...stats };
        ["correct", "wrong", "stars", "attempts"].forEach((field) => {
            result.stats[key][field] = Math.max(Number(other[field] || 0), Number(stats?.[field] || 0));
        });
    });
    ["totalCorrect", "totalWrong", "bestStreak", "currentLevel"].forEach((field) => {
        result[field] = Math.max(Number(local?.[field] || 0), Number(remote?.[field] || 0));
    });
    return result;
}

function mergeArrayByKey(local, remote, keyFn) {
    const map = new Map();
    (Array.isArray(remote) ? remote : []).forEach((item) => map.set(keyFn(item), item));
    (Array.isArray(local) ? local : []).forEach((item) => map.set(keyFn(item), item));
    return Array.from(map.values());
}

function mergeDriveBackupIntoLocal(backup) {
    const remote = backup?.state && typeof backup.state === "object" ? backup.state : backup;
    if (!remote || typeof remote !== "object") return;
    state.vault = mergeArrayByKey(state.vault, remote.vault, (i) => String(i?.word || "").toLowerCase());
    state.verbs = mergeArrayByKey(state.verbs, remote.verbs, (i) => String(i?.infinitive || "").toLowerCase());
    state.profileSentences = mergeArrayByKey(state.profileSentences, remote.profileSentences, (i) => `${i?.de || ""}|${i?.ar || ""}`);
    state.sentences = mergeArrayByKey(state.sentences, remote.sentences, (i) => String(i?.id || i?.de || ""));
    state.customBooks = mergeArrayByKey(state.customBooks, remote.customBooks, (i) => String(i?.id || i?.title || ""));
    state.completedEpisodes = Array.from(new Set([...(remote.completedEpisodes || []), ...(state.completedEpisodes || [])]));
    state.episodeExamPassed = { ...(remote.episodeExamPassed || {}), ...(state.episodeExamPassed || {}) };
    state.readingBookmarks = { ...(remote.readingBookmarks || {}), ...(state.readingBookmarks || {}) };
    state.pageSavedWords = { ...(remote.pageSavedWords || {}), ...(state.pageSavedWords || {}) };
    state.unlockedPagesAfterQuiz = { ...(remote.unlockedPagesAfterQuiz || {}), ...(state.unlockedPagesAfterQuiz || {}) };
    state.verbQuizProgress = mergeQuizProgress(state.verbQuizProgress, remote.verbQuizProgress);
    if (remote.grammarProgress && typeof remote.grammarProgress === "object") {
        const local = state.grammarProgress || {};
        const merged = {
            completedRules: { ...(remote.grammarProgress.completedRules || {}), ...(local.completedRules || {}) },
            bestScores: { ...(remote.grammarProgress.bestScores || {}) },
            gatesPassed: { ...(remote.grammarProgress.gatesPassed || {}), ...(local.gatesPassed || {}) },
            gateBest: { ...(remote.grammarProgress.gateBest || {}) },
            mistakes: mergeArrayByKey(local.mistakes, remote.grammarProgress.mistakes, (i) => JSON.stringify(i))
        };
        Object.entries(local.bestScores || {}).forEach(([k, v]) => { merged.bestScores[k] = Math.max(Number(merged.bestScores[k] || 0), Number(v || 0)); });
        Object.entries(local.gateBest || {}).forEach(([k, v]) => { merged.gateBest[k] = Math.max(Number(merged.gateBest[k] || 0), Number(v || 0)); });
        state.grammarProgress = merged;
    }
    const remoteVaultProgress = remote.vaultQuizProgress || (() => {
        try { return JSON.parse(remote.localProgress?.["deutsch_studio_vault_quiz_v1"] || "null"); } catch (_) { return null; }
    })();
    if (remoteVaultProgress) {
        vaultQuizProgressCache = mergeQuizProgress(loadVaultQuizProgress(), remoteVaultProgress);
        localStorage.setItem("deutsch_studio_vault_quiz_v1", JSON.stringify(vaultQuizProgressCache));
    }
    if (remote.localProgress && typeof remote.localProgress === "object") {
        SYNC_LOCAL_PROGRESS_KEYS.forEach((key) => {
            if (key === "deutsch_studio_vault_quiz_v1") return;
            if (!localStorage.getItem(key) && typeof remote.localProgress[key] === "string") {
                localStorage.setItem(key, remote.localProgress[key]);
            }
        });
    }
    saveState(true);
}

function scheduleAutoSyncToDrive() {
    if (!localStorage.getItem("deutsch_studio_sync_password")) return;
    if (gdriveAutoSyncTimer) clearTimeout(gdriveAutoSyncTimer);
    localStorage.setItem("deutsch_studio_local_changed_at", new Date().toISOString());
    gdriveAutoSyncTimer = setTimeout(async () => {
        try {
            const backup = await serverDriveDownloadBackup().catch(() => null);
            const lastSynced = localStorage.getItem("deutsch_studio_last_synced_at") || "";
            if (backup?.savedAt && lastSynced && backup.savedAt > lastSynced) {
                mergeDriveBackupIntoLocal(backup);
                localStorage.setItem("deutsch_studio_last_synced_at", backup.savedAt);
                setGdriveStatus("✓ تم دمج تقدم الجهاز التاني، جاري رفع النسخة المدمجة...");
            }
            await serverDriveUpload(true);
        } catch (_) { }
    }, 4000);
}
function ensureGoogleDriveUI() {
    if ($("google-drive-panel")) return;

    const syncView = $("view-gemini-sync");
    if (!syncView) return;

    const panel = document.createElement("div");
    panel.id = "google-drive-panel";
    panel.style.cssText =
        "margin:16px 0;padding:14px;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:10px;";
    panel.innerHTML = `
    <strong style="font-size:15px;color:#38bdf8;">☁️ مزامنة تلقائية مع Google Drive (حماية البيانات)</strong>
    <div style="font-size:12px;color:#cbd5e1;">
      اربط حساب Google مرة واحدة، وبعدها كل حفظ يتم رفعه تلقائياً إلى Drive. لو فتحت التطبيق من جهاز تاني وسجلت الدخول، تقدر تسترجع بياناتك بضغطة زر.
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <button type="button" id="gdrive-connect-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(52,211,153,0.45);background:rgba(16,185,129,0.2);color:#a7f3d0;font-weight:700;cursor:pointer;">🔐 ربط Google Drive</button>
      <button type="button" id="gdrive-upload-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(56,189,248,0.45);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">⬆️ رفع الآن</button>
      <button type="button" id="gdrive-download-btn" style="padding:7px 14px;border-radius:9px;border:1px solid rgba(251,191,36,0.45);background:rgba(245,158,11,0.18);color:#fde68a;font-weight:700;cursor:pointer;">⬇️ استرجاع من Drive</button>
      <span id="gdrive-cloud-status" style="font-size:12px;color:#7dd3fc;"></span>
    </div>
  `;

    const gdrivePanel = $("gdrive-sync-panel");
    if (gdrivePanel) gdrivePanel.insertAdjacentElement("beforebegin", panel);
    else syncView.appendChild(panel);

    panel.querySelector("#gdrive-connect-btn")?.addEventListener("click", async () => {
        try {
            setGdriveStatus("✓ الربط الدائم شغال من السيرفر — جاري المزامنة...");
            await serverDriveUpload(false);
        } catch (err) {
            setGdriveStatus(`✗ تعذر الربط: ${err.message || err}`, true);
        }
    });

    panel.querySelector("#gdrive-upload-btn")?.addEventListener("click", async () => {
        try {
            await serverDriveUpload(false);
        } catch (err) {
            setGdriveStatus(`✗ فشل الرفع: ${err.message || err}`, true);
        }
    });

    panel.querySelector("#gdrive-download-btn")?.addEventListener("click", async () => {
        await downloadFromGoogleDrive();
    });
}
function getSyncPassword() {
    let pass = localStorage.getItem("deutsch_studio_sync_password") || "";
    if (!pass) {
        pass = window.prompt("ادخل كلمة سر المزامنة اللي حطيتها في Render") || "";
        if (pass) localStorage.setItem("deutsch_studio_sync_password", pass);
    }
    return pass;
}

async function serverDriveUpload(silent = false) {
    try {
        const pass = getSyncPassword();
        if (!pass) return false;
        const payload = createCleanBackupPayload();
        const resp = await fetch(`${API_BASE}/api/gdrive/upload`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-sync-password": pass },
            body: JSON.stringify(payload)
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data.ok) throw new Error(data.error || resp.status);
        localStorage.setItem("deutsch_studio_last_synced_at", payload.savedAt);
        setGdriveStatus(`✓ تمت المزامنة تلقائيًا (${new Date().toLocaleString("ar-EG")})`);
        return true;
    } catch (err) {
        setGdriveStatus(`✗ فشلت المزامنة: ${err.message || err}`, true);
        return false;
    }
}

async function serverDriveDownloadBackup() {
    const pass = getSyncPassword();
    if (!pass) return null;
    const resp = await fetch(`${API_BASE}/api/gdrive/download`, {
        headers: { "x-sync-password": pass }
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.ok) throw new Error(data.error || resp.status);
    return data.backup;
}

async function recallLatestFromDrive() {
    try {
        setGdriveStatus("⏳ جاري استدعاء آخر نسخة من Drive...");
        const backup = await serverDriveDownloadBackup();
        if (!backup) return;
        const lastSynced = localStorage.getItem("deutsch_studio_last_synced_at") || "";
        const localChanged = localStorage.getItem("deutsch_studio_local_changed_at") || "";
        if (localChanged && lastSynced && localChanged > lastSynced && backup.savedAt && backup.savedAt > lastSynced) {
            const ok = window.confirm("الجهاز ده فيه تغييرات لسه ما اترفعتش، ونسخة Drive أجدد. الاستدعاء هيستبدل تغييرات الجهاز. تكمل؟");
            if (!ok) { setGdriveStatus("تم إلغاء الاستدعاء."); return; }
        }
        const restored = backup?.state && typeof backup.state === "object" ? backup.state : backup;

        if (Array.isArray(restored.vault)) state.vault = restored.vault.map((item) => ({ ...item, meaning: resolveMeaning(item.word, item.meaning) }));
        if (Array.isArray(restored.verbs)) state.verbs = restored.verbs;
        if (Array.isArray(restored.profileSentences)) state.profileSentences = restored.profileSentences;
        if (Array.isArray(restored.sentences)) state.sentences = restored.sentences;
        if (Array.isArray(restored.customBooks)) state.customBooks = restored.customBooks;
        if (Array.isArray(restored.chapterStories)) state.chapterStories = restored.chapterStories;
        if (Array.isArray(restored.completedEpisodes)) state.completedEpisodes = restored.completedEpisodes;
        if (Array.isArray(restored.messages)) state.messages = restored.messages;
        if (restored.readingBookmarks) state.readingBookmarks = restored.readingBookmarks;
        if (restored.lastReadingPosition) state.lastReadingPosition = restored.lastReadingPosition;
        if (restored.pageSavedWords) state.pageSavedWords = restored.pageSavedWords;
        if (restored.unlockedPagesAfterQuiz) state.unlockedPagesAfterQuiz = restored.unlockedPagesAfterQuiz;
        if (restored.episodeExamPassed) state.episodeExamPassed = restored.episodeExamPassed;
        if (typeof restored.currentEpisodeIdx === "number") state.currentEpisodeIdx = restored.currentEpisodeIdx;
        if (typeof restored.readingMode === "string") state.readingMode = restored.readingMode;
        if (typeof restored.highlightSavedWordsInPdf === "boolean") state.highlightSavedWordsInPdf = restored.highlightSavedWordsInPdf;
        if (typeof restored.readerVoiceGender === "string") state.readerVoiceGender = restored.readerVoiceGender;
        if (typeof restored.readerSpeed === "number") state.readerSpeed = restored.readerSpeed;
        if (typeof restored.selectedVerbInfinitive === "string") state.selectedVerbInfinitive = restored.selectedVerbInfinitive;
        if (typeof restored.darkMode === "boolean") state.darkMode = restored.darkMode;
        if (typeof restored.quizIdx === "number") state.quizIdx = restored.quizIdx;
        if (typeof restored.quizCorrectCount === "number") state.quizCorrectCount = restored.quizCorrectCount;
        if (typeof restored.quizAnsweredCount === "number") state.quizAnsweredCount = restored.quizAnsweredCount;
        if (restored.verbQuizProgress && typeof restored.verbQuizProgress === "object") {
            state.verbQuizProgress = { ...state.verbQuizProgress, ...restored.verbQuizProgress };
            if (typeof ensureVerbQuizState === "function") ensureVerbQuizState();
        }
        if (restored.grammarProgress && typeof restored.grammarProgress === "object") state.grammarProgress = restored.grammarProgress;

        if (restored.localProgress && typeof restored.localProgress === "object") {
            SYNC_LOCAL_PROGRESS_KEYS.forEach((key) => {
                if (typeof restored.localProgress[key] === "string") {
                    localStorage.setItem(key, restored.localProgress[key]);
                }
            });
        }
        if (restored.vaultQuizProgress && typeof restored.vaultQuizProgress === "object") {
            localStorage.setItem("deutsch_studio_vault_quiz_v1", JSON.stringify(restored.vaultQuizProgress));
        }
        if (restored.sessionData && typeof saveSessionData === "function") { sessionData = { ...defaultSessionData(), ...restored.sessionData }; saveSessionData(); }
        if (restored.srsData && typeof saveSrsData === "function") { srsData = { ...defaultSrsData(), ...restored.srsData }; saveSrsData(); }
        if (restored.roadmapData && typeof saveRoadmapData === "function") { roadmapData = { ...defaultRoadmapData(), ...restored.roadmapData }; saveRoadmapData(); }
        if (restored.gamificationData && typeof saveGamificationData === "function") { gamificationData = { ...defaultGamificationData(), ...restored.gamificationData }; saveGamificationData(); }
        if (restored.episodeImagesData && typeof saveEpisodeImagesData === "function") { episodeImagesData = restored.episodeImagesData; saveEpisodeImagesData(); }

        vaultQuizProgressCache = null;
        customSessionsCache = null;
        activeVaultQuizSession = null;
        saveState(true);
        localStorage.setItem("deutsch_studio_last_synced_at", backup.savedAt || new Date().toISOString());
        localStorage.removeItem("deutsch_studio_local_changed_at");
        setGdriveStatus(`✓ تم استدعاء آخر نسخة من Drive (${new Date().toLocaleString("ar-EG")}) — جاري تحديث الصفحة...`);
        setTimeout(() => window.location.reload(), 800);
    } catch (err) {
        setGdriveStatus(`✗ فشل الاستدعاء: ${err.message || err}`, true);
    }
}
function ensureRecallButton() {
    if (document.getElementById("recall-latest-btn")) return;
    const btn = document.createElement("button");
    btn.id = "recall-latest-btn";
    btn.type = "button";
    btn.textContent = "⬇️ استدعاء آخر نسخة";
    btn.style.cssText = "position:fixed;top:10px;inset-inline-end:10px;z-index:9995;padding:7px 12px;border-radius:999px;border:1px solid rgba(251,191,36,0.55);background:rgba(15,23,42,0.92);color:#fde68a;font-weight:700;cursor:pointer;font-size:12px;";
    btn.addEventListener("click", recallLatestFromDrive);
    document.body.appendChild(btn);
}
function setupGoogleDriveSync() {
    ensureGoogleDriveUI();
    ensureRecallButton();
    if (typeof saveState === "function" && !saveState.__gdrivePatched) {
        const originalSaveState = saveState;
        const patched = function (...args) {
            const result = originalSaveState.apply(this, args);
            try { scheduleAutoSyncToDrive(); } catch (_) { }
            return result;
        };
        patched.__gdrivePatched = true;
        saveState = patched;
    }
    if (!window.__deutschStudioProgressSyncPatched) {
        window.__deutschStudioProgressSyncPatched = true;
        const progressKeys = new Set([...SYNC_LOCAL_PROGRESS_KEYS, STORAGE_KEY]);
        const originalSetItem = localStorage.setItem.bind(localStorage);
        const originalRemoveItem = localStorage.removeItem.bind(localStorage);
        localStorage.setItem = function (key, value) {
            originalSetItem(key, value);
            if (progressKeys.has(String(key))) {
                try { scheduleAutoSyncToDrive(); } catch (_) { }
            }
        };
        localStorage.removeItem = function (key) {
            originalRemoveItem(key);
            if (progressKeys.has(String(key))) {
                try { scheduleAutoSyncToDrive(); } catch (_) { }
            }
        };
    }
}
// ============================================================================
// [16-PART1] SESSION ENGINE + SRS + ROADMAP + GAMIFICATION (CONFIG + STORAGE)
// ============================================================================
const SESSION_STORAGE_KEY = "deutsch_studio_session_v1";
const SRS_STORAGE_KEY = "deutsch_studio_srs_v1";
const ROADMAP_STORAGE_KEY = "deutsch_studio_roadmap_v1";
const GAMIFICATION_STORAGE_KEY = "deutsch_studio_gamification_v1";
const EPISODE_IMAGES_STORAGE_KEY = "deutsch_studio_episode_images_v1";

const CEFR_LEVELS = [
    { id: "A0", name: "A0 — مبتدئ", short: "A0", color: "#94a3b8", icon: "🌱", requirements: { words: 300, verbs: 30, sentences: 30, episodes: 15 }, description: "أول خطوة — أساسيات اللغة والكلمات الأولى" },
    { id: "A1", name: "A1 — أساسي", short: "A1", color: "#38bdf8", icon: "📗", requirements: { words: 500, verbs: 50, sentences: 50, episodes: 15 }, description: "تقديم النفس، الحياة اليومية، التسوق، السفر" },
    { id: "A2", name: "A2 — متوسط", short: "A2", color: "#34d399", icon: "📘", requirements: { words: 1000, verbs: 80, sentences: 80, episodes: 15 }, description: "التعامل مع المواقف اليومية، العمل، الأسرة" },
    { id: "B1", name: "B1 — متقدم", short: "B1", color: "#fbbf24", icon: "📙", requirements: { words: 1500, verbs: 120, sentences: 100, episodes: 15 }, description: "التعبير عن الأفكار، العمل، الدراسة" },
    { id: "B2", name: "B2 — فوق المتقدم", short: "B2", color: "#a78bfa", icon: "📕", requirements: { words: 2000, verbs: 150, sentences: 120, episodes: 15 }, description: "الطلاقة، النقاشات، اللغة المهنية" }
];

const SRS_INTERVALS_MS = {
    new: 10 * 60 * 1000,
    learning: 24 * 60 * 60 * 1000,
    review1: 3 * 24 * 60 * 60 * 1000,
    review2: 7 * 24 * 60 * 60 * 1000,
    review3: 14 * 24 * 60 * 60 * 1000,
    review4: 30 * 24 * 60 * 60 * 1000,
    mastered: 90 * 24 * 60 * 60 * 1000
};

const SRS_STAGE_ORDER = ["new", "learning", "review1", "review2", "review3", "review4", "mastered"];

const BADGE_DEFINITIONS = [
    { id: "first_word", name: "أول كلمة", desc: "أول كلمة في الخزان", icon: "🌱", xp: 10, condition: (s) => s.vaultCount >= 1 },
    { id: "first_verb", name: "أول فعل", desc: "أول فعل في الأفعال", icon: "⚡", xp: 15, condition: (s) => s.verbsCount >= 1 },
    { id: "first_sentence", name: "أول جملة", desc: "أول جملة في المخزن", icon: "💬", xp: 15, condition: (s) => s.sentencesCount >= 1 },
    { id: "words_50", name: "50 كلمة", desc: "حفظ 50 كلمة", icon: "📚", xp: 50, condition: (s) => s.vaultCount >= 50 },
    { id: "words_100", name: "100 كلمة", desc: "حفظ 100 كلمة", icon: "📚", xp: 100, condition: (s) => s.vaultCount >= 100 },
    { id: "words_300", name: "300 كلمة", desc: "حفظ 300 كلمة (A0)", icon: "🏆", xp: 200, condition: (s) => s.vaultCount >= 300 },
    { id: "words_500", name: "500 كلمة", desc: "حفظ 500 كلمة (A1)", icon: "🏆", xp: 300, condition: (s) => s.vaultCount >= 500 },
    { id: "words_1000", name: "1000 كلمة", desc: "حفظ 1000 كلمة (A2)", icon: "👑", xp: 500, condition: (s) => s.vaultCount >= 1000 },
    { id: "verbs_10", name: "10 أفعال", desc: "حفظ 10 أفعال", icon: "⚡", xp: 30, condition: (s) => s.verbsCount >= 10 },
    { id: "verbs_30", name: "30 فعل", desc: "حفظ 30 فعل (A0)", icon: "⚡", xp: 100, condition: (s) => s.verbsCount >= 30 },
    { id: "verbs_50", name: "50 فعل", desc: "حفظ 50 فعل (A1)", icon: "⚡", xp: 150, condition: (s) => s.verbsCount >= 50 },
    { id: "streak_3", name: "3 أيام متواصلة", desc: "3 أيام دراسة متواصلة", icon: "🔥", xp: 30, condition: (s) => s.streak >= 3 },
    { id: "streak_7", name: "أسبوع كامل", desc: "7 أيام دراسة متواصلة", icon: "🔥", xp: 70, condition: (s) => s.streak >= 7 },
    { id: "streak_30", name: "شهر كامل", desc: "30 يوم دراسة متواصلة", icon: "🔥", xp: 300, condition: (s) => s.streak >= 30 },
    { id: "quiz_first", name: "أول اختبار", desc: "أول اختبار ناجح", icon: "🎯", xp: 20, condition: (s) => s.totalQuizzes >= 1 },
    { id: "quiz_10", name: "10 اختبارات", desc: "10 اختبارات ناجحة", icon: "🎯", xp: 100, condition: (s) => s.totalQuizzes >= 10 },
    { id: "perfect_10", name: "10 إجابات صحيحة", desc: "10 إجابات صحيحة متتالية", icon: "💯", xp: 50, condition: (s) => s.bestStreak >= 10 },
    { id: "level_A1", name: "A1", desc: "انتقلت لمستوى A1", icon: "🎓", xp: 200, condition: (s) => s.currentLevelIndex >= 1 },
    { id: "level_A2", name: "A2", desc: "انتقلت لمستوى A2", icon: "🎓", xp: 400, condition: (s) => s.currentLevelIndex >= 2 },
    { id: "level_B1", name: "B1", desc: "انتقلت لمستوى B1", icon: "🎓", xp: 600, condition: (s) => s.currentLevelIndex >= 3 }
];

let sessionData = null;
let srsData = null;
let roadmapData = null;
let gamificationData = null;
let episodeImagesData = null;
let activeSessionTest = null;
let sessionsCache = null;
let customSessionsCache = null;
let currentSessionState = null;

function getSessionTodayKey() {
    return new Date().toISOString().split("T")[0];
}

function defaultSessionData() {
    return {
        currentDate: getSessionTodayKey(),
        sessionsToday: 0,
        maxSessionsPerDay: 2,
        sessionsHistory: [],
        lockedSession: false,
        pendingTest: null,
        previousSessionsQueue: {}
    };
}

function defaultSrsData() { return { items: {}, totalReviews: 0, totalCorrect: 0, totalWrong: 0, lastReviewDate: "" }; }
function defaultRoadmapData() { return { currentLevelIndex: 0, levelTestsPassed: {}, levelHistory: [], lastUpdated: new Date().toISOString() }; }
function defaultGamificationData() { return { xp: 0, level: 1, levelName: "مبتدئ", streak: 0, longestStreak: 0, lastActivityDate: "", badges: {}, totalQuizzes: 0, bestStreak: 0 }; }
function defaultEpisodeImagesData() { return {}; }

function loadSessionData() {
    if (sessionData) return sessionData;
    try {
        const raw = localStorage.getItem(SESSION_STORAGE_KEY);
        sessionData = raw ? { ...defaultSessionData(), ...JSON.parse(raw) } : defaultSessionData();
        if (sessionData.currentDate !== getSessionTodayKey()) {
            sessionData.currentDate = getSessionTodayKey();
            sessionData.sessionsToday = 0;
            saveSessionData();
        }
    } catch (_) { sessionData = defaultSessionData(); }
    return sessionData;
}
function saveSessionData() { try { localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData)); } catch (_) { } }

function loadSrsData() {
    if (srsData) return srsData;
    try { const raw = localStorage.getItem(SRS_STORAGE_KEY); srsData = raw ? { ...defaultSrsData(), ...JSON.parse(raw) } : defaultSrsData(); } catch (_) { srsData = defaultSrsData(); }
    return srsData;
}
function saveSrsData() { try { localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(srsData)); } catch (_) { } }

function loadRoadmapData() {
    if (roadmapData) return roadmapData;
    try { const raw = localStorage.getItem(ROADMAP_STORAGE_KEY); roadmapData = raw ? { ...defaultRoadmapData(), ...JSON.parse(raw) } : defaultRoadmapData(); } catch (_) { roadmapData = defaultRoadmapData(); }
    return roadmapData;
}
function saveRoadmapData() { try { localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(roadmapData)); } catch (_) { } }

function loadGamificationData() {
    if (gamificationData) return gamificationData;
    try { const raw = localStorage.getItem(GAMIFICATION_STORAGE_KEY); gamificationData = raw ? { ...defaultGamificationData(), ...JSON.parse(raw) } : defaultGamificationData(); } catch (_) { gamificationData = defaultGamificationData(); }
    return gamificationData;
}
function saveGamificationData() { try { localStorage.setItem(GAMIFICATION_STORAGE_KEY, JSON.stringify(gamificationData)); } catch (_) { } }

function loadEpisodeImagesData() {
    if (episodeImagesData) return episodeImagesData;
    try { const raw = localStorage.getItem(EPISODE_IMAGES_STORAGE_KEY); episodeImagesData = raw ? JSON.parse(raw) : defaultEpisodeImagesData(); } catch (_) { episodeImagesData = defaultEpisodeImagesData(); }
    return episodeImagesData;
}
function saveEpisodeImagesData() { try { localStorage.setItem(EPISODE_IMAGES_STORAGE_KEY, JSON.stringify(episodeImagesData)); } catch (_) { } }

// ✅ تحميل sessions.json (رسمية)
async function loadSessionsData() {
    if (sessionsCache && Array.isArray(sessionsCache) && sessionsCache.length) return sessionsCache;
    try {
        const resp = await fetch("./sessions.json", { cache: "no-store" });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        sessionsCache = Array.isArray(data?.sessions) ? data.sessions : [];
        return sessionsCache;
    } catch (err) {
        console.warn("[Session] فشل تحميل sessions.json:", err);
        sessionsCache = [];
        return [];
    }
}

// ✅ تحميل جلسات localStorage (مخصصة)
function loadCustomSessions() {
    if (customSessionsCache) return customSessionsCache;
    try {
        const raw = localStorage.getItem("deutsch_studio_custom_sessions_v1");
        const parsed = raw ? JSON.parse(raw) : [];
        customSessionsCache = Array.isArray(parsed) ? parsed : [];
    } catch (_) { customSessionsCache = []; }
    return customSessionsCache;
}

function saveCustomSessions(list) {
    customSessionsCache = Array.isArray(list) ? list : [];
    try { localStorage.setItem("deutsch_studio_custom_sessions_v1", JSON.stringify(customSessionsCache)); } catch (_) { }
}

async function loadAllSessions() {
    const official = await loadSessionsData();
    const custom = loadCustomSessions();
    const all = [...official, ...custom];
    // ✅ ترتيب حسب order (لو موجود) — الافتراضي: 0
    all.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
    return all;
} function getCurrentCefrLevel() {
    const data = loadRoadmapData();
    return CEFR_LEVELS[Math.min(data.currentLevelIndex, CEFR_LEVELS.length - 1)];
}

function getLevelProgress() {
    const data = loadRoadmapData();
    const level = getCurrentCefrLevel();
    const req = level.requirements;
    const current = { words: (state.vault || []).length, verbs: (state.verbs || []).length, sentences: (state.sentences || []).length, episodes: (state.completedEpisodes || []).length };
    const progress = {};
    Object.keys(req).forEach((k) => {
        progress[k] = { current: current[k] || 0, required: req[k], percent: Math.min(100, Math.round(((current[k] || 0) / req[k]) * 100)) };
    });
    const allComplete = Object.keys(req).every((k) => (current[k] || 0) >= req[k]);
    return { level, progress, allComplete, current };
}

function getAutoSessionCounts() {
    const { level, current } = getLevelProgress();
    const wordsRemaining = Math.max(0, level.requirements.words - (current.words || 0));
    const verbsRemaining = Math.max(0, level.requirements.verbs - (current.verbs || 0));
    const sentencesRemaining = Math.max(0, level.requirements.sentences - (current.sentences || 0));
    const sessionsRemaining = Math.max(1, Math.ceil(wordsRemaining / 20));
    const wordsPerSession = Math.max(5, Math.min(20, Math.ceil(wordsRemaining / sessionsRemaining)));
    const verbsPerSession = Math.max(2, Math.min(8, Math.ceil(verbsRemaining / sessionsRemaining)));
    const sentencesPerSession = Math.max(1, Math.min(5, Math.ceil(sentencesRemaining / sessionsRemaining)));
    const dialogueLines = Math.max(12, Math.min(30, wordsPerSession + 4));

    return {
        level: level.id,
        levelName: level.name,
        requirements: level.requirements,
        wordsRemaining,
        verbsRemaining,
        sentencesRemaining,
        sessionsRemaining,
        wordsPerSession,
        verbsPerSession,
        sentencesPerSession,
        dialogueLines,
        currentWords: current.words || 0,
        currentVerbs: current.verbs || 0,
        currentSentences: current.sentences || 0
    };
}

function addToSrs(itemType, key, title) {
    const data = loadSrsData();
    const fullKey = `${itemType}:${key}`;
    if (!data.items[fullKey]) {
        data.items[fullKey] = { type: itemType, key, title: title || key, stage: "new", nextReview: Date.now() + SRS_INTERVALS_MS.new, addedAt: Date.now(), lastReview: 0, correctCount: 0, wrongCount: 0 };
        saveSrsData();
    }
}

function advanceSrsAfterAnswer(itemType, key, isCorrect) {
    const data = loadSrsData();
    const fullKey = `${itemType}:${key}`;
    const item = data.items[fullKey];
    if (!item) return;
    item.lastReview = Date.now();
    if (isCorrect) {
        const idx = SRS_STAGE_ORDER.indexOf(item.stage);
        const nextStage = SRS_STAGE_ORDER[Math.min(idx + 1, SRS_STAGE_ORDER.length - 1)];
        item.stage = nextStage;
        item.correctCount += 1;
        item.nextReview = Date.now() + (SRS_INTERVALS_MS[nextStage] || SRS_INTERVALS_MS.mastered);
        data.totalCorrect += 1;
    } else {
        item.stage = "new";
        item.wrongCount += 1;
        item.nextReview = Date.now() + SRS_INTERVALS_MS.new;
        data.totalWrong += 1;
    }
    data.totalReviews += 1;
    saveSrsData();
}

function getDueSrsItems() {
    const data = loadSrsData();
    const now = Date.now();
    return Object.values(data.items || {}).filter((i) => i.nextReview <= now && i.stage !== "mastered");
}

function getSrsStats() {
    const data = loadSrsData();
    const items = Object.values(data.items || {});
    const due = items.filter((i) => i.nextReview <= Date.now() && i.stage !== "mastered");
    const mastered = items.filter((i) => i.stage === "mastered");
    const learning = items.filter((i) => i.stage !== "mastered" && i.stage !== "new");
    return { total: items.length, due: due.length, mastered: mastered.length, learning: learning.length, newItems: items.filter((i) => i.stage === "new").length };
}

function awardXp(amount) {
    const data = loadGamificationData();
    data.xp += amount;
    const levelThresholds = [0, 100, 300, 700, 1500, 3000, 6000, 12000, 25000, 50000];
    let newLevel = 1;
    for (let i = 0; i < levelThresholds.length; i += 1) { if (data.xp >= levelThresholds[i]) newLevel = i + 1; }
    if (newLevel > data.level) {
        data.level = newLevel;
        const names = ["مبتدئ", "متعلم", "مجتهد", "نشيط", "محترف", "خبير", "أسطورة", "بطل", "نخبة", "أسطورة"];
        data.levelName = names[Math.min(newLevel - 1, names.length - 1)];
    }
    saveGamificationData();
    return data.xp;
}

function updateStreak() {
    const data = loadGamificationData();
    const today = getSessionTodayKey();
    if (data.lastActivityDate === today) return data.streak;
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    if (data.lastActivityDate === yesterday) data.streak += 1;
    else if (data.lastActivityDate !== today) data.streak = 1;
    data.lastActivityDate = today;
    if (data.streak > data.longestStreak) data.longestStreak = data.streak;
    if (data.streak > data.bestStreak) data.bestStreak = data.streak;
    saveGamificationData();
    return data.streak;
}

function checkAndAwardBadges() {
    const data = loadGamificationData();
    const stats = {
        vaultCount: (state.vault || []).length,
        verbsCount: (state.verbs || []).length,
        sentencesCount: (state.sentences || []).length,
        streak: data.streak,
        totalQuizzes: data.totalQuizzes,
        bestStreak: data.bestStreak,
        currentLevelIndex: loadRoadmapData().currentLevelIndex || 0
    };
    BADGE_DEFINITIONS.forEach((badge) => {
        if (data.badges[badge.id]) return;
        try { if (badge.condition(stats)) { data.badges[badge.id] = { id: badge.id, name: badge.name, icon: badge.icon, unlockedAt: Date.now() }; data.xp += badge.xp; } } catch (_) { }
    });
    saveGamificationData();
}

// === EPISODE IMAGES ===
async function ensureEpisodeImage(episode) {
    if (!episode) return "";
    const images = loadEpisodeImagesData();
    const key = `ep-${episode.id}`;
    if (images[key] && images[key].dataUrl) return images[key].dataUrl;
    try {
        if ($("ep-scene-visual")) $("ep-scene-visual").innerHTML = `<div style="padding:14px;color:#bae6fd;font-size:13px;">🎨 جاري توليد صورة المشهد لأول مرة...</div>`;
        const resp = await fetch(`${API_BASE}/api/generate-scene-image`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scenePrompt: episode.scenePrompt || "", episodeTitle: episode.title || "", episodeContext: episode.context || "" }) });
        if (resp.ok) {
            const data = await resp.json();
            if (data?.imageDataUrl) {
                images[key] = { dataUrl: data.imageDataUrl, generatedAt: Date.now(), source: "ai" };
                saveEpisodeImagesData();
                return data.imageDataUrl;
            }
        }
    } catch (_) { }
    return "";
}

async function regenerateEpisodeImage(episode) {
    if (!episode) return "";
    const images = loadEpisodeImagesData();
    const key = `ep-${episode.id}`;
    if ($("ep-scene-visual")) $("ep-scene-visual").innerHTML = `<div style="padding:14px;color:#bae6fd;font-size:13px;">🎨 جاري توليد صورة جديدة...</div>`;
    try {
        const resp = await fetch(`${API_BASE}/api/generate-scene-image`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scenePrompt: episode.scenePrompt || "", episodeTitle: episode.title || "", episodeContext: episode.context || "" }) });
        if (resp.ok) {
            const data = await resp.json();
            if (data?.imageDataUrl) {
                images[key] = { dataUrl: data.imageDataUrl, generatedAt: Date.now(), source: "ai" };
                saveEpisodeImagesData();
                return data.imageDataUrl;
            }
        }
    } catch (_) { }
    return "";
}

function setupEpisodeImageUpload() {
    const input = $("ep-scene-upload-input");
    if (!input) return;
    input.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const ep = EPISODES[state.currentEpisodeIdx] || EPISODES[0];
        const key = `ep-${ep.id}`;
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result || "");
            if (!dataUrl) return;
            const images = loadEpisodeImagesData();
            images[key] = { dataUrl, generatedAt: Date.now(), source: "upload" };
            saveEpisodeImagesData();
            renderEpisodeImageBox(ep, dataUrl);
        };
        reader.readAsDataURL(file);
    });
}

function renderEpisodeImageBox(episode, dataUrl) {
    const box = $("ep-scene-visual");
    if (!box) return;
    if (!dataUrl) {
        box.innerHTML = `<div style="padding:14px;color:#94a3b8;font-size:13px;text-align:center;">🖼️ لا توجد صورة للمشهد — اضغط "🎨 صورة جديدة" لتوليد واحدة</div>`;
        return;
    }
    box.innerHTML = `<img src="${dataUrl}" alt="Scene" style="width:100%;height:auto;display:block;border-radius:10px;" />`;
}

function appendSessionSequentially(newSession) {
    const currentCustom = typeof loadCustomSessions === "function" ? loadCustomSessions() : [];
    const list = Array.isArray(currentCustom) ? [...currentCustom] : [];

    const baseId = newSession?.id || `session-${Date.now()}`;
    const idTaken = list.some((s) => s && s.id === baseId);

    const sessionToSave = {
        ...newSession,
        id: idTaken ? `${baseId}-${list.length + 1}` : baseId,
        seq: list.length + 1,
        savedAt: new Date().toISOString()
    };

    list.push(sessionToSave);

    if (typeof saveCustomSessions === "function") {
        saveCustomSessions(list);
    }
    if (typeof sessionsCache !== "undefined") {
        sessionsCache = null;
    }
    if (typeof saveState === "function") {
        saveState(true);
    }
    if (typeof renderSessionsList === "function") {
        renderSessionsList();
    }

    return sessionToSave;
}

// ============================================================================
// [16-PART2] SESSION ENGINE — FLOW + DIALOGUE + WORDS + VERBS + SENTENCES + TEST
// ============================================================================

// ✅ حفظ/تحميل تقدم الجلسة
function saveCurrentSessionState() {
    try {
        if (currentSessionState) {
            localStorage.setItem("deutsch_studio_session_state_v1", JSON.stringify(currentSessionState));
        } else {
            localStorage.removeItem("deutsch_studio_session_state_v1");
        }
    } catch (_) { }
}

function loadCurrentSessionState() {
    try {
        const raw = localStorage.getItem("deutsch_studio_session_state_v1");
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.content && Array.isArray(parsed.completedSteps)) {
            return parsed;
        }
    } catch (_) { }
    return null;
}

function clearCurrentSessionState() {
    try { localStorage.removeItem("deutsch_studio_session_state_v1"); } catch (_) { }
}

// ✅ حفظ/تحميل تقدم الاختبار
function saveActiveSessionTest() {
    try {
        if (activeSessionTest) {
            localStorage.setItem("deutsch_studio_active_test_v1", JSON.stringify(activeSessionTest));
        } else {
            localStorage.removeItem("deutsch_studio_active_test_v1");
        }
    } catch (_) { }
}

function loadActiveSessionTest() {
    try {
        const raw = localStorage.getItem("deutsch_studio_active_test_v1");
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length) {
            return parsed;
        }
    } catch (_) { }
    return null;
}

function clearActiveSessionTest() {
    try { localStorage.removeItem("deutsch_studio_active_test_v1"); } catch (_) { }
}

async function getOrCreateCurrentSession() {
    const data = loadSessionData();
    if (data.sessionsToday >= data.maxSessionsPerDay) return null;
    if (currentSessionState) return currentSessionState;

    const saved = loadCurrentSessionState();
    if (saved && saved.content) {
        currentSessionState = saved;
        return currentSessionState;
    }

    const sessionsList = await loadAllSessions();
    if (!sessionsList || !sessionsList.length) return null;

    // ✅ الترتيب بناءً على عدد الجلسات المكتملة (مش اليوم)
    const completedCount = Array.isArray(data.sessionsHistory) ? data.sessionsHistory.length : 0;
    const sessionIndex = Math.max(0, completedCount);
    const content = sessionsList[Math.min(sessionIndex, sessionsList.length - 1)] || sessionsList[0];

    if (!content) return null;

    currentSessionState = {
        sessionNumber: completedCount + 1,
        sessionIndex,
        content, // ✅ دي اللي كانت بتعمل الخطأ لأنها مش موجودة
        currentStep: "scene",
        completedSteps: [],
        skippedItems: [],
        exercises: null,
        startedAt: Date.now(),
        finishedAt: null
    };
    saveCurrentSessionState();
    return currentSessionState;
}
function renderSessionView() {
    const wrap = $("session-view-wrap");
    if (!wrap) return;

    const data = loadSessionData();
    if (data.sessionsToday >= data.maxSessionsPerDay) {
        wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(251,191,36,0.4);text-align:center;"><div style="font-size:36px;margin-bottom:8px;">✅</div><strong style="color:#fbbf24;font-size:16px;">خلصت جلسات النهاردة!</strong><p style="color:#94a3b8;font-size:13px;margin:8px 0 0;">الحد الأقصى ${data.maxSessionsPerDay} جلسات في اليوم. بكرة جلسة جديدة تانية.</p></div>`;
        return;
    }

    if (data.pendingTest) {
        wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(248,113,113,0.5);text-align:center;"><div style="font-size:36px;margin-bottom:8px;">🔒</div><strong style="color:#fca5a5;font-size:16px;">لازم تخلص اختبار الجلسة السابقة!</strong><p style="color:#94a3b8;font-size:13px;margin:8px 0 12px;">مش هينفع تبدأ جلسة جديدة إلا لما تجاوز اختبار اللي فاتت بنسبة 100%.</p><button type="button" id="session-resume-test-btn" style="padding:9px 18px;border-radius:10px;border:none;background:linear-gradient(135deg,#f87171,#fbbf24);color:#020617;font-weight:800;cursor:pointer;">▶️ ابدأ الاختبار الآن</button></div>`;
        wrap.querySelector("#session-resume-test-btn")?.addEventListener("click", () => startSessionTest(data.pendingTest));
        return;
    }

    wrap.innerHTML = `<div style="padding:24px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.3);text-align:center;color:#bae6fd;font-size:13px;">⏳ جاري تحميل الجلسة...</div>`;

    getOrCreateCurrentSession().then((session) => {
        if (!session) {
            wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(248,113,113,0.4);text-align:center;"><strong style="color:#fca5a5;">⚠️ فشل تحميل بيانات الجلسة</strong><p style="color:#cbd5e1;font-size:12px;margin-top:8px;">تأكد إن ملف sessions.json موجود في نفس مجلد index.html</p></div>`;
            return;
        }
        if (!session.currentStep) session.currentStep = "scene";
        renderSessionStep(session.currentStep);
    });
}

function renderSessionStep(step) {
    if (step === "scene") return renderSessionScene();
    if (step === "dialogue") return renderSessionDialogue();
    if (step === "words") return renderSessionWords();
    if (step === "verbs") return renderSessionVerbs();
    if (step === "sentences") return renderSessionSentences();
    if (step === "exercises") return renderSessionExercises();
    if (step === "finish") return renderSessionFinish();
}

function renderSessionHeader(stepNum, stepTitle, stepSubtitle) {
    const s = currentSessionState;
    return `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <strong style="color:#38bdf8;font-size:15px;">🎯 جلسة #${s.sessionNumber} — ${stepNum} / 8: ${stepTitle}</strong>
      <span style="font-size:12px;color:#94a3b8;">${stepSubtitle || ""}</span>
    </div>
    <div style="height:6px;border-radius:999px;background:rgba(30,41,59,0.9);overflow:hidden;margin-bottom:12px;">
      <div style="height:100%;width:${(stepNum / 8) * 100}%;background:linear-gradient(90deg,#38bdf8,#34d399);transition:width 0.3s;"></div>
    </div>`;
}

// ✅ ألوان المتحدثين
const SPEAKER_COLOR_PALETTE = ["#38bdf8", "#34d399", "#fbbf24", "#f472b6", "#a78bfa", "#f87171", "#22d3ee", "#facc15"];

function getSpeakerColor(speakerName) {
    const name = String(speakerName || "").trim();
    if (!name) return { color: "#c4b5fd", bg: "rgba(196,181,253,0.08)" };
    if (/أحمد|ahmed/i.test(name)) return { color: "#34d399", bg: "rgba(52,211,153,0.12)" };
    if (/موظف الجوازات|passport|beamte|polizei/i.test(name)) return { color: "#38bdf8", bg: "rgba(56,189,248,0.12)" };
    if (/لوكاس|lukas/i.test(name)) return { color: "#fbbf24", bg: "rgba(251,191,36,0.12)" };
    if (/المدير|chef|manager/i.test(name)) return { color: "#a78bfa", bg: "rgba(167,139,250,0.12)" };
    let hash = 0;
    for (let i = 0; i < name.length; i += 1) hash = ((hash << 5) - hash) + name.charCodeAt(i);
    const idx = Math.abs(hash) % SPEAKER_COLOR_PALETTE.length;
    const color = SPEAKER_COLOR_PALETTE[idx];
    return { color, bg: color + "20" };
}

// ✅ Fallback SVG
function buildFallbackSceneSvg(title, description) {
    const safeTitle = String(title || "مشهد الجلسة").replace(/[<>&"]/g, "");
    const safeDesc = String(description || "").slice(0, 110).replace(/[<>&"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="360" viewBox="0 0 900 360">
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
      <rect width="900" height="360" rx="20" fill="url(#bg)"/>
      <circle cx="740" cy="80" r="120" fill="#38bdf8" fill-opacity="0.14"/>
      <circle cx="150" cy="300" r="150" fill="#22c55e" fill-opacity="0.12"/>
      <text x="450" y="145" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="30" font-weight="bold">${safeTitle}</text>
      <text x="450" y="195" text-anchor="middle" fill="#bae6fd" font-family="sans-serif" font-size="18">${safeDesc}</text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

async function generateSceneImageSafe(scenePrompt, title, description) {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000);
        const resp = await fetch(`${API_BASE}/api/generate-scene-image`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scenePrompt: scenePrompt || "", episodeTitle: title || "", episodeContext: description || "" }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (resp.ok) {
            const data = await resp.json();
            if (data?.imageDataUrl && !data.fallback) return { dataUrl: data.imageDataUrl, source: data.source || "ai" };
            if (data?.imageDataUrl) return { dataUrl: data.imageDataUrl, source: data.source || "svg" };
        }
    } catch (_) { }
    return { dataUrl: buildFallbackSceneSvg(title, description), source: "svg" };
}

// ✅ Step 1: Scene
async function renderSessionScene() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    const scene = s.content.scene || {};
    const imgKey = `session-${s.sessionIndex}-scene`;
    const images = loadEpisodeImagesData();
    let imgUrl = images[imgKey]?.dataUrl || "";

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);">
      ${renderSessionHeader(1, "المشهد", "القصة + الصورة")}
      <div id="session-scene-img-box" style="width:100%;min-height:180px;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.25);background:#020617;margin-bottom:12px;display:flex;align-items:center;justify-content:center;">
        ${imgUrl ? `<img src="${imgUrl}" style="width:100%;height:auto;display:block;" />` : `<div style="padding:24px;color:#94a3b8;font-size:13px;">🎨 جاري توليد صورة المشهد...</div>`}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" id="session-scene-regenerate-btn" style="padding:6px 12px;border-radius:9px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;font-size:12px;">🎨 صورة جديدة</button>
        <label style="padding:6px 12px;border-radius:9px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.18);color:#a7f3d0;font-weight:700;cursor:pointer;font-size:12px;">📤 رفع صورة<input type="file" id="session-scene-upload-input" accept="image/*" style="display:none;" /></label>
      </div>
      <div style="padding:14px;border-radius:12px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);">
        <h3 style="margin:0 0 10px;color:#38bdf8;">📍 ${escapeHtml(scene.title || s.content.title || "")}</h3>
        <p style="color:#cbd5e1;line-height:1.8;margin:0;">${escapeHtml(scene.description || s.content.storyContext || "")}</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:12px;">
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">📚 كلمات</div><div style="font-size:16px;font-weight:800;color:#38bdf8;">${(s.content.words || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">⚡ أفعال</div><div style="font-size:16px;font-weight:800;color:#fbbf24;">${(s.content.verbs || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">💬 جمل</div><div style="font-size:16px;font-weight:800;color:#34d399;">${(s.content.sentences || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">⏱️ الوقت</div><div style="font-size:16px;font-weight:800;color:#a78bfa;">30-45 د</div></div>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">التالي: الحوار →</button>
      </div>
    </div>`;

    if (!imgUrl && scene.scenePrompt) {
        const result = await generateSceneImageSafe(scene.scenePrompt, scene.title || s.content.title, scene.description || s.content.storyContext);
        if (result?.dataUrl) {
            images[imgKey] = { dataUrl: result.dataUrl, generatedAt: Date.now(), source: result.source };
            saveEpisodeImagesData();
            const box = $("session-scene-img-box");
            if (box) box.innerHTML = `<img src="${result.dataUrl}" style="width:100%;height:auto;display:block;" />`;
        }
    }

    wrap.querySelector("#session-scene-regenerate-btn")?.addEventListener("click", async () => {
        const box = $("session-scene-img-box");
        if (box) box.innerHTML = `<div style="padding:24px;color:#bae6fd;font-size:13px;">🎨 جاري توليد صورة جديدة...</div>`;
        const result = await generateSceneImageSafe(scene.scenePrompt, scene.title || s.content.title, scene.description || s.content.storyContext);
        if (result?.dataUrl) {
            images[imgKey] = { dataUrl: result.dataUrl, generatedAt: Date.now(), source: result.source };
            saveEpisodeImagesData();
            if (box) box.innerHTML = `<img src="${result.dataUrl}" style="width:100%;height:auto;display:block;" />`;
        }
    });

    wrap.querySelector("#session-scene-upload-input")?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result || "");
            if (!dataUrl) return;
            images[imgKey] = { dataUrl, generatedAt: Date.now(), source: "upload" };
            saveEpisodeImagesData();
            const box = $("session-scene-img-box");
            if (box) box.innerHTML = `<img src="${dataUrl}" style="width:100%;height:auto;display:block;" />`;
        };
        reader.readAsDataURL(file);
    });

    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("scene"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

// ✅ Step 2: Dialogue — كل سطر في كارت منفصل (بدون سكرول)
function renderSessionDialogue() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    const items = s.content.dialogue || [];

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(167,139,250,0.35);">
      ${renderSessionHeader(2, "الحوار", "اقرأ + اسمع + احفظ الكلمات")}
      <div style="margin-bottom:10px;padding:8px 12px;border-radius:10px;background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.3);font-size:12px;color:#bae6fd;">
        💡 <strong>مرر الماوس</strong> على أي كلمة لرؤية ترجمتها — <strong>اضغط</strong> عليها لحفظها.
      </div>
            <div id="session-dialogue-list" style="display:flex;flex-direction:column;gap:10px;max-height:70vh;overflow-y:auto;padding-right:4px;">
        ${items.map((line, idx) => {
        const sp = getSpeakerColor(line.speaker);
        return `
          <div style="padding:10px 12px;border-radius:10px;background:${sp.bg};border:1px solid ${sp.color}33;border-left:4px solid ${sp.color};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
              <strong style="color:${sp.color};font-size:13px;">${escapeHtml(line.speaker)}</strong>
              <button type="button" class="sess-dlg-speak-btn" data-di="${idx}" style="padding:3px 8px;border-radius:6px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-size:11px;cursor:pointer;">🔊</button>
            </div>
            <div class="sess-dlg-line" data-line-idx="${idx}" dir="ltr" style="color:${sp.color};font-weight:700;font-size:16px;line-height:1.8;"></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${escapeHtml(line.ar)}</div>
          </div>`;
    }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#a78bfa,#38bdf8);color:#020617;font-weight:800;cursor:pointer;">التالي: الكلمات →</button>
      </div>
    </div>`;

    wrap.querySelectorAll(".sess-dlg-line").forEach((lineEl) => {
        const idx = Number(lineEl.getAttribute("data-line-idx"));
        const line = items[idx];
        if (!line) return;
        renderClickableWords(lineEl, line.de, null);
    });

    wrap.querySelectorAll(".sess-dlg-speak-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-di"));
            const line = items[idx];
            if (!line) return;
            const { voiceGender, rate } = getEffectiveVoiceAndRate();
            if (typeof stopAllAudio === "function") stopAllAudio();
            speakGerman(line.de, rate, voiceGender);
        });
    });

    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("dialogue"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

// ✅ Step 3: Words
function renderSessionWords() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    const items = s.content.words || [];

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);">
      ${renderSessionHeader(3, `${items.length} كلمة جديدة`, "من الحوار — اضغط على كل كلمة لسماعها وحفظها")}
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${items.map((w, idx) => {
        const cleanWord = `${w.article || ""} ${w.word || ""}`.trim();
        const hl = getWordHighlightColors(w.word) || getWordHighlightColors(cleanWord);
        const saved = Boolean(hl);
        return `
          <div style="padding:10px 12px;border-radius:10px;background:${saved ? "rgba(16,185,129,0.08)" : "rgba(2,6,23,0.6)"};border:1px solid ${saved ? "rgba(52,211,153,0.4)" : "rgba(148,163,184,0.15)"};display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <strong dir="ltr" style="color:${saved ? (hl?.color || "#38bdf8") : "#38bdf8"};">${escapeHtml(w.article || "")} ${escapeHtml(w.word || "")}</strong>
              <span style="color:#fbbf24;margin-inline-start:8px;">— ${escapeHtml(w.meaning || "")}</span>
              ${w.example ? `<div style="font-size:12px;color:#94a3b8;margin-top:4px;">مثال: <span dir="ltr">${escapeHtml(w.example)}</span>${w.exampleAr ? ` — ${escapeHtml(w.exampleAr)}` : ""}</div>` : ""}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="sess-word-speak-btn" data-wid="${idx}" style="padding:5px 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-size:12px;cursor:pointer;">🔊</button>
              <button type="button" class="sess-word-save-btn" data-wid="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(52,211,153,0.5);background:${saved ? "rgba(16,185,129,0.35)" : "rgba(16,185,129,0.2)"};color:#a7f3d0;font-weight:700;cursor:pointer;font-size:12px;">${saved ? "✓ محفوظة" : "✓ حفظ + SRS"}</button>
            </div>
          </div>`;
    }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">التالي: الأفعال →</button>
      </div>
    </div>`;

    wrap.querySelectorAll(".sess-word-speak-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-wid"));
            const w = items[idx];
            if (!w) return;
            const { voiceGender, rate } = getEffectiveVoiceAndRate();
            if (typeof stopAllAudio === "function") stopAllAudio();
            speakGerman(`${w.article || ""} ${w.word || ""}`.trim(), rate, voiceGender);
        });
    });

    wrap.querySelectorAll(".sess-word-save-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-wid"));
            const w = items[idx];
            const cleanWord = `${w.article || ""} ${w.word || ""}`.trim();
            addToVault(cleanWord, w.article || "", w.meaning || "");
            addToSrs("word", cleanWord, cleanWord);
            awardXp(5);
            updateStreak();
            checkAndAwardBadges();
            btn.textContent = "✓ محفوظة";
            btn.style.background = "rgba(16,185,129,0.35)";
            btn.disabled = true;
        });
    });

    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("words"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

// ✅ Step 4: Verbs
function renderSessionVerbs() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    const items = s.content.verbs || [];

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(251,191,36,0.35);">
      ${renderSessionHeader(4, `${items.length} أفعال جديدة`, "من الحوار — تصريفات + أمثلة")}
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${items.map((v, idx) => {
        const saved = Boolean(findMatchingVerb(v.infinitive));
        return `
          <div style="padding:10px 12px;border-radius:10px;background:${saved ? "rgba(251,191,36,0.08)" : "rgba(2,6,23,0.6)"};border:1px solid ${saved ? "rgba(251,191,36,0.4)" : "rgba(148,163,184,0.15)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong dir="ltr" style="color:#fbbf24;">${escapeHtml(v.infinitive)}</strong>
                <span style="color:#cbd5e1;margin-inline-start:8px;">— ${escapeHtml(v.meaning || "")}</span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="sess-verb-speak-btn" data-vid="${idx}" style="padding:5px 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-size:12px;cursor:pointer;">🔊</button>
                <button type="button" class="sess-verb-save-btn" data-vid="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(52,211,153,0.5);background:${saved ? "rgba(16,185,129,0.35)" : "rgba(16,185,129,0.2)"};color:#a7f3d0;font-weight:700;cursor:pointer;font-size:12px;">${saved ? "✓ محفوظ" : "✓ حفظ + SRS"}</button>
              </div>
            </div>
            ${v.forms ? `<div style="margin-top:6px;font-size:12px;color:#94a3b8;" dir="ltr">${Object.entries(v.forms).map(([p, f]) => `${p}: ${f}`).join(" | ")}</div>` : ""}
            ${v.example ? `<div style="margin-top:4px;font-size:12px;color:#cbd5e1;">مثال: <span dir="ltr">${escapeHtml(v.example)}</span>${v.exampleAr ? ` — ${escapeHtml(v.exampleAr)}` : ""}</div>` : ""}
          </div>`;
    }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#fbbf24,#f59e0b);color:#020617;font-weight:800;cursor:pointer;">التالي: الجمل →</button>
      </div>
    </div>`;

    wrap.querySelectorAll(".sess-verb-speak-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-vid"));
            const v = items[idx];
            if (!v) return;
            const { voiceGender, rate } = getEffectiveVoiceAndRate();
            if (typeof stopAllAudio === "function") stopAllAudio();
            speakGerman(v.infinitive, rate, voiceGender);
        });
    });

    wrap.querySelectorAll(".sess-verb-save-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-vid"));
            const v = items[idx];
            const exists = state.verbs.find((x) => x.infinitive === v.infinitive);
            if (!exists) {
                state.verbs.push({ infinitive: v.infinitive, type: v.type || "regular", meaning: v.meaning || "", forms: v.forms || conjugateVerb(v.infinitive, v.type || "regular") });
                saveState();
            }
            addToSrs("verb", v.infinitive, v.infinitive);
            awardXp(10);
            updateStreak();
            checkAndAwardBadges();
            btn.textContent = "✓ محفوظ";
            btn.style.background = "rgba(16,185,129,0.35)";
            btn.disabled = true;
        });
    });

    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("verbs"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

// ✅ Step 5: Sentences
function renderSessionSentences() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    const items = s.content.sentences || [];

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(52,211,153,0.35);">
      ${renderSessionHeader(5, `${items.length} جمل جاهزة`, "من الحوار — للاستخدام الفوري")}
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${items.map((sent, idx) => {
        const saved = state.sentences.some((x) => x.de === sent.de);
        return `
          <div style="padding:10px 12px;border-radius:10px;background:${saved ? "rgba(52,211,153,0.08)" : "rgba(2,6,23,0.6)"};border:1px solid ${saved ? "rgba(52,211,153,0.4)" : "rgba(148,163,184,0.15)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong dir="ltr" style="color:#34d399;">${escapeHtml(sent.de)}</strong>
                <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${escapeHtml(sent.ar || "")}</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="sess-sent-speak-btn" data-sid="${idx}" style="padding:5px 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-size:12px;cursor:pointer;">🔊</button>
                <button type="button" class="sess-sent-save-btn" data-sid="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(52,211,153,0.5);background:${saved ? "rgba(16,185,129,0.35)" : "rgba(16,185,129,0.2)"};color:#a7f3d0;font-weight:700;cursor:pointer;font-size:12px;">${saved ? "✓ محفوظة" : "✓ حفظ + SRS"}</button>
              </div>
            </div>
          </div>`;
    }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#38bdf8);color:#020617;font-weight:800;cursor:pointer;">التالي: التمارين →</button>
      </div>
    </div>`;

    wrap.querySelectorAll(".sess-sent-speak-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-sid"));
            const sent = items[idx];
            if (!sent) return;
            const { voiceGender, rate } = getEffectiveVoiceAndRate();
            if (typeof stopAllAudio === "function") stopAllAudio();
            speakGerman(sent.de, rate, voiceGender);
        });
    });

    wrap.querySelectorAll(".sess-sent-save-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-sid"));
            const sent = items[idx];
            state.sentences.unshift({ id: `s-${Date.now()}`, cat: "core", de: sent.de, ar: sent.ar || "", date: getSessionTodayKey() });
            saveState();
            addToSrs("sentence", sent.de, sent.de);
            awardXp(15);
            updateStreak();
            checkAndAwardBadges();
            btn.textContent = "✓ محفوظة";
            btn.style.background = "rgba(16,185,129,0.35)";
            btn.disabled = true;
        });
    });

    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("sentences"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

// ✅ Step 6: Exercises
function renderSessionExercises() {
    const wrap = $("session-view-wrap");
    const s = currentSessionState;
    if (!s.exercises) s.exercises = buildSessionExercises();

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(52,211,153,0.35);">
      ${renderSessionHeader(6, `${s.exercises.length} تمارين تفاعلية`, "اختبر نفسك قبل الاختبار")}
      <div id="session-exercises-box"></div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-skip-btn" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">⏭️ تخطي</button>
        <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#38bdf8);color:#020617;font-weight:800;cursor:pointer;">التالي: إنهاء الجلسة →</button>
      </div>
    </div>`;

    renderSessionExercisesList();
    wrap.querySelector("#session-skip-btn")?.addEventListener("click", () => { markStepSkipped("exercises"); advanceSessionStep(); });
    wrap.querySelector("#session-next-btn")?.addEventListener("click", () => advanceSessionStep());
}

function buildSessionExercises() {
    const s = currentSessionState;
    const c = s.content;
    const words = c.words || [];
    const verbs = c.verbs || [];
    const sentences = c.sentences || [];
    const exercises = [];

    if (words.length >= 1) {
        const w1 = words[0];
        exercises.push({ type: "mcq", question: `ما معنى "${w1.article || ""} ${w1.word || ""}"؟`, correct: w1.meaning || "", options: [w1.meaning || "", "البيت", "المدينة", "الحقيبة"].sort(() => Math.random() - 0.5) });
    }
    if (words.length >= 2) {
        const w2 = words[1];
        exercises.push({ type: "mcq", question: `ما معنى "${w2.article || ""} ${w2.word || ""}"؟`, correct: w2.meaning || "", options: [w2.meaning || "", "الماء", "الكتاب", "المدرسة"].sort(() => Math.random() - 0.5) });
    }
    if (sentences.length >= 1) {
        const sent = sentences[0];
        const firstWord = sent.de.split(" ")[0];
        exercises.push({ type: "fill", question: `أكمل: ${sent.de.replace(firstWord, "___")}`, correct: firstWord, options: [firstWord, "Ich", "Du", "Er"].sort(() => Math.random() - 0.5) });
    }
    if (verbs.length >= 1) {
        const v1 = verbs[0];
        const pronoun = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
        const correct = (v1.forms || {})[pronoun] || "";
        if (correct) {
            exercises.push({ type: "conjugation", question: `ما تصريف "${v1.infinitive}" مع "${pronoun}"؟`, correct, options: [correct, "bin", "bist", "ist"].filter(Boolean).slice(0, 4).sort(() => Math.random() - 0.5) });
        }
    }
    if (verbs.length >= 2) {
        const v2 = verbs[1];
        exercises.push({ type: "mcq", question: `ما معنى "${v2.infinitive}"؟`, correct: v2.meaning || "", options: [v2.meaning || "", "يأتي", "يسكن", "يكون"].sort(() => Math.random() - 0.5) });
    }
    return exercises;
}

function renderSessionExercisesList() {
    const box = $("session-exercises-box");
    if (!box) return;
    const s = currentSessionState;
    const exercises = s.exercises || (s.exercises = buildSessionExercises());

    box.innerHTML = exercises.map((ex, idx) => `
      <div style="padding:12px;border-radius:10px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);margin-bottom:8px;">
        <div style="font-size:13px;color:#cbd5e1;margin-bottom:6px;">${idx + 1}. ${escapeHtml(ex.question)}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${ex.options.map((opt) => `<button type="button" class="sess-ex-opt-btn" data-ex="${idx}" data-val="${escapeHtml(opt)}" style="padding:6px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-weight:600;cursor:pointer;font-size:12px;">${escapeHtml(opt)}</button>`).join("")}
        </div>
        <div class="sess-ex-fb" data-ex="${idx}" style="font-size:12px;color:#94a3b8;margin-top:6px;min-height:18px;"></div>
      </div>`).join("");

    box.querySelectorAll(".sess-ex-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const exIdx = Number(btn.getAttribute("data-ex"));
            const chosen = btn.getAttribute("data-val");
            const ex = exercises[exIdx];
            const fb = box.querySelector(`.sess-ex-fb[data-ex="${exIdx}"]`);
            if (chosen === ex.correct) {
                if (fb) { fb.style.color = "#34d399"; fb.textContent = "✓ صحيح!"; }
                btn.style.background = "rgba(16,185,129,0.3)"; btn.style.borderColor = "#34d399";
            } else {
                if (fb) { fb.style.color = "#fca5a5"; fb.textContent = `✗ الصح: ${ex.correct}`; }
                btn.style.background = "rgba(127,29,29,0.35)"; btn.style.borderColor = "#f87171";
            }
        });
    });
}

// ✅ Step 7: Finish
function renderSessionFinish() {
    const wrap = $("session-view-wrap");
    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(52,211,153,0.35);">
      ${renderSessionHeader(7, "إنهاء الجلسة", "جاهز للاختبار؟")}
      <div style="padding:14px;border-radius:10px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);text-align:center;">
        <div style="font-size:36px;margin-bottom:8px;">🎓</div>
        <p style="color:#cbd5e1;margin:0;">خلصت كل خطوات الجلسة! دلوقتي وقت اختبار الجلسة. لازم 100% عشان تنجح.</p>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" id="session-start-test-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">🎓 ابدأ اختبار الجلسة</button>
      </div>
    </div>`;
    wrap.querySelector("#session-start-test-btn")?.addEventListener("click", () => startSessionTest());
}

function advanceSessionStep() {
    const s = currentSessionState;
    if (!s) return;
    const order = ["scene", "dialogue", "words", "verbs", "sentences", "exercises", "finish"];
    const idx = order.indexOf(s.currentStep);
    if (idx === -1 || idx === order.length - 1) {
        s.currentStep = "finish";
        if (!s.completedSteps.includes("finish")) s.completedSteps.push("finish");
    } else {
        s.currentStep = order[idx + 1];
        if (!s.completedSteps.includes(s.currentStep)) s.completedSteps.push(s.currentStep);
    }
    saveSessionData();
    saveCurrentSessionState();
    renderSessionStep(s.currentStep);
}

function markStepSkipped(step) {
    const s = currentSessionState;
    if (!s) return;
    if (!s.skippedItems.includes(step)) s.skippedItems.push(step);
    if (!s.completedSteps.includes(step)) s.completedSteps.push(step);
    saveSessionData();
    saveCurrentSessionState();
}
// ============================================================================
// [16-PART3] TEST (WRITTEN + CHAR BAR + SPEAK + SHUFFLE) + ROADMAP + SRS + PROFILE
// ============================================================================

// ✅ بناء أسئلة الاختبار — 25 سؤال متنوع + Shuffle
// ✅ بناء أسئلة الاختبار — 30 سؤال متنوع (كتابي + اختيار) + Shuffle
function buildSessionTestQuestions() {
    const s = currentSessionState;
    if (!s) return [];
    const questions = [];
    const content = s.content || {};
    const words = [...(content.words || [])].sort(() => Math.random() - 0.5);
    const verbs = [...(content.verbs || [])].sort(() => Math.random() - 0.5);
    const sentences = [...(content.sentences || [])].sort(() => Math.random() - 0.5);
    const dialogue = [...(content.dialogue || [])].sort(() => Math.random() - 0.5);

    // ✅ 1. كلمات (اختيار) — 5
    words.slice(0, 5).forEach((w) => {
        const correct = w.meaning || "";
        if (!correct) return;
        const others = words.filter((x) => x.word !== w.word && x.meaning && x.meaning !== correct).map((x) => x.meaning).slice(0, 3);
        questions.push({
            id: `w-${w.word}`, type: "word-meaning",
            word: `${w.article || ""} ${w.word || ""}`.trim(),
            prompt: `ما معنى "${w.article || ""} ${w.word || ""}"؟`,
            correct, options: [correct, ...others].sort(() => Math.random() - 0.5),
            srsType: "word", srsKey: `${w.article || ""} ${w.word || ""}`.trim()
        });
    });

    // ✅ 2. كلمات (كتابة) — 5
    words.slice(5, 10).forEach((w) => {
        const correct = w.meaning || "";
        if (!correct) return;
        questions.push({
            id: `ww-${w.word}`, type: "write-meaning",
            word: `${w.article || ""} ${w.word || ""}`.trim(),
            prompt: `اكتب معنى "${w.article || ""} ${w.word || ""}" بالعربي:`,
            correct, options: [],
            srsType: "word", srsKey: `${w.article || ""} ${w.word || ""}`.trim()
        });
    });

    // ✅ 3. أفعال (اختيار) — 3
    verbs.slice(0, 3).forEach((v) => {
        if (!v.forms) return;
        const pronoun = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
        const correct = v.forms[pronoun];
        if (!correct) return;
        const others = PRONOUNS.map((p) => v.forms[p]).filter((f) => f && f !== correct).slice(0, 3);
        questions.push({
            id: `v-${v.infinitive}`, type: "verb-conjugation",
            prompt: `ما تصريف "${v.infinitive}" مع "${pronoun}"؟`,
            correct, options: [correct, ...others].sort(() => Math.random() - 0.5),
            srsType: "verb", srsKey: v.infinitive
        });
    });

    // ✅ 4. أفعال (كتابة) — 3
    verbs.slice(3, 6).forEach((v) => {
        if (!v.forms) return;
        const pronoun = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
        const correct = v.forms[pronoun];
        if (!correct) return;
        questions.push({
            id: `vw-${v.infinitive}`, type: "write-verb",
            prompt: `اكتب تصريف "${v.infinitive}" مع "${pronoun}":`,
            correct, options: [],
            srsType: "verb", srsKey: v.infinitive
        });
    });

    // ✅ 5. جمل (إكمال كتابة) — 2
    sentences.slice(0, 2).forEach((sent, idx) => {
        const firstWord = String(sent.de || "").split(" ")[0];
        if (!firstWord) return;
        const rest = String(sent.de || "").replace(firstWord, "___");
        questions.push({
            id: `sw-${idx}`, type: "write-sentence",
            prompt: `أكمل الجملة: ${rest}`,
            correct: firstWord, options: [],
            srsType: "sentence", srsKey: sent.de
        });
    });

    // ✅ 6. ترجمة جمل (كتابة) — 2
    sentences.slice(2, 4).forEach((sent, idx) => {
        if (!sent.de || !sent.ar) return;
        questions.push({
            id: `st-${idx}`, type: "write-meaning",
            prompt: `اكتب ترجمة: "${sent.de}"`,
            correct: sent.ar, options: [],
            srsType: "sentence", srsKey: sent.de
        });
    });

    // ✅ 7. الحوار — "مَن قال X؟" — 3
    dialogue.slice(0, 3).forEach((line, idx) => {
        const correct = line.speaker;
        if (!correct) return;
        const otherSpeakers = Array.from(new Set(dialogue.map((l) => l.speaker).filter((s) => s && s !== correct)));
        const fallbackSpeakers = ["موظف الجوازات", "أحمد", "موظف تاني", "شخصية تانية"];
        fallbackSpeakers.forEach((s) => {
            if (otherSpeakers.length < 3 && s !== correct && !otherSpeakers.includes(s)) otherSpeakers.push(s);
        });
        const options = [correct, ...otherSpeakers.slice(0, 3)].sort(() => Math.random() - 0.5);
        questions.push({
            id: `d-${idx}`, type: "dialogue-speaker",
            prompt: `من قال: "${line.de}"؟`,
            correct, options,
            srsType: "sentence", srsKey: line.de
        });
    });

    // ✅ 8. استماع (اختيار) — 2
    words.slice(0, 2).forEach((w) => {
        const correct = w.meaning || "";
        if (!correct) return;
        const others = words.filter((x) => x.meaning && x.meaning !== correct).map((x) => x.meaning).slice(0, 3);
        questions.push({
            id: `listen-${w.word}`, type: "listening",
            prompt: `🔊 استمع واختر المعنى`,
            correct, options: [correct, ...others].sort(() => Math.random() - 0.5),
            srsType: "word", srsKey: `${w.article || ""} ${w.word || ""}`.trim(),
            speakText: `${w.article || ""} ${w.word || ""}`.trim()
        });
    });

    // ✅ 9. الجلسات السابقة — 5 من كل جلسة (متسلسل)
    const data = loadSessionData();
    const prevSessions = Array.isArray(data.sessionsHistory) ? data.sessionsHistory : [];
    prevSessions.forEach((prev, prevIdx) => {
        const prevQuestions = Array.isArray(prev.testQuestions) ? prev.testQuestions : [];
        if (!prevQuestions.length) return;
        const cursor = Number(data.previousSessionsQueue?.[prevIdx]?.cursor || 0);
        const batch = prevQuestions.slice(cursor, cursor + 5);
        if (batch.length) {
            data.previousSessionsQueue = data.previousSessionsQueue || {};
            data.previousSessionsQueue[prevIdx] = { cursor: cursor + batch.length, total: prevQuestions.length };
            batch.forEach((q, qIdx) => {
                questions.push({ ...q, id: `prev-${prevIdx}-${cursor + qIdx}`, isPrevSession: true, prevSessionIdx: prevIdx });
            });
        } else {
            data.previousSessionsQueue = data.previousSessionsQueue || {};
            data.previousSessionsQueue[prevIdx] = { cursor: 0, total: prevQuestions.length };
        }
    });

    saveSessionData();
    return questions;
}
function startSessionTest(existingPending = null) {
    const data = loadSessionData();
    let questions;
    if (existingPending && existingPending.questions) questions = existingPending.questions;
    else questions = buildSessionTestQuestions();
    if (!questions.length) return;

    // ✅ 1. لو فيه اختبار محفوظ — استرجعه
    const savedTest = loadActiveSessionTest();
    if (savedTest && !existingPending) {
        activeSessionTest = savedTest;
        renderSessionTestQuestion();
        return;
    }

    // ✅ 2. اختبار جديد
    activeSessionTest = { questions, idx: 0, wrongIds: [], unknownIds: [], correctCount: 0, total: questions.length };
    saveActiveSessionTest();
    renderSessionTestQuestion();
}

function renderSessionTestQuestion() {
    const wrap = $("session-view-wrap");
    if (!wrap || !activeSessionTest) return;
    const t = activeSessionTest;
    const q = t.questions[t.idx];
    if (!q) {
        if (t.wrongIds.length || t.unknownIds.length) {
            const retryQuestions = t.questions.filter((x) => t.wrongIds.includes(x.id) || t.unknownIds.includes(x.id));
            activeSessionTest = { questions: retryQuestions, idx: 0, wrongIds: [], unknownIds: [], correctCount: 0, total: retryQuestions.length };
            saveActiveSessionTest();
            renderSessionTestQuestion();
            return;
        }
        finishSessionTest();
        return;
    }

    if (q.type === "listening" && q.speakText) {
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        if (typeof stopAllAudio === "function") stopAllAudio();
        speakGerman(q.speakText, rate, voiceGender);
    }

    const showSpeakBtn = (q.type === "word-meaning" || q.type === "word-reverse" || q.type === "listening" || q.speakText);
    const speakText = q.speakText || q.word || "";
    const isWritten = (q.type === "write-word" || q.type === "write-meaning" || q.type === "write-verb" || q.type === "write-sentence");

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.95);border:2px solid #f59e0b;display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:#fbbf24;font-size:15px;">🎓 اختبار الجلسة — ${t.idx + 1} / ${t.total}</strong>
        <span style="font-size:12px;color:#cbd5e1;">✅ ${t.correctCount}</span>
      </div>
      <div style="padding:14px;border-radius:10px;background:rgba(2,6,23,0.6);text-align:center;">
        <strong dir="ltr" style="font-size:18px;color:#38bdf8;">${escapeHtml(q.prompt)}</strong>
      </div>

      ${showSpeakBtn && speakText ? `
      <div style="display:flex;justify-content:center;margin-bottom:6px;">
        <button type="button" id="sess-test-speak-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-weight:700;cursor:pointer;">🔊 استمع للكلمة</button>
      </div>` : ""}

      ${isWritten ? `
      <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:4px;">
        ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((ch) => `<button type="button" class="sess-test-char-btn" data-char="${escapeHtml(ch)}" style="min-width:38px;height:36px;padding:0 10px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.9);color:#f8fafc;font-size:15px;font-weight:700;cursor:pointer;">${escapeHtml(ch)}</button>`).join("")}
      </div>
      <textarea id="sess-test-write-input" dir="ltr" rows="3" placeholder="اكتب الإجابة هنا... (Enter = تحقق)" style="width:100%;padding:12px;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);font-family:inherit;font-size:15px;resize:vertical;"></textarea>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button type="button" id="sess-test-submit-written-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">✓ تحقق من الإجابة</button>
        <button type="button" id="sess-test-unknown-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(251,191,36,0.5);background:rgba(245,158,11,0.15);color:#fbbf24;font-weight:700;cursor:pointer;">🤷 مش عارف</button>
      </div>
      ` : `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        ${q.options.map((opt) => `<button type="button" class="sess-test-opt-btn" data-val="${escapeHtml(opt)}" style="padding:11px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.8);color:#f8fafc;font-weight:700;cursor:pointer;">${escapeHtml(opt)}</button>`).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button type="button" id="sess-test-unknown-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(251,191,36,0.5);background:rgba(245,158,11,0.15);color:#fbbf24;font-weight:700;cursor:pointer;">🤷 مش عارف</button>
      </div>
      `}

      <div id="sess-test-feedback" style="min-height:22px;font-size:13px;font-weight:700;text-align:center;"></div>
    </div>`;

    wrap.querySelectorAll(".sess-test-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => handleSessionTestAnswer(btn.getAttribute("data-val") || "", btn));
    });
    wrap.querySelector("#sess-test-unknown-btn")?.addEventListener("click", () => handleSessionTestAnswer("__UNKNOWN__", null));
    wrap.querySelector("#sess-test-speak-btn")?.addEventListener("click", () => {
        if (!speakText) return;
        const { voiceGender, rate } = getEffectiveVoiceAndRate();
        if (typeof stopAllAudio === "function") stopAllAudio();
        speakGerman(speakText, rate, voiceGender);
    });

    wrap.querySelectorAll(".sess-test-char-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const ch = btn.getAttribute("data-char") || "";
            const input = $("sess-test-write-input");
            if (!input || !ch) return;
            const val = input.value || "";
            const start = typeof input.selectionStart === "number" ? input.selectionStart : val.length;
            const end = typeof input.selectionEnd === "number" ? input.selectionEnd : val.length;
            input.value = `${val.slice(0, start)}${ch}${val.slice(end)}`;
            const nextPos = start + ch.length;
            input.focus();
            try { input.setSelectionRange(nextPos, nextPos); } catch (_) { }
        });
    });

    // ✅ زر "تحقق"
    wrap.querySelector("#sess-test-submit-written-btn")?.addEventListener("click", () => {
        const input = $("sess-test-write-input");
        if (!input) return;
        const userAnswer = (input.value || "").trim();
        if (!userAnswer) {
            const fb = $("sess-test-feedback");
            if (fb) { fb.style.color = "#fbbf24"; fb.textContent = "⚠️ اكتب الإجابة أولاً."; }
            return;
        }
        handleSessionTestWrittenAnswer(userAnswer);
    });

    // ✅ Enter في textarea → تحقق
    const writeInput = wrap.querySelector("#sess-test-write-input");
    if (writeInput) {
        writeInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.stopPropagation();
                const userAnswer = (writeInput.value || "").trim();
                if (!userAnswer) {
                    const fb = $("sess-test-feedback");
                    if (fb) { fb.style.color = "#fbbf24"; fb.textContent = "⚠️ اكتب الإجابة أولاً."; }
                    return;
                }
                handleSessionTestWrittenAnswer(userAnswer);
            }
        });
    }

    if (isWritten) {
        setTimeout(() => $("sess-test-write-input")?.focus(), 100);
    }
}
function handleSessionTestAnswer(chosen, btnEl) {
    const t = activeSessionTest;
    if (!t) return;
    const q = t.questions[t.idx];
    const fb = $("sess-test-feedback");
    const isUnknown = chosen === "__UNKNOWN__";
    const isCorrect = !isUnknown && chosen === q.correct;

    if (isCorrect) {
        t.correctCount += 1;
        awardXp(5);
        if (q.srsType && q.srsKey) advanceSrsAfterAnswer(q.srsType, q.srsKey, true);
        if (fb) { fb.style.color = "#34d399"; fb.textContent = "✓ صح!"; }
        if (btnEl) { btnEl.style.background = "rgba(16,185,129,0.3)"; btnEl.style.borderColor = "#34d399"; }
        saveActiveSessionTest();
        setTimeout(() => { t.idx += 1; renderSessionTestQuestion(); }, 600);
    } else {
        if (isUnknown) t.unknownIds.push(q.id); else t.wrongIds.push(q.id);
        if (q.srsType && q.srsKey) advanceSrsAfterAnswer(q.srsType, q.srsKey, false);
        if (fb) { fb.style.color = "#fca5a5"; fb.textContent = `${isUnknown ? "🤷" : "✗"} الصح: ${q.correct} — هيرجع تاني في آخر الاختبار`; }
        if (btnEl) { btnEl.style.background = "rgba(127,29,29,0.35)"; btnEl.style.borderColor = "#f87171"; }
        saveActiveSessionTest();
        setTimeout(() => { t.idx += 1; renderSessionTestQuestion(); }, 1300);
    }
}

// ✅ تطبيع النص (همزات + تاء مربوطة + ألف + مسافات + ترقيم + إزالة "ال" / أدوات التعريف)
function normalizeWrittenAnswer(str) {
    let s = String(str || "")
        .trim()
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[\u064B-\u065F]/g, "")
        .replace(/[.,!?;:()"'«»„“]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    const words = s.split(" ").map((w) => {
        if (w.startsWith("ال") && w.length > 3) return w.slice(2);
        return w;
    });
    s = words.join(" ").trim();

    s = s.replace(/^(der|die|das)\s+/i, "");

    return s;
}

function levenshteinDistance(a, b) {
    const s = String(a || ""), t = String(b || "");
    const m = s.length, n = t.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i += 1) dp[i][0] = i;
    for (let j = 0; j <= n; j += 1) dp[0][j] = j;
    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const cost = s[i - 1] === t[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[m][n];
}

function checkWrittenAnswer(userAnswer, correctAnswer) {
    const u = normalizeWrittenAnswer(userAnswer);
    const c = normalizeWrittenAnswer(correctAnswer);
    if (!u) return false;
    if (u === c) return true;
    if (c.length >= 3 && levenshteinDistance(u, c) <= 1) return true;
    return false;
}

function handleSessionTestWrittenAnswer(userAnswer) {
    const t = activeSessionTest;
    if (!t) return;
    const q = t.questions[t.idx];
    const fb = $("sess-test-feedback");
    const isCorrect = checkWrittenAnswer(userAnswer, q.correct);

    if (isCorrect) {
        t.correctCount += 1;
        awardXp(5);
        if (q.srsType && q.srsKey) advanceSrsAfterAnswer(q.srsType, q.srsKey, true);
        if (fb) { fb.style.color = "#34d399"; fb.textContent = "✓ صح!"; }
        const submitBtn = $("sess-test-submit-written-btn");
        if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = "0.5"; }
        const input = $("sess-test-write-input");
        if (input) { input.disabled = true; input.style.borderColor = "#34d399"; input.style.background = "rgba(16,185,129,0.1)"; }
        saveActiveSessionTest();
        setTimeout(() => { t.idx += 1; renderSessionTestQuestion(); }, 1000);
    } else {
        t.wrongIds.push(q.id);
        if (q.srsType && q.srsKey) advanceSrsAfterAnswer(q.srsType, q.srsKey, false);
        if (fb) { fb.style.color = "#fca5a5"; fb.textContent = `✗ الصح: ${q.correct} — هيرجع تاني في آخر الاختبار`; }
        const input = $("sess-test-write-input");
        if (input) { input.style.borderColor = "#f87171"; input.style.background = "rgba(127,29,29,0.1)"; }
        saveActiveSessionTest();
        setTimeout(() => { t.idx += 1; renderSessionTestQuestion(); }, 2000);
    }
}
function finishSessionTest() {
    const wrap = $("session-view-wrap");
    const data = loadSessionData();
    const t = activeSessionTest;
    const gdata = loadGamificationData();

    if (t && t.total > 0 && t.correctCount >= t.total) {
        // ✅ نجاح
        data.sessionsToday += 1;
        data.pendingTest = null;
        data.sessionsHistory.push({ id: `session-${Date.now()}`, title: (currentSessionState?.content?.title) || "جلسة", level: (currentSessionState?.content?.level) || "A0", passedAt: Date.now(), testQuestions: t.questions });
        saveSessionData();
        gdata.totalQuizzes += 1;
        if (t.correctCount > gdata.bestStreak) gdata.bestStreak = t.correctCount;
        saveGamificationData();
        checkAndAwardBadges();
        awardXp(50);
        updateStreak();
        currentSessionState = null;
        clearActiveSessionTest();
        clearCurrentSessionState();

        if (wrap) {
            wrap.innerHTML = `
            <div style="padding:20px;border-radius:16px;background:linear-gradient(135deg,rgba(15,23,42,0.98),rgba(2,6,23,0.98));border:2px solid #34d399;text-align:center;">
              <div style="font-size:48px;">🎉</div>
              <strong style="color:#34d399;font-size:18px;">مبروك! اجتزت اختبار الجلسة 100%</strong>
              <p style="color:#cbd5e1;font-size:13px;margin:8px 0;">كسبت +50 XP + شارة!</p>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
                <button type="button" id="session-next-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">▶️ ابدأ جلسة جديدة</button>
                <button type="button" id="session-back-home-btn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">🏠 الرئيسية</button>
              </div>
            </div>`;
            wrap.querySelector("#session-next-btn")?.addEventListener("click", () => { currentSessionState = null; renderSessionView(); });
            wrap.querySelector("#session-back-home-btn")?.addEventListener("click", () => { if (typeof showView === "function") showView("view-home"); });
        }
        activeSessionTest = null;
    } else {
        // ❌ فشل
        data.pendingTest = { questions: t.questions, failedAt: Date.now() };
        saveSessionData();
        if (wrap) {
            wrap.innerHTML = `
            <div style="padding:20px;border-radius:16px;background:rgba(15,23,42,0.98);border:2px solid #f87171;text-align:center;">
              <div style="font-size:48px;">😢</div>
              <strong style="color:#fca5a5;font-size:18px;">للأسف، الاختبار محتاج 100%</strong>
              <p style="color:#cbd5e1;font-size:13px;margin:8px 0;">كسبت ${t.correctCount} من ${t.total}. لازم تجيب 100% عشان تفتح جلسة جديدة.</p>
              <button type="button" id="session-retry-test-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#f87171,#fbbf24);color:#020617;font-weight:800;cursor:pointer;">🔄 أعد الاختبار</button>
            </div>`;
            wrap.querySelector("#session-retry-test-btn")?.addEventListener("click", () => startSessionTest(data.pendingTest));
        }
        activeSessionTest = null;
    }
}
// === ROADMAP VIEW ===
function renderRoadmapView() {
    const wrap = $("roadmap-view-wrap");
    if (!wrap) return;
    const data = loadRoadmapData();
    const { level, progress, allComplete } = getLevelProgress();
    const srsStats = getSrsStats();
    const gamData = loadGamificationData();

    const levelsHtml = CEFR_LEVELS.map((lvl, idx) => {
        const isCurrent = idx === data.currentLevelIndex;
        const isPassed = data.levelTestsPassed?.[lvl.id];
        const isLocked = idx > data.currentLevelIndex && !isPassed;
        const statusIcon = isPassed ? "✅" : isCurrent ? "🎯" : isLocked ? "🔒" : "⏳";
        const statusText = isPassed ? "اجتزت" : isCurrent ? "الحالي" : isLocked ? "مغلق" : "قادم";
        return `
        <div style="padding:12px;border-radius:12px;background:rgba(15,23,42,${isCurrent ? "0.95" : "0.55"});border:2px solid ${isCurrent ? lvl.color : "rgba(148,163,184,0.2)"};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;opacity:${isLocked ? "0.55" : "1"};">
          <div style="display:flex;align-items:center;gap:10px;"><span style="font-size:22px;">${lvl.icon}</span><div><strong style="color:${lvl.color};font-size:14px;">${escapeHtml(lvl.name)}</strong><div style="font-size:11px;color:#94a3b8;">${escapeHtml(lvl.description)}</div></div></div>
          <span style="padding:3px 9px;border-radius:7px;background:rgba(56,189,248,0.15);color:${lvl.color};font-size:11px;font-weight:700;">${statusIcon} ${statusText}</span>
        </div>`;
    }).join("");

    const labels = { words: "كلمات", verbs: "أفعال", sentences: "جمل", episodes: "حلقات" };
    const colors = { words: "#38bdf8", verbs: "#fbbf24", sentences: "#34d399", episodes: "#a78bfa" };
    const progressHtml = Object.keys(progress).map((k) => {
        const p = progress[k];
        return `<div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span style="color:${colors[k]};font-weight:700;">${labels[k]}</span><span style="color:#cbd5e1;">${p.current} / ${p.required}</span></div><div style="height:6px;border-radius:999px;background:rgba(15,23,42,0.9);overflow:hidden;"><div style="height:100%;width:${p.percent}%;background:${colors[k]};transition:width 0.4s;"></div></div></div>`;
    }).join("");

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><strong style="font-size:16px;color:#38bdf8;">🗺️ رحلتي في الألمانية</strong><span style="font-size:12px;color:#94a3b8;">${level.icon} ${level.name}</span></div>
      <div style="padding:12px;border-radius:12px;background:rgba(2,6,23,0.6);border:1px solid ${level.color};">
        <div style="font-size:13px;color:#cbd5e1;margin-bottom:8px;">المستوى الحالي: <strong style="color:${level.color};">${level.name}</strong></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">${progressHtml}</div>
        ${allComplete ? `<div style="margin-top:10px;padding:10px;border-radius:10px;background:rgba(52,211,153,0.15);border:1px solid #34d399;text-align:center;"><strong style="color:#34d399;">🎉 جاهز لاختبار المستوى!</strong><br/><button type="button" id="roadmap-test-level-btn" style="margin-top:8px;padding:8px 16px;border-radius:9px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">ابدأ اختبار المستوى</button></div>` : `<div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.4);font-size:12px;color:#fde68a;text-align:center;">⏳ لازم تكمّل: ${Object.keys(progress).filter((k) => progress[k].percent < 100).map((k) => `${labels[k]} (${progress[k].current}/${progress[k].required})`).join(" + ")}</div>`}
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">${levelsHtml}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">📝 مراجعات اليوم</div><div style="font-size:18px;font-weight:800;color:#fbbf24;">${srsStats.due}</div></div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">✅ متقن</div><div style="font-size:18px;font-weight:800;color:#34d399;">${srsStats.mastered}</div></div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">🔥 Streak</div><div style="font-size:18px;font-weight:800;color:#f87171;">${gamData.streak} يوم</div></div>
        <div style="padding:10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">⭐ XP</div><div style="font-size:18px;font-weight:800;color:#38bdf8;">${gamData.xp}</div></div>
      </div>
    </div>`;

    wrap.querySelector("#roadmap-test-level-btn")?.addEventListener("click", () => startLevelTest());
}

// === SRS REVIEW VIEW ===
let activeSrsReview = null;

function renderSrsReviewView() {
    const wrap = $("srs-review-wrap");
    if (!wrap) return;
    if (activeSrsReview) { renderSrsReviewQuestion(); return; }
    const due = getDueSrsItems();
    const stats = getSrsStats();
    if (!due.length) {
        wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(52,211,153,0.4);text-align:center;"><div style="font-size:40px;margin-bottom:8px;">🎉</div><strong style="color:#34d399;font-size:16px;">مفيش مراجعات مستحقة النهاردة!</strong><p style="color:#94a3b8;font-size:13px;margin:8px 0 0;">كل اللي اتعلمته متقن. كمّل تعلم جديد وبكرة ترجعلك مراجعات جديدة.</p><div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><span style="padding:6px 12px;border-radius:8px;background:rgba(30,41,59,0.7);color:#cbd5e1;font-size:12px;">📊 إجمالي: ${stats.total}</span><span style="padding:6px 12px;border-radius:8px;background:rgba(30,41,59,0.7);color:#34d399;font-size:12px;">✅ متقن: ${stats.mastered}</span><span style="padding:6px 12px;border-radius:8px;background:rgba(30,41,59,0.7);color:#38bdf8;font-size:12px;">📚 قيد التعلم: ${stats.learning}</span></div></div>`;
        return;
    }
    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(251,191,36,0.4);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><strong style="color:#fbbf24;font-size:16px;">📝 مراجعة اليوم</strong><span style="font-size:12px;color:#cbd5e1;">${due.length} مستحق</span></div>
      <p style="color:#cbd5e1;font-size:13px;margin:0;">عندك ${due.length} عنصر محتاج مراجعة عشان يثبت في الدماغ. ابدأ المراجعة.</p>
      <button type="button" id="srs-start-review-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#fbbf24,#f59e0b);color:#020617;font-weight:800;cursor:pointer;">▶️ ابدأ المراجعة</button>
    </div>`;
    wrap.querySelector("#srs-start-review-btn")?.addEventListener("click", () => {
        const items = getDueSrsItems();
        if (!items.length) return;
        activeSrsReview = { items, idx: 0, correctCount: 0 };
        renderSrsReviewQuestion();
    });
}

function renderSrsReviewQuestion() {
    const wrap = $("srs-review-wrap");
    if (!wrap || !activeSrsReview) return;
    const r = activeSrsReview;
    const item = r.items[r.idx];
    if (!item) {
        wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.9);border:2px solid #34d399;text-align:center;"><div style="font-size:40px;">🎉</div><strong style="color:#34d399;font-size:16px;">خلصت مراجعة اليوم!</strong><p style="color:#cbd5e1;font-size:13px;margin:8px 0;">كسبت ${r.correctCount} صح.</p><button type="button" id="srs-finish-review-btn" style="margin-top:8px;padding:9px 18px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">تمام</button></div>`;
        wrap.querySelector("#srs-finish-review-btn")?.addEventListener("click", () => { activeSrsReview = null; renderSrsReviewView(); });
        return;
    }
    const typeLabel = item.type === "word" ? "كلمة" : item.type === "verb" ? "فعل" : "جملة";
    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.95);border:2px solid #fbbf24;display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><strong style="color:#fbbf24;font-size:15px;">📝 مراجعة ${r.idx + 1} من ${r.items.length}</strong><span style="font-size:12px;color:#cbd5e1;">${typeLabel} • مرحلة: ${item.stage}</span></div>
      <div style="padding:14px;border-radius:10px;background:rgba(2,6,23,0.6);text-align:center;"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">${typeLabel}</div><strong dir="ltr" style="font-size:22px;color:#38bdf8;">${escapeHtml(item.title)}</strong></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        <button type="button" id="srs-show-answer-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.2);color:#bae6fd;font-weight:700;cursor:pointer;">👁️ اظهر الإجابة</button>
        <button type="button" id="srs-speak-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#f8fafc;font-weight:700;cursor:pointer;">🔊 اسمع</button>
      </div>
      <div id="srs-answer-box" style="display:none;padding:12px;border-radius:10px;background:rgba(52,211,153,0.1);border:1px solid #34d399;text-align:center;"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">الإجابة</div><strong style="font-size:16px;color:#34d399;">${escapeHtml(item.title)}</strong></div>
      <div id="srs-grade-buttons" style="display:none;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button type="button" id="srs-grade-wrong-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.25);color:#fca5a5;font-weight:700;cursor:pointer;">❌ مش فاكر</button>
        <button type="button" id="srs-grade-correct-btn" style="padding:9px 18px;border-radius:10px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.25);color:#a7f3d0;font-weight:700;cursor:pointer;">✓ فاكر</button>
      </div>
    </div>`;
    wrap.querySelector("#srs-show-answer-btn")?.addEventListener("click", () => { const a = $("srs-answer-box"); const g = $("srs-grade-buttons"); if (a) a.style.display = "block"; if (g) g.style.display = "flex"; });
    wrap.querySelector("#srs-speak-btn")?.addEventListener("click", () => { const { voiceGender, rate } = getEffectiveVoiceAndRate(); if (typeof stopAllAudio === "function") stopAllAudio(); speakGerman(item.title, rate, voiceGender); });
    wrap.querySelector("#srs-grade-wrong-btn")?.addEventListener("click", () => { advanceSrsAfterAnswer(item.type, item.key, false); r.idx += 1; renderSrsReviewQuestion(); });
    wrap.querySelector("#srs-grade-correct-btn")?.addEventListener("click", () => { advanceSrsAfterAnswer(item.type, item.key, true); r.correctCount += 1; awardXp(3); r.idx += 1; renderSrsReviewQuestion(); });
}

// === PROFILE VIEW ===
function renderProfileView() {
    const wrap = $("profile-view-wrap");
    if (!wrap) return;
    const data = loadGamificationData();
    const srsStats = getSrsStats();
    const roadmap = loadRoadmapData();

    const badgesList = BADGE_DEFINITIONS.map((b) => {
        const unlocked = data.badges?.[b.id];
        return `<div style="padding:10px;border-radius:10px;background:rgba(30,41,59,${unlocked ? "0.85" : "0.35"});border:1px solid ${unlocked ? "#fbbf24" : "rgba(148,163,184,0.2)"};text-align:center;opacity:${unlocked ? "1" : "0.6"};"><div style="font-size:24px;">${unlocked ? b.icon : "🔒"}</div><div style="font-size:12px;color:${unlocked ? "#fbbf24" : "#94a3b8"};font-weight:700;margin-top:4px;">${escapeHtml(b.name)}</div><div style="font-size:10px;color:#94a3b8;margin-top:2px;">${escapeHtml(b.desc)}</div></div>`;
    }).join("");

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:14px;">
      <strong style="font-size:16px;color:#38bdf8;">👤 حسابي</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
        <div style="padding:12px;border-radius:12px;background:rgba(30,41,59,0.75);text-align:center;"><div style="font-size:12px;color:#94a3b8;">⭐ XP</div><div style="font-size:24px;font-weight:800;color:#38bdf8;">${data.xp}</div><div style="font-size:11px;color:#94a3b8;">المستوى: ${data.level} (${escapeHtml(data.levelName)})</div></div>
        <div style="padding:12px;border-radius:12px;background:rgba(30,41,59,0.75);text-align:center;"><div style="font-size:12px;color:#94a3b8;">🔥 Streak</div><div style="font-size:24px;font-weight:800;color:#f87171;">${data.streak} يوم</div><div style="font-size:11px;color:#94a3b8;">أطول: ${data.longestStreak} يوم</div></div>
        <div style="padding:12px;border-radius:12px;background:rgba(30,41,59,0.75);text-align:center;"><div style="font-size:12px;color:#94a3b8;">🎯 اختبارات</div><div style="font-size:24px;font-weight:800;color:#34d399;">${data.totalQuizzes}</div><div style="font-size:11px;color:#94a3b8;">أفضل Streak: ${data.bestStreak}</div></div>
        <div style="padding:12px;border-radius:12px;background:rgba(30,41,59,0.75);text-align:center;"><div style="font-size:12px;color:#94a3b8;">🎓 المستوى</div><div style="font-size:24px;font-weight:800;color:#fbbf24;">${CEFR_LEVELS[roadmap.currentLevelIndex]?.short || "A0"}</div><div style="font-size:11px;color:#94a3b8;">${escapeHtml(CEFR_LEVELS[roadmap.currentLevelIndex]?.name || "")}</div></div>
      </div>
      <div><strong style="font-size:14px;color:#a78bfa;display:block;margin-bottom:8px;">🏆 الشارات (${Object.keys(data.badges || {}).length} / ${BADGE_DEFINITIONS.length})</strong><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;">${badgesList}</div></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">📚 كلمات</div><div style="font-size:16px;font-weight:800;color:#38bdf8;">${(state.vault || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">⚡ أفعال</div><div style="font-size:16px;font-weight:800;color:#fbbf24;">${(state.verbs || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">💬 جمل</div><div style="font-size:16px;font-weight:800;color:#34d399;">${(state.sentences || []).length}</div></div>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(30,41,59,0.7);text-align:center;"><div style="font-size:11px;color:#94a3b8;">📝 SRS</div><div style="font-size:16px;font-weight:800;color:#a78bfa;">${srsStats.total}</div></div>
      </div>
    </div>`;
}

function startLevelTest() {
    const wrap = $("roadmap-view-wrap");
    if (!wrap) return;
    const { level, allComplete } = getLevelProgress();
    if (!allComplete) return;
    wrap.innerHTML = `
    <div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.95);border:2px solid #f59e0b;text-align:center;">
      <div style="font-size:36px;">🎓</div>
      <strong style="color:#fbbf24;font-size:16px;">اختبار المستوى ${level.name}</strong>
      <p style="color:#cbd5e1;font-size:13px;margin:8px 0;">الاختبار هيجيب كل اللي اتعلمته في المستوى. لازم 75% على الأقل للنجاح.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
        <button type="button" id="level-test-start-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;font-weight:800;cursor:pointer;">▶️ ابدأ اختبار المستوى</button>
        <button type="button" id="level-test-back-btn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">↩️ رجوع</button>
      </div>
    </div>`;
    wrap.querySelector("#level-test-start-btn")?.addEventListener("click", () => { wrap.innerHTML = `<div style="padding:18px;border-radius:16px;background:rgba(15,23,42,0.95);border:2px solid #34d399;text-align:center;"><strong style="color:#34d399;">اختبار المستوى هيتفعل قريباً</strong></div>`; });
    wrap.querySelector("#level-test-back-btn")?.addEventListener("click", () => renderRoadmapView());
}

// === HOME HERO STATS ===
function renderHomeHeroStats() {
    if (!$("hero-xp")) return;
    const gamData = loadGamificationData();
    const roadmap = loadRoadmapData();
    const level = CEFR_LEVELS[Math.min(roadmap.currentLevelIndex, CEFR_LEVELS.length - 1)];
    if ($("hero-xp")) $("hero-xp").textContent = String(gamData.xp || 0);
    if ($("hero-streak")) $("hero-streak").textContent = String(gamData.streak || 0);
    if ($("hero-words")) $("hero-words").textContent = String((state.vault || []).length);
    if ($("hero-verbs")) $("hero-verbs").textContent = String((state.verbs || []).length);
    if ($("hero-level")) $("hero-level").textContent = level.short || "A0";
}
// ============================================================================
// [17] SESSION BUILDER — AI GENERATION (AUTO COUNTS) + EDIT + TRANSLATE + SAVE
// ============================================================================
const CUSTOM_SESSIONS_STORAGE_KEY = "deutsch_studio_custom_sessions_v1";
let sessionBuilderDraft = null;

function loadCustomSessions() {
    try {
        const raw = localStorage.getItem(CUSTOM_SESSIONS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
}

function saveCustomSessions(list) {
    try { localStorage.setItem(CUSTOM_SESSIONS_STORAGE_KEY, JSON.stringify(Array.isArray(list) ? list : [])); } catch (_) { }
}

function getSessionBuilderDraft() {
    if (sessionBuilderDraft) return sessionBuilderDraft;
    sessionBuilderDraft = {
        id: `custom-session-${Date.now()}`,
        title: "",
        level: "A0",
        topic: "",
        scene: { title: "", subtitle: "", description: "", scenePrompt: "" },
        dialogue: [],
        words: [],
        verbs: [],
        sentences: [],
        generated: false,
        generatedAt: null
    };
    return sessionBuilderDraft;
}

function resetSessionBuilderDraft() { sessionBuilderDraft = null; }

// ✅ حساب الأعداد التلقائية حسب المستوى
function getAutoSessionCounts() {
    const { level, progress, current } = getLevelProgress();
    const wordsRemaining = Math.max(0, level.requirements.words - (current.words || 0));
    const verbsRemaining = Math.max(0, level.requirements.verbs - (current.verbs || 0));
    const sentencesRemaining = Math.max(0, level.requirements.sentences - (current.sentences || 0));

    // عدد الجلسات المتبقية في المستوى
    const sessionsRemaining = Math.max(1, Math.ceil(wordsRemaining / 20));

    // عدد الكلمات في الجلسة = المتبقي / عدد الجلسات (بحد أقصى 20، بحد أدنى 5)
    const wordsPerSession = Math.max(5, Math.min(20, Math.ceil(wordsRemaining / sessionsRemaining)));
    const verbsPerSession = Math.max(2, Math.min(8, Math.ceil(verbsRemaining / sessionsRemaining)));
    const sentencesPerSession = Math.max(1, Math.min(5, Math.ceil(sentencesRemaining / sessionsRemaining)));
    const dialogueLines = Math.max(12, Math.min(30, wordsPerSession + 4));

    return {
        level: level.id,
        levelName: level.name,
        wordsRemaining,
        verbsRemaining,
        sentencesRemaining,
        sessionsRemaining,
        wordsPerSession,
        verbsPerSession,
        sentencesPerSession,
        dialogueLines,
        currentWords: current.words || 0,
        currentVerbs: current.verbs || 0,
        currentSentences: current.sentences || 0
    };
}

function renderSessionBuilderView() {
    const wrap = $("session-builder-wrap");
    if (!wrap) return;
    const draft = getSessionBuilderDraft();
    const auto = getAutoSessionCounts();

    wrap.innerHTML = `
    <div style="padding:16px;border-radius:16px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:#38bdf8;font-size:16px;">🎬 إنشاء جلسة جديدة</strong>
        <span style="font-size:12px;color:#94a3b8;">AI + تعديل يدوي + ترجمة</span>
      </div>

      <div style="padding:12px;border-radius:12px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);display:flex;flex-direction:column;gap:10px;">
        <div>
          <label style="font-size:12px;color:#cbd5e1;display:block;margin-bottom:4px;">📝 الموضوع (اكتب أي موضوع — AI هيولّد الجلسة):</label>
          <input type="text" id="sb-topic-input" value="${escapeHtml(draft.topic)}" placeholder="مثال: في المطعم / في الفندق / في العمل" style="width:100%;padding:10px 12px;border-radius:9px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);font-size:14px;" />
        </div>

        <div style="padding:10px 12px;border-radius:10px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.3);font-size:12px;color:#bae6fd;line-height:1.8;">
          <strong>🎯 معلومات تلقائية:</strong><br/>
          المستوى الحالي: <strong>${escapeHtml(auto.levelName)}</strong><br/>
          كلمات: ${auto.currentWords} / ${auto.requirements?.words || '—'} — فاضل <strong>${auto.wordsRemaining}</strong> كلمة<br/>
          أفعال: ${auto.currentVerbs} — فاضل <strong>${auto.verbsRemaining}</strong><br/>
          جمل: ${auto.currentSentences} — فاضل <strong>${auto.sentencesRemaining}</strong><br/>
          الجلسة القادمة: <strong>${auto.wordsPerSession} كلمة + ${auto.verbsPerSession} فعل + ${auto.sentencesPerSession} جملة</strong>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
          <button type="button" id="sb-generate-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#a78bfa);color:#020617;font-weight:800;cursor:pointer;">🤖 ولّد المحتوى بـ AI</button>
          ${draft.generated ? `<button type="button" id="sb-reset-btn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(248,113,113,0.4);background:rgba(127,29,29,0.22);color:#fca5a5;font-weight:700;cursor:pointer;">🗑️ مسح</button>` : ""}
        </div>
        <div id="sb-status" style="font-size:12px;color:#94a3b8;text-align:center;min-height:18px;"></div>
      </div>

      ${draft.generated ? renderSessionBuilderDraftSections(draft) : ""}

      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:6px;">
        ${draft.generated ? `
          <button type="button" id="sb-save-btn" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#38bdf8);color:#020617;font-weight:800;cursor:pointer;">💾 حفظ الجلسة</button>
          <button type="button" id="sb-export-btn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(251,191,36,0.5);background:rgba(245,158,11,0.18);color:#fde68a;font-weight:700;cursor:pointer;">📤 تصدير JSON</button>
        ` : ""}
        <button type="button" id="sb-back-btn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.85);color:#cbd5e1;font-weight:700;cursor:pointer;">↩️ رجوع</button>
      </div>
    </div>`;

    bindSessionBuilderEvents();
}

function renderSessionBuilderDraftSections(draft) {
    const dialogueHtml = (draft.dialogue || []).map((l, idx) => `
      <div style="padding:10px;border-radius:10px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="color:#c4b5fd;font-size:12px;">سطر ${idx + 1} — ${escapeHtml(l.speaker || "")}</strong>
          <button type="button" class="sb-del-dialogue-btn" data-di="${idx}" style="padding:3px 8px;border-radius:6px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.25);color:#fca5a5;font-size:11px;font-weight:700;cursor:pointer;">✕ حذف</button>
        </div>
        <input type="text" class="sb-edit-dialogue-de" data-di="${idx}" dir="ltr" value="${escapeHtml(l.de || "")}" style="width:100%;padding:6px 10px;border-radius:8px;background:#0f172a;color:#38bdf8;border:1px solid rgba(148,163,184,0.3);font-weight:700;" />
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <input type="text" class="sb-edit-dialogue-ar" data-di="${idx}" value="${escapeHtml(l.ar || "")}" placeholder="الترجمة العربية" style="flex:1;min-width:180px;padding:6px 10px;border-radius:8px;background:#0f172a;color:#cbd5e1;border:1px solid rgba(148,163,184,0.3);" />
          <button type="button" class="sb-translate-btn" data-type="dialogue" data-idx="${idx}" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-size:11px;font-weight:700;cursor:pointer;">🔄 ترجمة</button>
        </div>
      </div>`).join("");

    const wordsHtml = (draft.words || []).map((w, idx) => `
      <div style="padding:8px 10px;border-radius:8px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <input type="text" class="sb-edit-word-article" data-wi="${idx}" value="${escapeHtml(w.article || "der")}" style="width:60px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#60a5fa;border:1px solid rgba(148,163,184,0.3);" />
        <input type="text" class="sb-edit-word-word" data-wi="${idx}" dir="ltr" value="${escapeHtml(w.word || "")}" style="flex:1;min-width:100px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#38bdf8;border:1px solid rgba(148,163,184,0.3);font-weight:700;" />
        <input type="text" class="sb-edit-word-meaning" data-wi="${idx}" value="${escapeHtml(w.meaning || "")}" placeholder="المعنى" style="flex:1;min-width:120px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#fbbf24;border:1px solid rgba(148,163,184,0.3);" />
        <button type="button" class="sb-del-word-btn" data-wi="${idx}" style="padding:5px 10px;border-radius:6px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.25);color:#fca5a5;font-size:11px;font-weight:700;cursor:pointer;">✕</button>
      </div>`).join("");

    const verbsHtml = (draft.verbs || []).map((v, idx) => `
      <div style="padding:8px 10px;border-radius:8px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <input type="text" class="sb-edit-verb-inf" data-vi="${idx}" dir="ltr" value="${escapeHtml(v.infinitive || "")}" style="flex:1;min-width:120px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#fbbf24;border:1px solid rgba(148,163,184,0.3);font-weight:700;" />
          <input type="text" class="sb-edit-verb-meaning" data-vi="${idx}" value="${escapeHtml(v.meaning || "")}" placeholder="المعنى" style="flex:1;min-width:120px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#cbd5e1;border:1px solid rgba(148,163,184,0.3);" />
          <button type="button" class="sb-del-verb-btn" data-vi="${idx}" style="padding:5px 10px;border-radius:6px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.25);color:#fca5a5;font-size:11px;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div style="margin-top:4px;font-size:11px;color:#94a3b8;" dir="ltr">${Object.entries(v.forms || {}).map(([p, f]) => `${p}: ${f}`).join(" | ")}</div>
      </div>`).join("");

    const sentencesHtml = (draft.sentences || []).map((s, idx) => `
      <div style="padding:8px 10px;border-radius:8px;background:rgba(2,6,23,0.6);border:1px solid rgba(148,163,184,0.15);">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
          <input type="text" class="sb-edit-sent-de" data-si="${idx}" dir="ltr" value="${escapeHtml(s.de || "")}" style="flex:1;min-width:180px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#34d399;border:1px solid rgba(148,163,184,0.3);font-weight:700;" />
          <button type="button" class="sb-del-sent-btn" data-si="${idx}" style="padding:5px 10px;border-radius:6px;border:1px solid rgba(248,113,113,0.5);background:rgba(127,29,29,0.25);color:#fca5a5;font-size:11px;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <input type="text" class="sb-edit-sent-ar" data-si="${idx}" value="${escapeHtml(s.ar || "")}" placeholder="الترجمة" style="flex:1;min-width:180px;padding:5px 8px;border-radius:6px;background:#0f172a;color:#cbd5e1;border:1px solid rgba(148,163,184,0.3);" />
          <button type="button" class="sb-translate-btn" data-type="sentence" data-idx="${idx}" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.18);color:#bae6fd;font-size:11px;font-weight:700;cursor:pointer;">🔄 ترجمة</button>
        </div>
      </div>`).join("");

    return `
    <div style="padding:14px;border-radius:12px;background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.4);">
      <strong style="color:#34d399;font-size:14px;">✅ تم التوليد — عدّل أو احذف ما تشاء قبل الحفظ</strong>
    </div>

    <div style="padding:12px;border-radius:12px;background:rgba(167,139,250,0.08);border:1px solid rgba(167,139,250,0.3);display:flex;flex-direction:column;gap:8px;">
      <strong style="color:#a78bfa;font-size:14px;">🎧 الحوار (${(draft.dialogue || []).length} سطر)</strong>
      <div style="display:flex;flex-direction:column;gap:8px;">${dialogueHtml || "<p style='color:#94a3b8;font-size:12px;'>لا يوجد حوار</p>"}</div>
    </div>

    <div style="padding:12px;border-radius:12px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.3);display:flex;flex-direction:column;gap:8px;">
      <strong style="color:#38bdf8;font-size:14px;">📚 الكلمات (${(draft.words || []).length})</strong>
      <div style="display:flex;flex-direction:column;gap:6px;">${wordsHtml || "<p style='color:#94a3b8;font-size:12px;'>لا توجد كلمات</p>"}</div>
    </div>

    <div style="padding:12px;border-radius:12px;background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;">
      <strong style="color:#fbbf24;font-size:14px;">⚡ الأفعال (${(draft.verbs || []).length})</strong>
      <div style="display:flex;flex-direction:column;gap:6px;">${verbsHtml || "<p style='color:#94a3b8;font-size:12px;'>لا توجد أفعال</p>"}</div>
    </div>

    <div style="padding:12px;border-radius:12px;background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.3);display:flex;flex-direction:column;gap:8px;">
      <strong style="color:#34d399;font-size:14px;">💬 الجمل (${(draft.sentences || []).length})</strong>
      <div style="display:flex;flex-direction:column;gap:6px;">${sentencesHtml || "<p style='color:#94a3b8;font-size:12px;'>لا توجد جمل</p>"}</div>
    </div>`;
}
function bindSessionBuilderEvents() {
    $("sb-generate-btn")?.addEventListener("click", generateSessionWithAi);
    $("sb-reset-btn")?.addEventListener("click", () => { resetSessionBuilderDraft(); renderSessionBuilderView(); });
    $("sb-save-btn")?.addEventListener("click", saveSessionBuilderDraft);
    $("sb-export-btn")?.addEventListener("click", exportSessionBuilderDraft);
    $("sb-back-btn")?.addEventListener("click", () => { if (typeof showView === "function") showView("view-home"); });

    // ✅ تعديل الحوار
    document.querySelectorAll(".sb-edit-dialogue-de").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-di")); const d = getSessionBuilderDraft(); if (d.dialogue[i]) d.dialogue[i].de = inp.value; }));
    document.querySelectorAll(".sb-edit-dialogue-ar").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-di")); const d = getSessionBuilderDraft(); if (d.dialogue[i]) d.dialogue[i].ar = inp.value; }));
    document.querySelectorAll(".sb-edit-word-article").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-wi")); const d = getSessionBuilderDraft(); if (d.words[i]) d.words[i].article = inp.value; }));
    document.querySelectorAll(".sb-edit-word-word").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-wi")); const d = getSessionBuilderDraft(); if (d.words[i]) d.words[i].word = inp.value; }));
    document.querySelectorAll(".sb-edit-word-meaning").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-wi")); const d = getSessionBuilderDraft(); if (d.words[i]) d.words[i].meaning = inp.value; }));
    document.querySelectorAll(".sb-edit-verb-inf").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-vi")); const d = getSessionBuilderDraft(); if (d.verbs[i]) d.verbs[i].infinitive = inp.value; }));
    document.querySelectorAll(".sb-edit-verb-meaning").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-vi")); const d = getSessionBuilderDraft(); if (d.verbs[i]) d.verbs[i].meaning = inp.value; }));
    document.querySelectorAll(".sb-edit-sent-de").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-si")); const d = getSessionBuilderDraft(); if (d.sentences[i]) d.sentences[i].de = inp.value; }));
    document.querySelectorAll(".sb-edit-sent-ar").forEach((inp) => inp.addEventListener("input", () => { const i = Number(inp.getAttribute("data-si")); const d = getSessionBuilderDraft(); if (d.sentences[i]) d.sentences[i].ar = inp.value; }));

    // ✅ حذف الحوار
    document.querySelectorAll(".sb-del-dialogue-btn").forEach((btn) => btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-di"));
        const d = getSessionBuilderDraft();
        if (!d.dialogue) return;
        d.dialogue.splice(idx, 1);
        renderSessionBuilderView();
    }));

    // ✅ حذف الكلمات
    document.querySelectorAll(".sb-del-word-btn").forEach((btn) => btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-wi"));
        const d = getSessionBuilderDraft();
        if (!d.words) return;
        d.words.splice(idx, 1);
        renderSessionBuilderView();
    }));

    // ✅ حذف الأفعال
    document.querySelectorAll(".sb-del-verb-btn").forEach((btn) => btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-vi"));
        const d = getSessionBuilderDraft();
        if (!d.verbs) return;
        d.verbs.splice(idx, 1);
        renderSessionBuilderView();
    }));

    // ✅ حذف الجمل
    document.querySelectorAll(".sb-del-sent-btn").forEach((btn) => btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-si"));
        const d = getSessionBuilderDraft();
        if (!d.sentences) return;
        d.sentences.splice(idx, 1);
        renderSessionBuilderView();
    }));

    // ✅ الترجمة
    document.querySelectorAll(".sb-translate-btn").forEach((btn) => btn.addEventListener("click", async () => {
        const type = btn.getAttribute("data-type");
        const idx = Number(btn.getAttribute("data-idx"));
        const d = getSessionBuilderDraft();
        let text = "";
        if (type === "dialogue" && d.dialogue[idx]) text = d.dialogue[idx].de || "";
        if (type === "sentence" && d.sentences[idx]) text = d.sentences[idx].de || "";
        if (!text.trim()) return;
        btn.textContent = "⏳"; btn.disabled = true;
        try {
            const resp = await fetch(`${API_BASE}/api/translate-session-item`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ de: text, type }) });
            if (resp.ok) {
                const data = await resp.json();
                if (data?.ar) {
                    if (type === "dialogue" && d.dialogue[idx]) d.dialogue[idx].ar = data.ar;
                    if (type === "sentence" && d.sentences[idx]) d.sentences[idx].ar = data.ar;
                    renderSessionBuilderView();
                }
            }
        } catch (_) { }
        btn.textContent = "🔄 ترجمة"; btn.disabled = false;
    }));
}
async function generateSessionWithAi() {
    const topic = ($("sb-topic-input")?.value || "").trim();
    if (!topic) {
        const st = $("sb-status");
        if (st) { st.textContent = "⚠️ اكتب الموضوع أولاً."; st.style.color = "#fca5a5"; }
        return;
    }
    const auto = getAutoSessionCounts();
    const st = $("sb-status");
    if (st) { st.textContent = `⏳ جاري توليد ${auto.wordsPerSession} كلمة + ${auto.verbsPerSession} فعل + ${auto.sentencesPerSession} جملة (مستوى ${auto.level})...`; st.style.color = "#bae6fd"; }

    try {
        const resp = await fetch(`${API_BASE}/api/generate-session`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                topic,
                level: auto.level,
                wordCount: auto.wordsPerSession,
                verbCount: auto.verbsPerSession,
                sentenceCount: auto.sentencesPerSession,
                dialogueLines: auto.dialogueLines
            })
        });
        if (!resp.ok) {
            const err = await resp.text().catch(() => "");
            throw new Error(`HTTP ${resp.status} ${err.slice(0, 200)}`);
        }
        const data = await resp.json();
        if (data?.session) {
            sessionBuilderDraft = { ...data.session, topic, level: auto.level, generated: true, generatedAt: Date.now() };
            renderSessionBuilderView();
            const st2 = $("sb-status");
            if (st2) { st2.textContent = "✅ تم التوليد! راجع وعدّل ثم احفظ."; st2.style.color = "#34d399"; }
        } else {
            throw new Error("لم يتم إرجاع جلسة.");
        }
    } catch (err) {
        if (st) { st.textContent = `❌ فشل التوليد: ${err.message || err}`; st.style.color = "#fca5a5"; }
    }
}
function saveSessionBuilderDraft() {
    const draft = getSessionBuilderDraft();
    const st = $("sb-status");

    if (!draft || !draft.generated) {
        if (st) { st.textContent = "⚠️ لازم تولّد الجلسة الأول (اضغط 🤖 ولّد المحتوى)."; st.style.color = "#fca5a5"; }
        return;
    }

    const hasContent = (draft.dialogue && draft.dialogue.length) || (draft.words && draft.words.length) || (draft.verbs && draft.verbs.length) || (draft.sentences && draft.sentences.length);
    if (!hasContent) {
        if (st) { st.textContent = "⚠️ الجلسة فاضية — لازم يكون فيها محتوى."; st.style.color = "#fca5a5"; }
        return;
    }

    const list = loadCustomSessions();
    const existingIdx = list.findIndex((s) => s.id === draft.id);

    // ✅ ترتيب الجلسة = بعد الرسمية + المخصصة
    if (!draft.order) {
        const officialCount = (sessionsCache || []).length || 1;
        draft.order = officialCount + list.length + 1;
    }

    if (existingIdx >= 0) {
        list[existingIdx] = draft;
    } else {
        list.push(draft);
    }

    saveCustomSessions(list);
    customSessionsCache = list;

    // ✅ مش هنصفر sessionsCache — عشان الجلسات الرسمية تفضل موجودة
    // ✅ الجلسة الجديدة هتظهر في loadAllSessions (official + custom)

    if (st) {
        st.textContent = `✅ تم حفظ الجلسة بنجاح! (ترتيب #${draft.order}) — كل الجلسات محفوظة.`;
        st.style.color = "#34d399";
    }
    console.log("[SessionBuilder] Saved:", draft.id, "order:", draft.order, "total custom:", list.length);
}
// ============================================================================
// SESSION QUIZ UPGRADE: PERSISTENCE, SHUFFLE, TTS & TYPING + CHAR BAR
// ============================================================================
const SESSION_QUIZ_STORAGE_KEY = "deutsch_studio_session_quiz_v1";
const DE_EXTRA_CHARS = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];

function shuffleArray(list = []) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function normalizeGermanAnswer(str = "") {
    return String(str || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function buildShuffledSessionQuiz(rawQuestions = [], sessionId = "default") {
    const prevMemory = loadSessionQuizMemory();
    const recentIds = new Set(prevMemory.lastQuestionIdsBySession?.[sessionId] || []);

    // تفضيل الأسئلة التي لم تظهر في المحاولة السابقة ثم خلط الباقي
    const fresh = shuffleArray(rawQuestions.filter((q) => !recentIds.has(q.id)));
    const repeat = shuffleArray(rawQuestions.filter((q) => recentIds.has(q.id)));
    const ordered = [...fresh, ...repeat].map((q) => ({
        ...q,
        options: Array.isArray(q.options) ? shuffleArray(q.options) : q.options
    }));

    return ordered;
}

function loadSessionQuizMemory() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_QUIZ_STORAGE_KEY) || "{}");
    } catch (_) {
        return {};
    }
}

function saveSessionQuizState(sessionId, payload) {
    const mem = loadSessionQuizMemory();
    mem.activeBySession = mem.activeBySession || {};
    mem.activeBySession[sessionId] = {
        ...payload,
        updatedAt: Date.now()
    };
    try {
        localStorage.setItem(SESSION_QUIZ_STORAGE_KEY, JSON.stringify(mem));
    } catch (_) { }
}

function clearActiveSessionQuizState(sessionId, questionIds = []) {
    const mem = loadSessionQuizMemory();
    mem.lastQuestionIdsBySession = mem.lastQuestionIdsBySession || {};
    mem.lastQuestionIdsBySession[sessionId] = questionIds.slice(-12);
    if (mem.activeBySession) {
        delete mem.activeBySession[sessionId];
    }
    try {
        localStorage.setItem(SESSION_QUIZ_STORAGE_KEY, JSON.stringify(mem));
    } catch (_) { }
}

function speakGermanQuizWord(text) {
    const clean = String(text || "").trim();
    if (!clean) return;
    if (typeof stopAllAudio === "function") stopAllAudio();
    if (typeof playBrowserGermanFallback === "function") {
        playBrowserGermanFallback(clean, 0.85, state.readerVoiceGender || "auto");
        return;
    }
    if ("speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = "de-DE";
        utter.rate = state.readerSpeed || 1.0;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
    }
}

function insertCharAtCursor(inputEl, char) {
    if (!inputEl) return;
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;
    const before = inputEl.value.slice(0, start);
    const after = inputEl.value.slice(end);
    inputEl.value = before + char + after;
    const nextPos = start + char.length;
    inputEl.focus();
    inputEl.setSelectionRange(nextPos, nextPos);
    inputEl.dispatchEvent(new Event("input", { bubbles: true }));
}

function renderGermanCharBar(targetInputId, statusElId) {
    const bar = document.createElement("div");
    bar.className = "de-char-bar";
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;";

    const label = document.createElement("span");
    label.textContent = "حروف ألمانية:";
    label.style.cssText = "font-size:12px;opacity:0.85;margin-inline-end:4px;";
    bar.appendChild(label);

    DE_EXTRA_CHARS.forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = ch;
        btn.title = `إدراج ${ch}`;
        btn.style.cssText = "padding:4px 10px;border-radius:8px;font-weight:700;cursor:pointer;";
        btn.addEventListener("click", () => {
            const input = document.getElementById(targetInputId);
            insertCharAtCursor(input, ch);
            if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(ch).catch(() => { });
            }
            const status = document.getElementById(statusElId);
            if (status) status.textContent = `تم إدراج "${ch}" (ونُسخ للحافظة)`;
        });
        bar.appendChild(btn);
    });

    return bar;
}

function createSessionQuizController({ containerId, sessionId, rawQuestions, onFinish }) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const mem = loadSessionQuizMemory();
    const saved = mem.activeBySession?.[sessionId];

    let quizState = saved && Array.isArray(saved.questions) && saved.questions.length
        ? saved
        : {
            questions: buildShuffledSessionQuiz(rawQuestions, sessionId),
            index: 0,
            correctCount: 0,
            answeredIds: [],
            results: {}
        };

    function persist() {
        saveSessionQuizState(sessionId, quizState);
    }

    function render() {
        const { questions, index, correctCount } = quizState;
        if (!questions.length) {
            container.innerHTML = "<p>لا توجد أسئلة متاحة لهذه الجلسة.</p>";
            return;
        }

        if (index >= questions.length) {
            clearActiveSessionQuizState(sessionId, questions.map((q) => q.id));
            container.innerHTML = `
                <div class="quiz-done-box">
                    <h3>أحسنت! أنهيت اختبار الجلسة</h3>
                    <p>النتيجة: ${correctCount} / ${questions.length}</p>
                    <button type="button" id="restart-shuffled-quiz-btn">بدء جلسة جديدة بأسئلة مختلفة</button>
                </div>
            `;
            document.getElementById("restart-shuffled-quiz-btn")?.addEventListener("click", () => {
                quizState = {
                    questions: buildShuffledSessionQuiz(rawQuestions, sessionId),
                    index: 0,
                    correctCount: 0,
                    answeredIds: [],
                    results: {}
                };
                persist();
                render();
            });
            if (typeof onFinish === "function") onFinish(quizState);
            return;
        }

        const q = questions[index];
        const isTyping = q.type === "typing";
        const spokenText = q.germanText || q.word || "";

        container.innerHTML = `
            <div class="quiz-card">
                <div class="quiz-meta" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span>اختبار الجلسة — ${index + 1} / ${questions.length}</span>
                    <span>${correctCount} ✅</span>
                </div>

                <div class="quiz-prompt-row" style="display:flex;align-items:center;gap:10px;margin:12px 0;">
                    <h3 style="margin:0;">${escapeHtml(q.prompt)}</h3>
                    ${spokenText ? `<button type="button" id="quiz-speak-btn" title="نطق الكلمة">🔊 انطق</button>` : ""}
                </div>

                <div id="quiz-body"></div>
                <div id="quiz-feedback" style="margin-top:10px;font-weight:700;"></div>
                <div id="quiz-char-status" style="font-size:12px;opacity:0.8;margin-top:4px;"></div>
            </div>
        `;

        document.getElementById("quiz-speak-btn")?.addEventListener("click", () => {
            speakGermanQuizWord(spokenText);
        });

        const body = document.getElementById("quiz-body");
        const feedback = document.getElementById("quiz-feedback");

        const advance = (isCorrect, userAnswer) => {
            if (!quizState.results[q.id]) {
                quizState.results[q.id] = { correct: isCorrect, userAnswer };
                if (isCorrect) quizState.correctCount += 1;
            }
            feedback.textContent = isCorrect
                ? "✅ إجابة صحيحة!"
                : `❌ الإجابة الصحيحة: ${q.answer}`;

            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.textContent = index + 1 < questions.length ? "السؤال التالي ←" : "إنهاء الاختبار";
            nextBtn.style.marginTop = "12px";
            nextBtn.addEventListener("click", () => {
                quizState.index += 1;
                persist();
                render();
            });
            body.appendChild(nextBtn);
            persist();
        };

        if (isTyping) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = "quiz-typing-input";
            input.dir = "ltr";
            input.placeholder = "اكتب الكلمة أو الجملة بالألمانية...";

            const submitBtn = document.createElement("button");
            submitBtn.type = "button";
            submitBtn.textContent = "تحقق";
            submitBtn.style.marginTop = "8px";

            body.appendChild(input);
            body.appendChild(renderGermanCharBar("quiz-typing-input", "quiz-char-status"));
            body.appendChild(submitBtn);

            const checkTyping = () => {
                const ok = normalizeGermanAnswer(input.value) === normalizeGermanAnswer(q.answer);
                input.disabled = true;
                submitBtn.disabled = true;
                advance(ok, input.value);
            };

            submitBtn.addEventListener("click", checkTyping);
            input.addEventListener("keydown", (e) => {
                if (e.key === "Enter") checkTyping();
            });
        } else {
            const grid = document.createElement("div");
            grid.style.cssText = "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;";
            (q.options || []).forEach((opt) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = opt;
                btn.addEventListener("click", () => {
                    grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
                    const ok = normalizeGermanAnswer(opt) === normalizeGermanAnswer(q.answer);
                    advance(ok, opt);
                });
                grid.appendChild(btn);
            });
            body.appendChild(grid);
        }

        persist();
    }

    render();
}
// ============================================================================
// [18] SESSION BUILDER SAVE & DELETE (FINAL FIX)
// ============================================================================

function saveSessionBuilderDraft() {
    const draft = getSessionBuilderDraft();
    const st = $("sb-status");

    if (!draft || !draft.generated) {
        if (st) { st.textContent = "⚠️ لازم تولّد الجلسة الأول (اضغط 🤖 ولّد المحتوى)."; st.style.color = "#fca5a5"; }
        return;
    }

    const hasContent = (draft.dialogue && draft.dialogue.length) || (draft.words && draft.words.length) || (draft.verbs && draft.verbs.length) || (draft.sentences && draft.sentences.length);
    if (!hasContent) {
        if (st) { st.textContent = "⚠️ الجلسة فاضية — لازم يكون فيها محتوى."; st.style.color = "#fca5a5"; }
        return;
    }

    // ✅ ترتيب الجلسة (بعد الجلسات الرسمية)
    if (!draft.order) {
        const officialCount = (sessionsCache || []).length;
        const customList = loadCustomSessions();
        draft.order = officialCount + customList.length + 1;
    }

    // ✅ حفظ في localStorage
    const list = loadCustomSessions();
    const existingIdx = list.findIndex((s) => s.id === draft.id);
    if (existingIdx >= 0) list[existingIdx] = draft;
    else list.push(draft);

    saveCustomSessions(list);
    customSessionsCache = list;

    // ✅ إضافة الجلسة لـ sessionsCache عشان تظهر في "جلسة اليوم"
    if (!sessionsCache) sessionsCache = [];
    const existsInCache = sessionsCache.some((s) => s.id === draft.id);
    if (!existsInCache) {
        sessionsCache.push(draft);
    }
    sessionsCache.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));

    if (st) {
        st.textContent = `✅ تم حفظ الجلسة بنجاح! (ترتيب #${draft.order}) — هتلاقيها في "جلسة اليوم".`;
        st.style.color = "#34d399";
    }
    console.log("[SessionBuilder] Saved:", draft.id, "order:", draft.order, "total sessions:", sessionsCache.length);
}