import asyncio
import base64
import re
from io import BytesIO
import edge_tts
from flask import Flask, jsonify, request

app = Flask(__name__)

# أولوية الأصوات الرجالية (المصري أولاً ثم العربي)
MALE_AR_VOICES = [
    "ar-EG-ShakirNeural",
    "ar-SA-HamedNeural",
    "ar-AE-HamdanNeural",
    "ar-QA-MoazNeural",
    "ar-IQ-BasselNeural",
    "ar-JO-TamerNeural",
    "ar-KW-FahedNeural",
    "ar-LB-RamiNeural",
    "ar-LY-OmarNeural",
    "ar-MA-JamalNeural",
    "ar-OM-AbdullahNeural",
    "ar-SY-LaithNeural",
    "ar-TN-HediNeural",
    "ar-YE-SalehNeural",
]


def clean_arabic_text(text: str) -> str:
    no_emoji = re.sub(
        r"[\U0001F300-\U0001FAFF\u2600-\u27BF\uFE0F\u200D]+",
        " ",
        str(text or ""),
    )
    no_markdown = re.sub(r"[*_~`#]+", " ", no_emoji)
    return re.sub(r"\s+", " ", no_markdown).strip()


async def pick_male_voice(preferred_voice: str | None) -> str:
    if preferred_voice and preferred_voice.strip():
        return preferred_voice.strip()
    try:
        voices = await edge_tts.list_voices()
        available_names = {v.get("ShortName"): v for v in voices}

        # 1) البحث عن صوت رجالي محدد بالاسم
        for candidate in MALE_AR_VOICES:
            if candidate in available_names:
                return candidate

        # 2) البحث عن أي صوت عربي مصنف Male
        for v in voices:
            loc = str(v.get("Locale", "")).lower()
            gender = str(v.get("Gender", "")).lower()
            if loc.startswith("ar") and gender == "male":
                return v["ShortName"]

        # 3) احتياط لأي صوت عربي متاح
        for v in voices:
            if str(v.get("Locale", "")).lower().startswith("ar"):
                return v["ShortName"]
    except Exception:
        pass
    return "ar-EG-ShakirNeural"


async def synthesize_mp3_base64(
    text: str,
    voice: str,
    rate: str = "+8%",
    pitch: str = "+0Hz",
) -> str:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    audio_buffer = BytesIO()
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_buffer.write(chunk["data"])
    audio_buffer.seek(0)
    return base64.b64encode(audio_buffer.read()).decode("utf-8")


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    return response


@app.route("/api/tts-ar", methods=["POST", "OPTIONS"])
def tts_ar():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(silent=True) or {}
    cleaned = clean_arabic_text(data.get("text", ""))
    if not cleaned:
        return jsonify({"error": "النص العربي فارغ بعد التنظيف"}), 400

    voice_param = data.get("voice")
    # سرعة أنشط افتراضياً لتجنب الإحساس بالبطء أو البرود
    rate_param = str(data.get("rate") or "+8%")
    pitch_param = str(data.get("pitch") or "+0Hz")

    try:
        selected_voice = asyncio.run(pick_male_voice(voice_param))
        audio_b64 = asyncio.run(
            synthesize_mp3_base64(
                cleaned,
                selected_voice,
                rate=rate_param,
                pitch=pitch_param,
            )
        )
        return jsonify({
            "audioBase64": audio_b64,
            "audioMimeType": "audio/mpeg",
            "voiceUsed": selected_voice,
            "cleanedText": cleaned,
        })
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3001, debug=False)
