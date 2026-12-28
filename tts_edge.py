import asyncio
import sys

import edge_tts


async def main():
    if len(sys.argv) != 4:
        raise SystemExit("Usage: tts_edge.py VOICE RATE OUTPUT_FILE")

    voice = sys.argv[1]
    rate = sys.argv[2]
    output_file = sys.argv[3]

    text = sys.stdin.buffer.read().decode("utf-8").strip()
    if not text:
        raise SystemExit("Empty text")

    communicate = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch="+0Hz",
    )
    await communicate.save(output_file)


if __name__ == "__main__":
    asyncio.run(main())