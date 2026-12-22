// ============================================================================
// [01] IMPORTS & APP SETUP
// ============================================================================
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import "dotenv/config";

const execFileAsync = promisify(execFile);
const app = express();

app.use(cors());
app.use(express.json({ limit: "6mb" }));
app.use(express.static(process.cwd()));

// ============================================================================
// [02] ENVIRONMENT & VOICES CONFIG
// ============================================================================
const PORT = Number(process.env.PORT || 3000);
const MODEL = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
const IMAGE_MODEL = (process.env.GEMINI_IMAGE_MODEL || "imagen-3.0-generate-002").trim();
const apiKey = (process.env.GEMINI_API_KEY || "").trim();
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const GERMAN_VOICES = [
    process.env.DE_VOICE?.trim(),
    "de-DE-KatjaNeural",
    "de-DE-AmalaNeural",
    "de-DE-ConradNeural"
].filter(Boolean);

const PYTHON_BINS = [
    process.env.PYTHON_BIN?.trim(),
    "python.exe",
    "python",
    "py",
    path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python313", "python.exe"),
    path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python312", "python.exe"),
    path.join(os.homedir(), "AppData", "Local", "Programs", "Python", "Python311", "python.exe"),
    path.join(os.homedir(), "AppData", "Roaming", "Python", "Python314", "python.exe")
].filter(Boolean);

const ttsCache = new Map();
let workingPythonBin = null;

// ============================================================================
// [03] COACH PROMPT, TRANSLATION & FALLBACK REPLIES
// ============================================================================
function buildGeminiPrompt({ scenario, episodeTitle, episodeContext, targetWords, messages, userMessage }) {
    const history = Array.isArray(messages)
        ? messages.slice(-4).map((m) => `${m.role === "user" ? "أحمد" : "المدرب"}: ${m.content}`).join("\n")
        : "";

    return [
        "أنت مدرب لغة ألمانية مصري جدع، خفيف الدم وواضح، تتكلم مع أحمد بروح صاحبية مشجعة.",
        "قواعد الرد:",
        "- feedbackAr: ملاحظة أو تشجيع أو تصحيح قصير ومباشر بالعربية المصرية الخفيفة مع إيموجي مناسب.",
        "- germanReply: جملة أو سؤال ألماني قصير وطبيعي (مستوى A1/A2) يناسب المشهد ويشجع أحمد يرد.",
        "- germanTranslation: ترجمة عربية واضحة ومباشرة لجملة germanReply.",
        "- nextHint: تلميح عملي قصير بإيموجي يساعد أحمد يكتب أو يقول الجملة الجاية.",
        "- أعد JSON فقط بهذا الشكل:",
        '{"feedbackAr":"...","germanReply":"...","germanTranslation":"...","nextHint":"..."}',
        scenario ? `السيناريو: ${scenario}` : "",
        episodeTitle ? `الدرس: ${episodeTitle}` : "",
        episodeContext ? `تفاصيل الدرس: ${episodeContext}` : "",
        Array.isArray(targetWords) && targetWords.length ? `كلمات الدرس: ${targetWords.join(", ")}` : "",
        history ? `آخر الحوار:\n${history}` : "",
        `أحمد قال: ${userMessage}`
    ].filter(Boolean).join("\n");
}

