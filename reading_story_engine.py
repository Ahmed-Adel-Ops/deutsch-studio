import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
IMAGES_DIR = BASE_DIR / "story_images"
OUTPUT_JSON = BASE_DIR / "stories_data.json"

DEFAULT_WORD_GLOSSARY = {
    "der": "أداة التعريف للمذكر",
    "die": "أداة التعريف للمؤنث والجمع",
    "das": "أداة التعريف للمحايد",
    "flughafen": "المطار",
    "koffer": "حقيبة السفر",
    "ankunft": "الوصول",
    "ticket": "التذكرة",
    "bahnhof": "محطة القطار",
    "zug": "القطار",
    "uhr": "الساعة",
    "büro": "المكتب",
    "kollege": "الزميل",
    "besprechung": "الاجتماع",
    "frage": "السؤال",
    "antwort": "الإجابة",
    "straße": "الشارع",
    "stadt": "المدينة",
    "abend": "المساء",
    "freund": "الصديق",
    "gespräch": "المحادثة",
    "entscheidung": "القرار",
    "erfolg": "النجاح",
    "reise": "الرحلة",
    "heimat": "الوطن"
}


def build_chapter_svg(title: str, subtitle: str, accent: str, bg_dark: str) -> str:
    safe_title = title.replace("&", "&").replace("<", "<").replace(">", ">")
    safe_sub = subtitle.replace("&", "&").replace("<", "<").replace(">", ">")
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="800" height="320" viewBox="0 0 800 320">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{bg_dark}"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="320" rx="20" fill="url(#g)"/>
  <circle cx="670" cy="70" r="110" fill="{accent}" opacity="0.16"/>
  <circle cx="120" cy="260" r="90" fill="{accent}" opacity="0.14"/>
  <rect x="36" y="36" width="728" height="248" rx="16" fill="none" stroke="{accent}" stroke-opacity="0.45" stroke-width="2"/>
  <text x="72" y="128" fill="#f8fafc" font-family="Segoe UI, Tahoma, sans-serif" font-size="30" font-weight="700">{safe_title}</text>
  <text x="72" y="176" fill="#cbd5e1" font-family="Segoe UI, Tahoma, sans-serif" font-size="20">{safe_sub}</text>
  <rect x="72" y="212" width="170" height="34" rx="8" fill="{accent}" fill-opacity="0.25"/>
  <text x="90" y="235" fill="#e2e8f0" font-family="Segoe UI, Tahoma, sans-serif" font-size="15" font-weight="600">iStoria Reader • DE</text>
</svg>"""


def create_stories_library() -> dict:
    IMAGES_DIR.mkdir(exist_ok=True)

    raw_stories = [
        {
            "id": "story-berlin-path",
            "title": "رحلة أحمد في برلين (A1–A2)",
            "level": "A1–A2",
            "summary": "قصة مقسّمة إلى فصول عن الوصول، التنقل، وبداية العمل في مدينة جديدة.",
            "chapters": [
                {
                    "id": "ch-1",
                    "title": "الفصل 1: الوصول إلى المطار",
                    "imageLabel": "مطار برلين واستلام الحقيبة",
                    "accent": "#38bdf8",
                    "bgDark": "#0c4a6e",
                    "germanText": "Ahmed landet am Flughafen in Berlin. Er nimmt seinen Koffer und sucht den Ausgang. Eine freundliche Mitarbeiterin hilft ihm bei der ersten Frage.",
                    "arabicTranslation": "يهبط أحمد في مطار برلين. يأخذ حقيبته ويبحث عن المخرج. تساعده موظفة ودودة في سؤاله الأول.",
                    "unknownWords": [
                        {"word": "Flughafen", "article": "der", "meaning": "المطار"},
                        {"word": "Koffer", "article": "der", "meaning": "حقيبة السفر"},
                        {"word": "Ausgang", "article": "der", "meaning": "المخرج"},
                        {"word": "Frage", "article": "die", "meaning": "السؤال"}
                    ]
                },
                {
                    "id": "ch-2",
                    "title": "الفصل 2: في محطة القطار",
                    "imageLabel": "محطة القطار وشراء التذكرة",
                    "accent": "#10b981",
                    "bgDark": "#064e3b",
                    "germanText": "Später geht Ahmed zum Bahnhof. Er kauft ein Ticket und wartet auf den Zug. Um acht Uhr fährt der Zug pünktlich ab.",
                    "arabicTranslation": "لاحقاً يذهب أحمد إلى محطة القطار. يشتري تذكرة وينتظر القطار. في الساعة الثامنة ينطلق القطار في موعده.",
                    "unknownWords": [
                        {"word": "Bahnhof", "article": "der", "meaning": "محطة القطار"},
                        {"word": "Ticket", "article": "das", "meaning": "التذكرة"},
                        {"word": "Zug", "article": "der", "meaning": "القطار"},
                        {"word": "Uhr", "article": "die", "meaning": "الساعة"}
                    ]
                },
                {
                    "id": "ch-3",
                    "title": "الفصل 3: أول لقاء في المكتب",
                    "imageLabel": "المكتب والاجتماع الصباحي",
                    "accent": "#f59e0b",
                    "bgDark": "#78350f",
                    "germanText": "Im Büro begrüßt ihn ein Kollege. Nach der kurzen Besprechung gibt Ahmed eine klare Antwort. Am Abend führt ein Spaziergang durch die Stadt zu einem guten Gespräch.",
                    "arabicTranslation": "في المكتب يحييه زميل. بعد الاجتماع القصير يعطي أحمد إجابة واضحة. في المساء تقوده نزهة عبر المدينة إلى حوار جيد.",
                    "unknownWords": [
                        {"word": "Büro", "article": "das", "meaning": "المكتب"},
                        {"word": "Kollege", "article": "der", "meaning": "الزميل"},
                        {"word": "Besprechung", "article": "die", "meaning": "الاجتماع"},
                        {"word": "Antwort", "article": "die", "meaning": "الإجابة"},
                        {"word": "Gespräch", "article": "das", "meaning": "المحادثة"}
                    ]
                }
            ]
        },
        {
            "id": "story-new-chapter",
            "title": "قرارات ومسارات جديدة",
            "level": "A2",
            "summary": "قصة قصيرة عن التخطيط، اتخاذ القرار، والبحث عن فرصة أفضل.",
            "chapters": [
                {
                    "id": "ch-201",
                    "title": "الفصل 1: خطة واضحة",
                    "imageLabel": "كتابة الخطة اليومية",
                    "accent": "#a855f7",
                    "bgDark": "#4c1d95",
                    "germanText": "Jeden Abend schreibt Ahmed einen kurzen Plan für den nächsten Tag. Er lernt neue Wörter und übt das Sprechen in Ruhe.",
                    "arabicTranslation": "كل مساء يكتب أحمد خطة قصيرة لليوم التالي. يتعلم كلمات جديدة ويتدرب على التحدث بهدوء.",
                    "unknownWords": [
                        {"word": "Plan", "article": "der", "meaning": "خطة"},
                        {"word": "Wörter", "article": "die", "meaning": "كلمات"},
                        {"word": "Abend", "article": "der", "meaning": "المساء"}
                    ]
                },
                {
                    "id": "ch-202",
                    "title": "الفصل 2: خطوة نحو الهدف",
                    "imageLabel": "لقاء وصداقة في المدينة",
                    "accent": "#ec4899",
                    "bgDark": "#831843",
                    "germanText": "Mit der Zeit wächst sein Vertrauen. Eine gute Entscheidung bringt Fortschritt und neue Möglichkeiten.",
                    "arabicTranslation": "مع الوقت تزداد ثقته. القرار الجيد يجلب تقدماً وفرصاً جديدة.",
                    "unknownWords": [
                        {"word": "Entscheidung", "article": "die", "meaning": "القرار"},
                        {"word": "Zeit", "article": "die", "meaning": "الوقت"}
                    ]
                }
            ]
        }
    ]

    stories_output = []
    for story in raw_stories:
        enriched_chapters = []
        for ch in story["chapters"]:
            svg_filename = f"{ch['id']}.svg"
            svg_path = IMAGES_DIR / svg_filename
            svg_content = build_chapter_svg(
                ch["title"],
                ch["imageLabel"],
                ch["accent"],
                ch["bgDark"]
            )
            svg_path.write_text(svg_content, encoding="utf-8")

            enriched_chapters.append(
                {
                    **ch,
                    "imageSrc": f"./story_images/{svg_filename}",
                    "imageSvgDataUrl": "data:image/svg+xml;charset=utf-8," + json.dumps(svg_content)[1:-1]
                }
            )
        stories_output.append({**story, "chapters": enriched_chapters})

    payload = {
        "glossary": DEFAULT_WORD_GLOSSARY,
        "stories": stories_output
    }
    OUTPUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return payload


if __name__ == "__main__":
    result = create_stories_library()
    print(f"تم توليد {len(result['stories'])} قصص وحفظها في {OUTPUT_JSON.name}")
