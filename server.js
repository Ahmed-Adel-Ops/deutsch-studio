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
import { EdgeTTS } from "node-edge-tts";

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
    "de-DE-FlorianMultilingualNeural",
    "de-DE-SeraphinaMultilingualNeural"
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
const coachAudioJobs = new Map();

function startCoachAudio(feedbackAr) {
    const key = String(feedbackAr || "").trim();
    if (!key) return Promise.resolve(null);

    if (!coachAudioJobs.has(key)) {
        const job = synthesizeCoachVoice({
            feedbackAr: key,
            germanReply: ""
        }).finally(() => {
            setTimeout(() => coachAudioJobs.delete(key), 60000);
        });

        coachAudioJobs.set(key, job);
    }

    return coachAudioJobs.get(key);
}
let workingPythonBin = null;

// ============================================================================
// [03] COACH PROMPT, TRANSLATION & FALLBACK REPLIES
// ============================================================================
function buildGeminiPrompt({ scenario, episodeTitle, episodeContext, targetWords, learnerProfile, messages, userMessage }) {
    const history = Array.isArray(messages)
        ? messages.slice(-4).map((m) => `${m.role === "user" ? "أحمد" : "المدرب"}: ${m.content}`).join("\n")
        : "";

    return [
        "أنت مدرب لغة ألمانية مصري جدع، خفيف الدم وواضح، تتكلم مع أحمد بروح صاحبية مشجعة.",
        "قواعد الرد:",
        "- feedbackAr: ملاحظة أو تشجيع أو تصحيح قصير ومباشر بالعربية المصرية الخفيفة مع إيموجي مناسب. لو أحمد غلط، صحّح له بالمصري ببساطة واذكر الصيغة الألمانية الصحيحة جوه التعليق بشكل طبيعي، من غير ما تحوّل التعليق لدرس قواعد طويل.",
        "- feedbackSpoken: نفس روح feedbackAr لكن مختصر جدًا للنطق، بحد أقصى 14 كلمة، ولو فيه تصحيح اذكر الصيغة الألمانية الصحيحة فقط من غير شرح طويل.",
        "- germanReply: جملة أو سؤال ألماني قصير وطبيعي (مستوى A1/A2) يناسب المشهد ويشجع أحمد يرد.",
        "- germanTranslation: ترجمة عربية واضحة ومباشرة لجملة germanReply.",
        "- nextHint: تلميح عملي قصير بإيموجي يساعد أحمد يكتب أو يقول الجملة الجاية.",
        "- أعد JSON فقط بهذا الشكل:",
        '{"feedbackAr":"...","feedbackSpoken":"...","germanReply":"...","germanTranslation":"...","nextHint":"..."}',
        learnerProfile ? `ملف تعلم أحمد: ${JSON.stringify(learnerProfile).slice(0, 1400)}` : "",
        "- استخدم ملف تعلم أحمد عشان المحادثة تبقى على قده: أغلب كلمات germanReply تكون من كلماته وأفعاله وجمله اللي يعرفها، وكلمة جديدة واحدة بالكتير في كل رد.",
        "- اسأل سؤالًا طبيعيًا واحدًا مبنيًا على آخر جلسة أو مشهد خلّصه، وكأنك صاحبه بيكمل معاه كلام، مش امتحان مفاجئ.",
        "- feedbackSpoken: نفس روح feedbackAr لكن مختصر جدًا للنطق، بحد أقصى 14 كلمة، ولو فيه تصحيح اذكر الصيغة الألمانية الصحيحة فقط من غير شرح طويل.",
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
function pickVoiceList(genderPref = "male") {
    if (genderPref === "female") return ["de-DE-SeraphinaMultilingualNeural"];
    return ["de-DE-FlorianMultilingualNeural"];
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
    const cacheKey = crypto.createHash("sha1").update(`DE_TTS_NODE|${voiceGender}|${voiceList.join(",")}|${rateStr}|${clean}`).digest("hex");

    if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

    for (const voice of voiceList) {
        const tmpFile = path.join(os.tmpdir(), `de_voice_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.mp3`);
        try {
            const tts = new EdgeTTS({
                voice,
                lang: "de-DE",
                outputFormat: "audio-24khz-48kbitrate-mono-mp3",
                rate: rateStr,
                pitch: "default",
                volume: "default",
                timeout: 15000
            });
            await tts.ttsPromise(clean, tmpFile);
            const buf = await fs.readFile(tmpFile);
            if (buf && buf.length > 0) {
                const payload = { audioBase64: buf.toString("base64"), audioMimeType: "audio/mpeg", ttsEngine: `node-edge-tts (${voice})` };
                if (ttsCache.size > 120) { const firstKey = ttsCache.keys().next().value; ttsCache.delete(firstKey); }
                ttsCache.set(cacheKey, payload);
                console.log(`German TTS OK (Node): ${voice}, ${buf.length} bytes`);
                return payload;
            }
        } catch (err) {
            console.error(`German TTS failed (${voice}):`, err?.message || err);
        } finally {
            await fs.unlink(tmpFile).catch(() => { });
        }
    }
    return { audioBase64: "", audioMimeType: "", ttsEngine: "browser-fallback" };
}
function pcmToWavBuffer(pcmBuffer, sampleRate = 24000) {
    const evenLength = pcmBuffer.length - (pcmBuffer.length % 2);
    const trimBytes = Math.min(
        Math.floor(sampleRate * 0.4) * 2,
        Math.floor(evenLength / 4)
    );
    const pcm = Buffer.from(
        pcmBuffer.subarray(0, evenLength - trimBytes)
    );

    // Fade out the last 80ms so playback does not end with a crackle.
    const fadeSamples = Math.min(
        Math.floor(sampleRate * 0.15),
        Math.floor(pcm.length / 2)
    );

    for (let i = 0; i < fadeSamples; i++) {
        const offset = pcm.length - (fadeSamples - i) * 2;
        const factor = 1 - i / fadeSamples;
        const sample = pcm.readInt16LE(offset);
        pcm.writeInt16LE(Math.round(sample * factor), offset);
    }

    // Add 150ms of silence after the speech.
    const silence = Buffer.alloc(Math.floor(sampleRate * 0.15) * 2);
    const data = Buffer.concat([pcm, silence]);

    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + data.length, 4);
    header.write("WAVE", 8);
    header.write("fmt ", 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(1, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(sampleRate * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write("data", 36);
    header.writeUInt32LE(data.length, 40);

    return Buffer.concat([header, data]);
}
async function synthesizeEgyptianEdgeTts(text) {
    const clean = String(text || "")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, " ")
        .replace(/[*_~`#"'“”‘’&<>]+/g, " ")
        .replace(/\bEG\b/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 240);

    if (!clean) {
        return { audioBase64: "", audioMimeType: "", ttsEngine: "none" };
    }

    const edgeVoice = (process.env.AR_VOICE || "ar-EG-ShakirNeural").trim();
    const geminiVoice = (process.env.GEMINI_TTS_VOICE || "Puck").trim();
    const geminiTtsModel = (
        process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts"
    ).trim();

    const cacheKey = crypto
        .createHash("sha1")
        .update(`AR_GEMINI_TTS|${geminiTtsModel}|${geminiVoice}|${clean}`)
        .digest("hex");

    if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

    // 1) الصوت الطبيعي: Gemini TTS بلهجة مصرية
    if (ai) {
        try {
            const prompt =
                "Speak the following text exactly as written, in warm and natural " +
                "Egyptian Arabic with a Cairo dialect, like a friendly young Egyptian " +
                "coach talking to his friend. Use a natural conversational pace, " +
                "human intonation and short natural pauses. Do not use formal Arabic. " +
                "Do not add, remove or explain anything. Text: " + clean;

            const response = await Promise.race([
                ai.models.generateContent({
                    model: geminiTtsModel,
                    contents: [{ parts: [{ text: prompt }] }],
                    config: {
                        responseModalities: ["AUDIO"],
                        speechConfig: {
                            voiceConfig: {
                                prebuiltVoiceConfig: {
                                    voiceName: geminiVoice
                                }
                            }
                        }
                    }
                }),
                new Promise((_, reject) =>
                    setTimeout(() => reject(new Error("Gemini TTS timeout")), 15000)
                )
            ]);

            const inlineData = response.candidates?.[0]?.content?.parts
                ?.find((part) => part.inlineData?.data)?.inlineData;

            if (inlineData?.data) {
                const pcmBuffer = Buffer.from(inlineData.data, "base64");
                const wavBuffer = pcmToWavBuffer(pcmBuffer, 24000);

                const payload = {
                    audioBase64: wavBuffer.toString("base64"),
                    audioMimeType: "audio/wav",
                    ttsEngine: `gemini-tts (${geminiVoice})`
                };

                if (ttsCache.size > 120) {
                    const firstKey = ttsCache.keys().next().value;
                    ttsCache.delete(firstKey);
                }
                ttsCache.set(cacheKey, payload);

                console.log(`Egyptian TTS OK (Gemini): ${wavBuffer.length} bytes`);
                return payload;
            }

            throw new Error("Gemini TTS returned no audio");
        } catch (err) {
            console.error(
                "Gemini Egyptian TTS failed; Edge fallback will be used:",
                err?.message || err
            );
        }
    }

    // 2) البديل الاحتياطي: صوت شاكر من Edge TTS
    const tmpFile = path.join(
        os.tmpdir(),
        `ar_voice_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.mp3`
    );

    try {
        const tts = new EdgeTTS({
            voice: edgeVoice,
            lang: "ar-EG",
            outputFormat: "audio-24khz-48kbitrate-mono-mp3",
            rate: "-5%",
            pitch: "default",
            volume: "default",
            timeout: 15000
        });

        await tts.ttsPromise(clean, tmpFile);

        const buf = await fs.readFile(tmpFile);
        if (!buf || buf.length === 0) {
            throw new Error("Empty audio file");
        }

        const payload = {
            audioBase64: buf.toString("base64"),
            audioMimeType: "audio/mpeg",
            ttsEngine: `node-edge-tts (${edgeVoice})`
        };

        console.log(`Egyptian TTS OK (Edge fallback): ${buf.length} bytes`);
        return payload;
    } catch (err) {
        console.error("Egyptian TTS failed (Edge):", err?.message || err);
        return {
            audioBase64: "",
            audioMimeType: "",
            ttsEngine: "browser-fallback"
        };
    } finally {
        await fs.unlink(tmpFile).catch(() => { });
    }
}
async function synthesizeCoachVoice(reply) {
    const startedAt = Date.now();
    const cleanFeedback = String(reply?.feedbackAr || "")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, " ")
        .replace(/[*_~`#"'“”‘’&<>]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 240);

    const cleanGerman = String(reply?.germanReply || "")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, " ")
        .replace(/[*_~`#"'“”‘’&<>]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 240);

    const geminiVoice = (process.env.GEMINI_TTS_VOICE || "Puck").trim();
    const geminiTtsModel = (process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts").trim();

    const cacheKey = crypto
        .createHash("sha1")
        .update(
            `COACH_FEEDBACK_V4|${geminiTtsModel}|${geminiVoice}|${cleanFeedback}`
        )
        .digest("hex");

    if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

    if (ai && cleanFeedback) {

        try {
            const prompt = cleanFeedback;

            const response = await Promise.race([
                ai.models.generateContent({
                    model: geminiTtsModel,
                    contents: [{
                        parts: [{
                            text: prompt,
                            speechMetadata: {
                                style: "warm, friendly, natural Cairo Egyptian Arabic coach, conversational pace, pronounce embedded German words correctly"
                            }
                        }]
                    }],
                    config: {
                        responseModalities: ["AUDIO"],
                        speechConfig: {
                            voiceConfig: {
                                prebuiltVoiceConfig: {
                                    voiceName: geminiVoice
                                }
                            }
                        }
                    }
                }),
                new Promise((_, reject) =>
                    setTimeout(() => reject(new Error("Gemini coach TTS timeout")), 15000)
                )
            ]);

            const inlineData = response.candidates?.[0]?.content?.parts
                ?.find((part) => part.inlineData?.data)?.inlineData;

            if (!inlineData?.data) {
                throw new Error("Gemini coach TTS returned no audio");
            }

            const wavBuffer = pcmToWavBuffer(
                Buffer.from(inlineData.data, "base64"),
                24000
            );

            const result = {
                combined: true,
                arabicAudio: {
                    audioBase64: wavBuffer.toString("base64"),
                    audioMimeType: "audio/wav",
                    ttsEngine: `gemini-coach-tts (${geminiVoice})`
                },
                germanAudio: {
                    audioBase64: "",
                    audioMimeType: "",
                    ttsEngine: "combined"
                }
            };

            if (ttsCache.size > 120) {
                const firstKey = ttsCache.keys().next().value;
                ttsCache.delete(firstKey);
            }
            ttsCache.set(cacheKey, result);

            console.log(
                `Coach voice OK (Gemini): ${wavBuffer.length} bytes in ${Date.now() - startedAt}ms`
            );
            return result;
        } catch (err) {
            console.error(
                "Gemini combined coach TTS failed; separate fallback will be used:",
                err?.message || err
            );
        }
    }

    const arabicAudio = await synthesizeEgyptianEdgeTts(cleanFeedback);

    return {
        combined: true,
        arabicAudio,
        germanAudio: {
            audioBase64: "",
            audioMimeType: "",
            ttsEngine: "combined"
        }
    };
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
app.post("/api/coach", async (req, res) => {
    const {
        scenario = "airport",
        episodeTitle = "",
        episodeContext = "",
        targetWords = [],
        learnerProfile = null,
        messages = [],
        userMessage = ""
    } = req.body || {};
    const cleanUserMessage = String(userMessage || "").trim();

    if (!cleanUserMessage) {
        return res.status(400).json({ error: "الرسالة مطلوبة." });
    }

    let reply = fallbackReply(cleanUserMessage, scenario);

    if (ai) {
        const prompt = buildGeminiPrompt({
            scenario,
            episodeTitle,
            episodeContext,
            targetWords,
            learnerProfile,
            messages: Array.isArray(messages) ? messages.slice(-4) : [],
            userMessage: cleanUserMessage
        });

        const modelsToTry = [
            ...new Set([
                MODEL,
                "gemini-3.1-flash-lite",
                "gemini-2.5-flash-lite"
            ])
        ];

        for (const modelName of modelsToTry) {
            try {
                console.log(`Trying Gemini model: ${modelName}`);

                const response = await Promise.race([
                    ai.models.generateContent({
                        model: modelName,
                        contents: prompt,
                        config: {
                            responseMimeType: "application/json",
                            maxOutputTokens: 280,
                            temperature: 0.6
                        }
                    }),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error("timeout")), 15000)
                    )
                ]);

                const raw = String(response?.text || "").trim();
                const match = raw.match(/\{[\s\S]*\}/);
                const parsed = JSON.parse(match ? match[0] : raw);

                if (parsed?.germanReply) {
                    reply = {
                        feedbackAr: String(parsed.feedbackAr || reply.feedbackAr),
                        germanReply: String(parsed.germanReply),
                        germanTranslation: String(
                            parsed.germanTranslation || reply.germanTranslation
                        ),
                        nextHint: String(parsed.nextHint || reply.nextHint)
                    };

                    console.log(`Gemini replied with: ${modelName}`);
                    break;
                }
            } catch (err) {
                console.error(
                    `Coach Gemini error (${modelName}):`,
                    err?.message || err
                );
            }

            await new Promise((resolve) => setTimeout(resolve, 800));
        }
    }
    return res.json({
        ...reply,
        audioBase64: "",
        audioMimeType: "",
        ttsEngine: "combined",
        arabicAudioBase64: "",
        arabicAudioMimeType: "",
        arabicTtsEngine: "pending",
        combinedAudio: true,
        audioPending: true
    });

});
app.post("/api/coach-audio", async (req, res) => {
    try {
        const { feedbackAr } = req.body || {};

        if (!feedbackAr) {
            return res.status(400).json({
                ok: false,
                error: "feedbackAr is required"
            });
        }

        const coachAudio = await startCoachAudio(feedbackAr);

        return res.json({
            ok: true,
            arabicAudioBase64: coachAudio.arabicAudio.audioBase64,
            arabicAudioMimeType: coachAudio.arabicAudio.audioMimeType,
            arabicTtsEngine: coachAudio.arabicAudio.ttsEngine,
            combinedAudio: true
        });
    } catch (err) {
        console.error("Coach audio error:", err?.message || err);
        return res.status(500).json({
            ok: false,
            error: "Coach audio failed"
        });
    }
});

// ✅ /api/translate — Gemini فقط (prompt محسّن — قواعد + أمثلة)
app.post("/api/word-info", async (req, res) => {
    const word = String(req.body?.word || "").trim();
    if (!word) return res.status(400).json({ error: "الكلمة مطلوبة." });
    if (!ai) return res.status(500).json({ error: "Gemini API غير مهيأ." });

    const prompt = `أنت قاموس ألماني دقيق. حلل الكلمة الألمانية التالية: "${word}"

أعد JSON فقط بهذا الشكل بالضبط:
{"word":"الكلمة بصورتها الصحيحة مع حرف كبير لو اسم","article":"der أو die أو das أو فارغ لو مش اسم","plural":"صيغة الجمع أو فارغ","meaningAr":"المعنى بالعربية المصرية باختصار","type":"noun أو verb أو adjective أو other"}

قواعد صارمة:
- الأداة لازم تكون الأداة الحقيقية للاسم في الألمانية الفصحى، مش تخمين من نهاية الكلمة.
- أمثلة: T-Shirt أداتها das، وMädchen أداتها das، وZeitung أداتها die، وTisch أداته der.
- لو الكلمة فعل، حط article فارغ وtype يساوي verb وحط الفعل بصيغة المصدر في word.
- لا تضف أي شرح خارج JSON.`;

    try {
        const response = await Promise.race([
            ai.models.generateContent({
                model: MODEL,
                contents: prompt,
                config: { responseMimeType: "application/json" }
            }),
            new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 20000))
        ]);

        const raw = String(response?.text || "").trim();
        const match = raw.match(/\{[\s\S]*\}/);
        const parsed = JSON.parse(match ? match[0] : raw);

        return res.json({
            ok: true,
            word: String(parsed.word || word).trim(),
            article: ["der", "die", "das"].includes(parsed.article) ? parsed.article : "",
            plural: String(parsed.plural || "").trim(),
            meaningAr: String(parsed.meaningAr || "").trim(),
            type: String(parsed.type || "other").trim()
        });
    } catch (err) {
        return res.status(500).json({ error: `فشل فحص الكلمة: ${err.message || err}` });
    }
});
const GDRIVE_REDIRECT_URI = "https://deutsch-studio.onrender.com/api/gdrive/callback";
const GDRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";

app.get("/api/gdrive/auth", (req, res) => {
    const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        redirect_uri: GDRIVE_REDIRECT_URI,
        response_type: "code",
        scope: GDRIVE_SCOPE,
        access_type: "offline",
        prompt: "consent"
    });
    res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

app.get("/api/gdrive/callback", async (req, res) => {
    try {
        const code = String(req.query.code || "");
        if (!code) return res.status(400).send("No code received");
        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                code,
                client_id: process.env.GOOGLE_CLIENT_ID || "",
                client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
                redirect_uri: GDRIVE_REDIRECT_URI,
                grant_type: "authorization_code"
            })
        });
        const data = await tokenRes.json();
        if (!tokenRes.ok || !data.refresh_token) {
            return res.status(500).send("Failed to get refresh token: " + JSON.stringify(data));
        }
        res.send(`<div dir="rtl" style="font-family:sans-serif;padding:24px;line-height:1.8">
          <h2>تم الربط الدائم بنجاح</h2>
          <p>انسخ المفتاح ده وحطه في Render في متغير اسمه <b>GOOGLE_REFRESH_TOKEN</b>، وبعدين اقفل الصفحة دي. ما تبعتهوش لأي حد.</p>
          <textarea readonly style="width:100%;height:90px" onclick="this.select()">${data.refresh_token}</textarea>
        </div>`);
    } catch (err) {
        res.status(500).send("Error: " + (err.message || err));
    }
});
let gdriveServerToken = "";
let gdriveServerTokenExpiresAt = 0;

async function getServerDriveToken() {
    if (gdriveServerToken && gdriveServerTokenExpiresAt > Date.now() + 60000) return gdriveServerToken;
    const resp = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            client_id: process.env.GOOGLE_CLIENT_ID || "",
            client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
            refresh_token: process.env.GOOGLE_REFRESH_TOKEN || "",
            grant_type: "refresh_token"
        })
    });
    const data = await resp.json();
    if (!resp.ok || !data.access_token) throw new Error("Drive token refresh failed");
    gdriveServerToken = data.access_token;
    gdriveServerTokenExpiresAt = Date.now() + (data.expires_in || 3600) * 1000;
    return gdriveServerToken;
}

function requireSyncPassword(req, res, next) {
    const given = String(req.headers["x-sync-password"] || "");
    if (!process.env.SYNC_PASSWORD || given !== process.env.SYNC_PASSWORD) {
        return res.status(401).json({ ok: false, error: "wrong sync password" });
    }
    next();
}

async function findServerDriveFileId(token) {
    const q = encodeURIComponent("name = 'deutsch-studio-sync.json' and trashed = false");
    const resp = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    const data = await resp.json();
    return data.files?.[0]?.id || "";
}

app.post("/api/gdrive/upload", requireSyncPassword, async (req, res) => {
    try {
        const token = await getServerDriveToken();
        const bodyContent = JSON.stringify(req.body || {}, null, 2);
        const fileId = await findServerDriveFileId(token);
        if (!fileId) {
            const boundary = "-------deutsch-studio-boundary-" + Date.now();
            const metadata = { name: "deutsch-studio-sync.json", mimeType: "application/json" };
            const multipartBody =
                `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n` +
                `--${boundary}\r\nContent-Type: application/json\r\n\r\n${bodyContent}\r\n--${boundary}--`;
            const up = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", {
                method: "POST",
                headers: { Authorization: `Bearer ${token}`, "Content-Type": `multipart/related; boundary=${boundary}` },
                body: multipartBody
            });
            if (!up.ok) throw new Error("Upload failed " + up.status);
        } else {
            const up = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(fileId)}?uploadType=media`, {
                method: "PATCH",
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                body: bodyContent
            });
            if (!up.ok) throw new Error("Update failed " + up.status);
        }
        res.json({ ok: true, savedAt: req.body?.savedAt || null });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message || String(err) });
    }
});

app.get("/api/gdrive/download", requireSyncPassword, async (req, res) => {
    try {
        const token = await getServerDriveToken();
        const fileId = await findServerDriveFileId(token);
        if (!fileId) return res.status(404).json({ ok: false, error: "no backup yet" });
        const resp = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!resp.ok) throw new Error("Download failed " + resp.status);
        const data = await resp.json();
        res.json({ ok: true, backup: data });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message || String(err) });
    }
});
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