function fallbackReply(userMessage = "", scenario = "airport") {
    const clean = String(userMessage || "").trim();
    const hasGerman = /[äöüßÄÖÜ]|\b(ich|bin|heiße|komme|hallo|guten|bitte|danke|wo|was|wie|moin|servus)\b/i.test(clean);

    if (!hasGerman) {
        return {
            feedbackAr: "يا صاحبي نورت! 😎 ارمي كلمة أو جملة ألماني ع السريع وخلينا نبدأ المشهد.",
            germanReply: "Hallo! Wie heißt du und wo kommst du her?",
            germanTranslation: "أهلاً! ما اسمك ومن أين أنت؟",
            nextHint: "جرّب تكتب: Ich heiße Ahmed und komme aus Ägypten. ✌️"
        };
    }

    if (scenario === "colleague") {
        return {
            feedbackAr: "عاش يا بطل! 🔥 كمل كلامك مع زميلك في الشغل ببساطة.",
            germanReply: "Schön, dich kennenzulernen! Was machst du heute?",
            germanTranslation: "سعيد بمعرفتك! ماذا تفعل اليوم؟",
            nextHint: "قوله: Ich arbeite heute an meinem Platz. 💼"
        };
    }

    if (scenario === "manager") {
        return {
            feedbackAr: "ممتاز يا صاحبي! 👏 وضّح خطوتك الجاية بثقة واختصار.",
            germanReply: "Das klingt gut. Wie ist dein nächster Schritt?",
            germanTranslation: "يبدو هذا جيداً. ما خطوتك القادمة؟",
            nextHint: "قوله: Zuerst prüfe ich den Plan. 🎯"
        };
    }

    return {
        feedbackAr: "حلو جداً! 😎 استمر كده واديله رد واضح في الجوازات.",
        germanReply: "Haben Sie Ihren Reisepass dabei?",
        germanTranslation: "هل جواز سفرك معك؟",
        nextHint: "قوله: Ja, hier ist mein Reisepass. 🛂"
    };
}

function fallbackTranslate(text = "", direction = "de-to-ar") {
    const clean = String(text || "").trim();
    const lower = clean.toLowerCase();

    if (direction === "ar-to-de") {
        if (clean.includes("اسمي") && clean.includes("مصر")) return "Ich heiße Ahmed und komme aus Ägypten.";
        if (clean.includes("قهوة")) return "Ich möchte bitte einen Kaffee.";
        if (clean.includes("أين مكاني")) return "Wo ist mein Platz?";
        if (clean.includes("جواز السفر")) return "Hier ist mein Reisepass.";
        return "Ich lerne jeden Tag Deutsch.";
    }

    if (lower.includes("ich bin") && (lower.includes("jahre alt") || lower.includes("jahra alt"))) return "أنا عمري ... سنة.";
    if (lower.includes("ich heiße") && lower.includes("ägypten")) return "اسمي أحمد وأنا من مصر.";
    if (lower.includes("kaffee")) return "أريد قهوة من فضلك.";
    if (lower.includes("reisepass")) return "هذا جواز سفري.";
    return "ترجمة مباشرة للنص الألماني.";
}

// ============================================================================
// [04] GERMAN EDGE-TTS SYNTHESIS & CACHE
// ============================================================================
function pickVoiceList(genderPref = "auto") {
    if (genderPref === "male") return ["de-DE-ConradNeural", ...GERMAN_VOICES];
    if (genderPref === "female") return ["de-DE-KatjaNeural", "de-DE-AmalaNeural", ...GERMAN_VOICES];
    return GERMAN_VOICES;
}

async function synthesizeGermanEdgeTts(text, speedRate = 1.12, voiceGender = "auto") {
    const clean = String(text || "")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 240);

    if (!clean) return { audioBase64: "", audioMimeType: "", ttsEngine: "none" };

    const voiceList = pickVoiceList(voiceGender);
    const pct = Math.round((speedRate - 1) * 100);
    const rateStr = `${pct >= 0 ? "+" : ""}${pct}%`;
    const cacheKey = crypto.createHash("sha1").update(`DE_TTS|${voiceGender}|${voiceList.join(",")}|${rateStr}|${clean}`).digest("hex");

    if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

    const tmpFile = path.join(os.tmpdir(), `de_voice_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.mp3`);
    const candidates = workingPythonBin ? [workingPythonBin, ...PYTHON_BINS] : PYTHON_BINS;

    try {
        for (const voice of voiceList) {
            const args = ["-m", "edge_tts", "--voice", voice, `--rate=${rateStr}`, "--pitch=+0Hz", "--text", clean, "--write-media", tmpFile];
            for (const pyBin of candidates) {
                try {
                    await execFileAsync(pyBin, args, { timeout: 4500 });
                    const buf = await fs.readFile(tmpFile);
                    if (buf && buf.length > 0) {
                        workingPythonBin = pyBin;
                        const payload = { audioBase64: buf.toString("base64"), audioMimeType: "audio/mpeg", ttsEngine: `edge-tts (${voice})` };
                        if (ttsCache.size > 120) { const firstKey = ttsCache.keys().next().value; ttsCache.delete(firstKey); }
                        ttsCache.set(cacheKey, payload);
                        return payload;
                    }
                } catch (_) { }
            }
        }
        return { audioBase64: "", audioMimeType: "", ttsEngine: "browser-fallback" };
    } finally {
        await fs.unlink(tmpFile).catch(() => { });
    }
}

// ============================================================================
// [05] SYNC SUMMARY, TRANSLATION & SCENE IMAGE GENERATOR
// ============================================================================
function formatSyncDigest({ episodeTitle = "", words = [], sentences = [] }) {
    const wLines = Array.isArray(words) && words.length ? words.map((w) => `- ${w.word || w} (${w.meaning || ""})`) : ["- لا توجد كلمات"];
    const sLines = Array.isArray(sentences) && sentences.length ? sentences.map((s) => `- ${s.de || s} (${s.ar || ""})`) : ["- لا توجد جمل"];
    return [`الدرس: ${episodeTitle}`, "الكلمات:", ...wLines, "الجمل:", ...sLines].join("\n");
}

function buildFallbackSceneSvg(episodeTitle = "", episodeContext = "", scenePrompt = "") {
    const title = String(episodeTitle || "مشهد الدرس").replace(/[<>&"]/g, "");
    const desc = String(episodeContext || scenePrompt || "").slice(0, 110).replace(/[<>&"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="360" viewBox="0 0 900 360">
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
      <rect width="900" height="360" rx="20" fill="url(#bg)"/>
      <circle cx="740" cy="80" r="120" fill="#38bdf8" fill-opacity="0.14"/>
      <circle cx="150" cy="300" r="150" fill="#22c55e" fill-opacity="0.12"/>
      <text x="450" y="145" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="30" font-weight="bold">${title}</text>
      <text x="450" y="195" text-anchor="middle" fill="#bae6fd" font-family="sans-serif" font-size="18">${desc}</text>
    </svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// ✅ Pollinations.ai (مع Headers) + Unsplash (بديل) + Fallback SVG
async function generateSceneImageFromApi(scenePrompt, episodeTitle = "", episodeContext = "") {
    const promptText = [
        "Realistic photo, high quality, German learning scene",
        scenePrompt || episodeContext || episodeTitle || "German learning scene",
        "no text, no watermark, no logo, natural lighting"
    ].filter(Boolean).join(", ");

    // ✅ 1. Pollinations.ai (مع Headers + Retry)
    for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
            const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=900&height=400&nologo=true&seed=${Date.now() + attempt}`;
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 45000);
            const resp = await fetch(pollinationsUrl, {
                method: "GET",
                signal: controller.signal,
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
                    "Accept-Language": "en-US,en;q=0.9",
                    "Referer": "https://image.pollinations.ai/",
                    "Origin": "https://image.pollinations.ai"
                }
            });
            clearTimeout(timeoutId);
            if (resp.ok) {
                const arrayBuffer = await resp.arrayBuffer();
                if (arrayBuffer && arrayBuffer.byteLength > 1000) {
                    const base64 = Buffer.from(arrayBuffer).toString("base64");
                    const mimeType = resp.headers.get("content-type") || "image/jpeg";
                    return { ok: true, imageDataUrl: `data:${mimeType};base64,${base64}`, source: "pollinations" };
                }
            }
        } catch (_) { }
    }

    // ✅ 2. Unsplash Source (بديل — صور حقيقية)
    try {
        const keywords = String(scenePrompt || episodeTitle || "germany airport").split(/\s+/).filter((w) => w.length > 3).slice(0, 3).join(",");
        const unsplashUrl = `https://source.unsplash.com/900x400/?${encodeURIComponent(keywords)}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 20000);
        const resp = await fetch(unsplashUrl, {
            method: "GET",
            signal: controller.signal,
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            }
        });
        clearTimeout(timeoutId);
        if (resp.ok) {
            const arrayBuffer = await resp.arrayBuffer();
            if (arrayBuffer && arrayBuffer.byteLength > 1000) {
                const base64 = Buffer.from(arrayBuffer).toString("base64");
                const mimeType = resp.headers.get("content-type") || "image/jpeg";
                return { ok: true, imageDataUrl: `data:${mimeType};base64,${base64}`, source: "unsplash" };
            }
        }
    } catch (_) { }

    // ✅ 3. Fallback SVG
    return { ok: true, imageDataUrl: buildFallbackSceneSvg(episodeTitle, episodeContext, scenePrompt), fallback: true };
}

// ============================================================================
// [06] API ROUTES
// ============================================================================
app.get("/api/health", (_req, res) => {
    res.json({ ok: true, port: PORT, hasGeminiKey: Boolean(ai), model: MODEL, imageModel: IMAGE_MODEL });
});

app.post("/api/tts-de", async (req, res) => {
    const text = String(req.body?.text || "").trim();
    const speed = Number(req.body?.speed || 1.12);
    const voiceGender = String(req.body?.voiceGender || "auto").trim();
    if (!text) return res.status(400).json({ error: "النص مطلوب." });
    const clampedSpeed = Number.isFinite(speed) ? Math.min(1.5, Math.max(0.5, speed)) : 1.12;
    const audio = await synthesizeGermanEdgeTts(text, clampedSpeed, voiceGender);
    return res.json(audio);
});

// ✅ /api/translate — Gemini فقط (prompt محسّن — قواعد + أمثلة)
app.post("/api/translate", async (req, res) => {
    const text = String(req.body?.text || "").trim();
    const direction = req.body?.direction === "ar-to-de" ? "ar-to-de" : "de-to-ar";
    if (!text) return res.status(400).json({ error: "النص مطلوب." });

    if (!ai) {
        return res.status(500).json({ error: "Gemini API غير مهيأ." });
    }

    try {
        const prompt = direction === "ar-to-de"
            ? `أنت مترجم محترف. ترجم الجملة العربية التالية إلى الألمانية الصحيحة (مستوى A1/A2).

⚠️ قواعد صارمة:
1. أعد الترجمة فقط — بدون شرح أو علامات اقتباس.
2. اللغات:
   - العربية = Arabisch
   - الألمانية = Deutsch
   - الإنجليزية = Englisch
   - الفرنسية = Französisch
   - الإسبانية = Spanisch
   - الإيطالية = Italienisch
   - التركية = Türkisch
3. الأسماء الصحيحة:
   - القاهرة = Kairo
   - مصر = Ägypten
   - ألمانيا = Deutschland
   - برلين = Berlin
   - الإسكندرية = Alexandria
   - الرياض = Riad
   - جدة = Dschidda
4. أمثلة (مهمة جداً):
   - "أنا أسكن في القاهرة" → "Ich wohne in Kairo."
   - "أنا أسكن في مصر" → "Ich wohne in Ägypten."
   - "أنا أتعلم الإسبانية" → "Ich lerne Spanisch."
   - "أنا أتعلم الألمانية" → "Ich lerne Deutsch."
   - "أنا أتعلم العربية" → "Ich lerne Arabisch."
   - "أنا أعمل" → "Ich arbeite."
   - "اسمي أحمد" → "Ich heiße Ahmed."
   - "عمري 30 سنة" → "Ich bin 30 Jahre alt."
   - "أنا مهندس" → "Ich bin Ingenieur."
   - "أنا مدير تشغيل في متجر إلكتروني" → "Ich bin Betriebsleiter in einem Online-Shop."

الجملة:
${text}`
            : `أنت مترجم محترف. ترجم الجملة الألمانية التالية إلى العربية الصحيحة.

⚠️ قواعد صارمة:
1. أعد الترجمة فقط — بدون شرح أو علامات اقتباس.
2. الأسماء الصحيحة:
   - Ägypten = مصر (مش القاهرة)
   - Kairo = القاهرة
   - Deutschland = ألمانيا
   - Berlin = برلين
   - Alexandria = الإسكندرية
   - Riad = الرياض
   - Dschidda = جدة
3. اللغات:
   - Arabisch = العربية
   - Deutsch = الألمانية
   - Englisch = الإنجليزية
   - Französisch = الفرنسية
   - Spanisch = الإسبانية
   - Italienisch = الإيطالية
   - Türkisch = التركية
4. أمثلة (مهمة جداً):
   - "Ich wohne in Kairo." → "أنا أسكن في القاهرة."
   - "Ich wohne in Ägypten." → "أنا أسكن في مصر."
   - "Ich lerne Spanisch." → "أنا أتعلم الإسبانية."
   - "Ich lerne Deutsch." → "أنا أتعلم الألمانية."
   - "Ich lerne Arabisch." → "أنا أتعلم العربية."
   - "Ich arbeite." → "أنا أعمل."
   - "Ich heiße Ahmed." → "اسمي أحمد."
   - "Ich bin 30 Jahre alt." → "عمري 30 سنة."
   - "Ich bin Ingenieur." → "أنا مهندس."
   - "Ich bin Betriebsleiter in einem Online-Shop." → "أنا مدير تشغيل في متجر إلكتروني."

الجملة:
${text}`;

        const response = await Promise.race([
            ai.models.generateContent({ model: MODEL, contents: prompt }),
            new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000))
        ]);

        const out = String(response?.text || "").trim();
        if (out) return res.json({ ok: true, translation: out });
        return res.status(500).json({ error: "فشل الترجمة." });
    } catch (err) {
        return res.status(500).json({ error: `فشل الترجمة: ${err.message || err}` });
    }
});
// ============================================================================
// [07] SESSION GENERATION & TRANSLATION (NEW)
// ============================================================================
// ✅ /api/generate-session — Gemini (prompt محسّن + retry + timeout أطول)
app.post("/api/generate-session", async (req, res) => {
    const { topic = "", level = "A0", wordCount = 20, verbCount = 5, sentenceCount = 3, dialogueLines = 24 } = req.body || {};
    const cleanTopic = String(topic || "").trim();
    if (!cleanTopic) return res.status(400).json({ error: "الموضوع مطلوب." });

    if (!ai) return res.status(500).json({ error: "Gemini API غير مهيأ." });

    const prompt = buildSessionGenerationPrompt({ topic: cleanTopic, level, wordCount, verbCount, sentenceCount, dialogueLines });

    let lastError = "";
    for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
            const response = await Promise.race([
                ai.models.generateContent({
                    model: MODEL,
                    contents: prompt,
                    config: { responseMimeType: "application/json" }
                }),
                new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 60000))
            ]);

            const raw = String(response?.text || "").trim();
            if (!raw) { lastError = "Empty response"; continue; }

            const match = raw.match(/\{[\s\S]*\}/);
            const parsed = JSON.parse(match ? match[0] : raw);

            if (!parsed || !Array.isArray(parsed.dialogue) || !Array.isArray(parsed.words)) {
                lastError = "Invalid JSON structure";
                continue;
            }

            const safeScene = parsed.scene && typeof parsed.scene === "object"
                ? { title: String(parsed.scene.title || cleanTopic), subtitle: String(parsed.scene.subtitle || ""), description: String(parsed.scene.description || ""), scenePrompt: String(parsed.scene.scenePrompt || "") }
                : { title: cleanTopic, subtitle: "", description: "", scenePrompt: "" };

            const safeDialogue = parsed.dialogue.map((l) => ({ speaker: String(l.speaker || ""), de: String(l.de || ""), ar: String(l.ar || "") }));
            const safeWords = parsed.words.map((w) => ({ word: String(w.word || ""), article: String(w.article || "der"), meaning: String(w.meaning || ""), example: String(w.example || ""), exampleAr: String(w.exampleAr || "") }));
            const safeVerbs = parsed.verbs.map((v) => ({ infinitive: String(v.infinitive || ""), type: ["regular", "irregular", "compound"].includes(v.type) ? v.type : "regular", meaning: String(v.meaning || ""), forms: v.forms && typeof v.forms === "object" ? v.forms : {}, example: String(v.example || ""), exampleAr: String(v.exampleAr || "") }));
            const safeSentences = parsed.sentences.map((s) => ({ de: String(s.de || ""), ar: String(s.ar || "") }));

            return res.json({ ok: true, session: { id: `session-${Date.now()}`, title: `جلسة: ${cleanTopic}`, level, topic: cleanTopic, scene: safeScene, dialogue: safeDialogue, words: safeWords, verbs: safeVerbs, sentences: safeSentences } });
        } catch (err) {
            lastError = err.message || String(err);
        }
    }

    return res.status(500).json({ error: `فشل التوليد: ${lastError}` });
});

function buildSessionGenerationPrompt({ topic, level, wordCount, verbCount, sentenceCount, dialogueLines }) {
    return [
        "أنت مصمم محتوى تعليمي لغة ألمانية للمستوى " + level + ".",
        "المطلوب توليد جلسة كاملة عن الموضوع: \"" + topic + "\".",
        "القواعد الصارمة:",
        "- الحوار (dialogue) لازم يكون بين شخصيات طبيعية (مثلاً أحمد + شخصية ألمانية) — قصير، طبيعي، مش فلسفي.",
        "- كل الكلمات المطلوبة (words) لازم تكون موجودة داخل الحوار (على الأقل 80% منها).",
        "- كل الأفعال المطلوبة (verbs) لازم تكون موجودة داخل الحوار.",
        "- كل الجمل (sentences) لازم تكون من الحوار (مقتبسة أو مبنية عليه).",
        "- اللهجة: ألماني فصيح بسيط (A0/A1).",
        "- الترجمة العربية: واضحة ومصرية مبسطة.",
        "- " + wordCount + " كلمة (مع الأداة der/die/das + المعنى + مثال).",
        "- " + verbCount + " فعل (مع التصريفات كاملة في forms + المعنى + مثال).",
        "- " + sentenceCount + " جملة (مع الترجمة).",
        "- " + dialogueLines + " سطر حوار.",
        "أعد JSON فقط بهذا الشكل:",
        '{"scene":{"title":"","subtitle":"","description":"","scenePrompt":""},"dialogue":[{"speaker":"","de":"","ar":""}],"words":[{"word":"","article":"der","meaning":"","example":"","exampleAr":""}],"verbs":[{"infinitive":"","type":"regular","meaning":"","forms":{"ich":"","du":"","er/sie/es":"","wir":"","ihr":"","sie/Sie":""},"example":"","exampleAr":""}],"sentences":[{"de":"","ar":""}]}'
    ].join("\n");
}

app.post("/api/translate-session-item", async (req, res) => {
    const { de = "", ar = "", type = "dialogue", direction: rawDir = "" } = req.body || {};
    const cleanDe = String(de || "").trim();
    const cleanAr = String(ar || "").trim();

    const direction =
        rawDir === "ar-to-de" || (!cleanDe && cleanAr)
            ? "ar-to-de"
            : "de-to-ar";

    const sourceText = direction === "ar-to-de" ? cleanAr : cleanDe;
    if (!sourceText) return res.status(400).json({ error: "النص مطلوب." });
    if (!ai) return res.status(500).json({ error: "Gemini API غير مهيأ." });

    const typeLabel =
        type === "word"
            ? "كلمة"
            : type === "sentence"
                ? "جملة"
                : type === "dialogue"
                    ? "سطر حوار"
                    : "نص";

    const prompt =
        direction === "ar-to-de"
            ? `ترجم ${typeLabel} العربي التالي إلى ألمانية صحيحة وبسيطة (مستوى A0/A1)، وأعد الجملة الألمانية فقط بدون شرح أو علامات اقتباس:\n${sourceText}`
            : `ترجم ${typeLabel} الألماني التالي إلى العربية المصرية المبسطة، وأعد الترجمة فقط بدون شرح أو علامات اقتباس:\n${sourceText}`;

    try {
        const response = await Promise.race([
            ai.models.generateContent({ model: MODEL, contents: prompt }),
            new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 25000))
        ]);
        const out = String(response?.text || "").trim();
        if (out) {
            return direction === "ar-to-de"
                ? res.json({ ok: true, de: out, translation: out })
                : res.json({ ok: true, ar: out, translation: out });
        }
    } catch (_) { }

    const fallback = fallbackTranslate(sourceText, direction);
    return direction === "ar-to-de"
        ? res.json({ ok: true, de: fallback, translation: fallback, fallback: true })
        : res.json({ ok: true, ar: fallback, translation: fallback, fallback: true });
});

// ============================================================================
// [08] SERVER STARTUP
// ============================================================================
const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server running at http://127.0.0.1:${PORT} | Gemini Key: ${ai ? "Configured" : "Missing"} | Model: ${MODEL}`);
});

server.on("error", (err) => {
    console.error("❌ Server error:", err.message);
});