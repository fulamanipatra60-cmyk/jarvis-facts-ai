#!/usr/bin/env python3
"""
Jarvis Facts AI — Optional ₹0 Free 24/7 GitHub Actions Bot
Modes:
  python scripts/jarvis_bot.py --mode brief     (Daily Hinglish Facts research + pure VO script)
  python scripts/jarvis_bot.py --mode comments  (Smart auto-reply; queues ONLY unclear/sensitive comments)

Uses ONLY standard library (urllib, json, os) — zero pip dependencies needed!
Required GitHub Secrets:
  GEMINI_API_KEY          (Free from Google AI Studio)
Optional Secrets for YouTube Auto-Comments & Live Trend Search:
  YT_CLIENT_ID
  YT_CLIENT_SECRET
  YT_REFRESH_TOKEN
  YT_API_KEY              (optional for trend search)
  GEMINI_MODEL            (default: gemini-3.5-flash-lite)
"""

import argparse
import datetime
import json
import os
import random
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRIEF_PATH = ROOT / "data" / "daily_brief.json"
COMMENTS_PATH = ROOT / "data" / "pending_comments.json"
CHANNEL_SNAPSHOT_PATH = ROOT / "data" / "channel_snapshot.json"

CATEGORIES = [
    "Science, Space & Tech",
    "Psychology & Human Brain",
    "Mystery, Dark & Unsolved",
    "History & World / Country",
    "Random Mind-Blowing / Trending",
]

GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"
FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash"]

YOUTUBE_KNOWLEDGE_BASE = (
    "YOUTUBE 2026-2027 POLICIES, YPP & GROWTH RULES:\n"
    "- YPP Tier 1: 500 subs + 3 public uploads/90d + (3M qualified Shorts/90d OR 3,000 watch hrs/12mo).\n"
    "- YPP Tier 2 (Full Ads): Through Jan 31, 2027 = 1,000 subs + (10M Shorts/90d OR 4,000 hrs/12mo). "
    "FROM FEB 1, 2027 (new applicants) = 1,000 subs + (20M Shorts/90d OR 8,000 hrs/365d). "
    "Ongoing Shorts Creator Pool = rolling 10M/90d (45% creator share on engaged views).\n"
    "- Inauthentic & Reused Content: AI is NOT banned, but generic/repetitive template slideshows, copied shock-bait, "
    "and AI personas on sensitive topics fail YPP. Custom motion graphics + original Hinglish VO = SAFE. "
    "Whole-channel review; never delete videos before appealing (21d appeal / 90d reapply).\n"
    "- AI Disclosure: Toggle only for realistic AI faces/voices/real events (not stylized motion graphics).\n"
    "- Shorts Format: Up to 3 min vertical/square, BUT >60s Shorts with Content ID music get BLOCKED globally. "
    "Viral Facts sweet spot = 30-45s.\n"
    "- Strikes & Safety: 3 active Copyright/Community strikes (90d) = permanent termination. Avoid misleading clickbait, "
    "profanity/graphic gore (Yellow $), fake engagement, or unverified claims. '10 sec / credit' is a myth.\n"
    "- Growth Playbook: Hook first 1-2s (70%+ stayed), 85-110%+ avg % viewed on 30-45s Shorts, shares/comments, "
    "fresh non-template series, then Long-form bridge (55% ad share, higher RPM)."
)


def http_json(url: str, *, method: str = "GET", headers: dict | None = None, payload: dict | None = None, form: dict | None = None) -> dict:
    hdrs = dict(headers or {})
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/json")
    elif form is not None:
        data = urllib.parse.urlencode(form).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/x-www-form-urlencoded")

    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    with urllib.request.urlopen(req, timeout=40) as resp:
        return json.loads(resp.read().decode("utf-8"))


def call_gemini(prompt: str, *, system: str = "", json_mode: bool = False) -> str:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY secret missing.")
    body: dict = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.8},
    }
    if json_mode:
        body["generationConfig"]["responseMimeType"] = "application/json"
    if system:
        body["systemInstruction"] = {"parts": [{"text": system}]}

    candidates = [GEMINI_MODEL] + [m for m in FALLBACK_MODELS if m != GEMINI_MODEL]
    last_err: Exception | None = None
    last_code: int = 0
    for attempt in range(2):
        if attempt == 1:
            time.sleep(1.5)
        for model in candidates:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{urllib.parse.quote(model)}:generateContent?key={urllib.parse.quote(api_key)}"
            try:
                data = http_json(url, method="POST", payload=body)
                return data["candidates"][0]["content"]["parts"][0]["text"]
            except urllib.error.HTTPError as exc:
                last_err = exc
                last_code = exc.code
                if exc.code in {404, 429, 500, 503}:
                    print(f"[warn] model {model} returned {exc.code}, trying fallback...")
                    continue
                raise
        if last_code not in {429, 500, 503}:
            break
    raise RuntimeError(f"All Gemini models failed: {last_err}")


def parse_json_loose(text: str) -> dict:
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned
        cleaned = cleaned.rsplit("```", 1)[0].strip()
    return json.loads(cleaned)


def get_yt_access_token() -> str | None:
    cid = os.environ.get("YT_CLIENT_ID", "").strip()
    csec = os.environ.get("YT_CLIENT_SECRET", "").strip()
    rtok = os.environ.get("YT_REFRESH_TOKEN", "").strip()
    if not (cid and csec and rtok):
        return None
    data = http_json(
        "https://oauth2.googleapis.com/token",
        method="POST",
        form={
            "client_id": cid,
            "client_secret": csec,
            "refresh_token": rtok,
            "grant_type": "refresh_token",
        },
    )
    return data.get("access_token")


def fetch_trending_titles(category: str, token: str | None) -> list[str]:
    yt_key = os.environ.get("YT_API_KEY", "").strip()
    if not token and not yt_key:
        return []
    q = urllib.parse.quote(f"{category} facts hindi shorts")
    url = f"https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&order=viewCount&maxResults=6&relevanceLanguage=hi&q={q}"
    headers = {}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    else:
        url += f"&key={urllib.parse.quote(yt_key)}"
    try:
        res = http_json(url, headers=headers)
        return [item["snippet"]["title"] for item in res.get("items", []) if "snippet" in item]
    except Exception as exc:
        print(f"[warn] trend search skipped: {exc}")
        return []


def run_daily_brief() -> None:
    category = random.choice(CATEGORIES)
    token = None
    try:
        token = get_yt_access_token()
    except Exception as exc:
        print(f"[warn] token refresh skipped for brief: {exc}")

    trends = fetch_trending_titles(category, token)
    trend_ctx = (
        "Trending Hindi facts titles (inspiration only, pick a fresher fact):\n" + "\n".join(f"- {t}" for t in trends)
        if trends
        else "Pick a genuinely surprising, verifiable fact loved by Indian youth."
    )

    avoid_ctx = ""
    if CHANNEL_SNAPSHOT_PATH.exists():
        try:
            snap = json.loads(CHANNEL_SNAPSHOT_PATH.read_text(encoding="utf-8"))
            recent_titles = [v.get("title", "") for v in snap.get("recent_videos", [])[:8] if v.get("title")]
            if recent_titles:
                avoid_ctx = "\nAlready uploaded on channel (DO NOT repeat):\n" + "\n".join(f"- {t}" for t in recent_titles)
        except Exception:
            pass

    system = (
        "You are Jarvis, a sharp Indian YouTube Shorts Channel Manager for a faceless Hinglish Facts channel. "
        "Your mission is sustainable growth and safe YPP monetization.\n"
        f"{YOUTUBE_KNOWLEDGE_BASE}\n"
        "RULES:\n"
        "1. Language: Natural Roman Hinglish.\n"
        "2. ZERO editing tips! NO camera cues, B-roll, zoom, SFX, or '[visual]' notes. The user is a motion graphics editor and wants ONLY spoken voiceover script.\n"
        "3. Accurate, verifiable facts ONLY with a clear fact_check source. Non-template fresh angle so it is YPP-safe.\n"
        "4. Strong first-line hook (no 'Hello dosto'). Tight 30–45 second sweet spot (75–115 words; max 135 only if needed). Keep dark/mystery facts advertiser-friendly."
    )

    prompt = f"""Pick 1 viral, fresh, YPP-safe fact topic for category: "{category}".
{trend_ctx}{avoid_ctx}

Return ONLY valid JSON:
{{
  "category": "{category}",
  "topic": "string",
  "viral_reason": "short Hinglish line",
  "format": "short",
  "hooks": ["3 alternative opening hooks"],
  "script": "PURE spoken Hinglish voiceover script with line breaks",
  "fact_check": "Source / verification note",
  "titles": ["3 high-CTR titles under 70 chars"],
  "description": "YouTube description + source + hashtags",
  "tags": "comma-separated SEO tags",
  "hashtags": "#tags",
  "thumbnail_text": "2-4 bold words",
  "cross_platform": {{
    "youtube_shorts": {{"score": 0, "note": "short Hinglish note"}},
    "instagram_reels": {{"score": 0, "note": "short Hinglish note"}},
    "facebook_reels": {{"score": 0, "note": "short Hinglish note"}}
  }}
}}"""

    raw = call_gemini(prompt, system=system, json_mode=True)
    brief = parse_json_loose(raw)

    source_origin = f"YouTube Live Trends ({len(trends)} videos) + Gemini" if trends else "Gemini AI Knowledge"
    try:
        critic_prompt = f"""You are a ruthless YouTube Fact-Check, YPP 2026-2027 Monetization & Policy Auditor. Never flatter blindly. Catch weak hooks, bloated length (target 30-45s; warn on >60s music block!), misleading clickbait, unverified claims, Inauthentic/Generic template risk, Reused/Copyright risk, AI disclosure need, or Advertiser-Friendly (Yellow $) risk.

Topic: {brief.get('topic', '')}
Title: {(brief.get('titles') or [''])[0]}
Fact Source: {brief.get('fact_check', '')}
Script:
{brief.get('script', '')}

Return ONLY valid JSON:
{{"verdict":"PASS|WARNING|REJECT","overall_score":0,"scores":{{"hook":0,"retention":0,"title_ctr":0,"accuracy":0,"safety":0}},"why_chosen":"short objective Hinglish line","alerts":["specific mistakes or YPP/policy risks if any"],"auto_fixed":"","fixed_script":"","fixed_title":""}}"""
        v = parse_json_loose(call_gemini(critic_prompt, system=YOUTUBE_KNOWLEDGE_BASE, json_mode=True))
        v["source_origin"] = source_origin
        if v.get("fixed_script") and len(v["fixed_script"].split()) >= 20:
            brief["script"] = v["fixed_script"]
        if v.get("fixed_title") and len(v["fixed_title"]) >= 10:
            brief["titles"] = [v["fixed_title"]] + list(brief.get("titles", []))[1:]
        brief["verification"] = v
    except Exception as exc:
        print(f"[warn] self-verify skipped: {exc}")
        brief["verification"] = {
            "verdict": "WARNING",
            "overall_score": 0,
            "scores": {"hook": "-", "retention": "-", "title_ctr": "-", "accuracy": "-", "safety": "-"},
            "why_chosen": "Auto-verify skipped due to transient API error.",
            "alerts": ["Run Mistake Check in app before publishing."],
            "source_origin": source_origin,
        }

    words = len(brief.get("script", "").split())
    brief["word_count"] = words
    brief["estimated_seconds"] = max(1, round(words / 2.55))
    brief["generated_at"] = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5, minutes=30))).isoformat(timespec="seconds")
    brief["mode"] = "auto"

    BRIEF_PATH.parent.mkdir(parents=True, exist_ok=True)
    BRIEF_PATH.write_text(json.dumps(brief, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[ok] daily brief saved: {brief.get('topic')} ({brief['estimated_seconds']}s, verdict={brief['verification'].get('verdict')})")


def run_auto_comments() -> None:
    token = get_yt_access_token()
    if not token:
        print("[skip] YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN not set; skipping comments.")
        return

    ch_data = http_json(
        "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true",
        headers={"Authorization": f"Bearer {token}"},
    )
    items = ch_data.get("items", [])
    if not items:
        print("[skip] No YouTube channel found for token.")
        return
    ch = items[0]
    channel_id = ch["id"]
    now_ist = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5, minutes=30)))
    now_label = now_ist.strftime("%d %b, %I:%M %p")

    # Fetch up to 10 recent uploaded videos + stats and save channel_snapshot.json
    recent_videos: list[dict] = []
    title_map: dict[str, str] = {}
    uploads_pl = ch.get("contentDetails", {}).get("relatedPlaylists", {}).get("uploads")
    if uploads_pl:
        try:
            pl_items = http_json(
                f"https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId={urllib.parse.quote(uploads_pl)}&maxResults=10",
                headers={"Authorization": f"Bearer {token}"},
            ).get("items", [])
            vid_ids = [it["contentDetails"]["videoId"] for it in pl_items if it.get("contentDetails", {}).get("videoId")]
            if vid_ids:
                v_items = http_json(
                    f"https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id={urllib.parse.quote(','.join(vid_ids))}",
                    headers={"Authorization": f"Bearer {token}"},
                ).get("items", [])
                for v in v_items:
                    vid = v["id"]
                    vtitle = v.get("snippet", {}).get("title", "Untitled")
                    title_map[vid] = vtitle
                    stats = v.get("statistics", {})
                    recent_videos.append({
                        "id": vid,
                        "title": vtitle,
                        "views": f"{int(stats.get('viewCount', 0)):,}",
                        "likes": f"{int(stats.get('likeCount', 0)):,}",
                        "comments": f"{int(stats.get('commentCount', 0)):,}",
                        "duration": v.get("contentDetails", {}).get("duration", ""),
                        "publishedAt": v.get("snippet", {}).get("publishedAt", "")[:10],
                    })
        except Exception as exc:
            print(f"[warn] recent videos fetch skipped: {exc}")

    ch_stats = ch.get("statistics", {})
    ch_snip = ch.get("snippet", {})
    snapshot = {
        "synced_at": now_ist.isoformat(timespec="seconds"),
        "channel": {
            "id": channel_id,
            "title": ch_snip.get("title", ""),
            "handle": ch_snip.get("customUrl", ""),
            "description": ch_snip.get("description", "")[:240],
            "subs": f"{int(ch_stats.get('subscriberCount', 0)):,}",
            "views": f"{int(ch_stats.get('viewCount', 0)):,}",
            "videos": f"{int(ch_stats.get('videoCount', 0)):,}",
            "syncedAt": now_label,
        },
        "recent_videos": recent_videos,
    }
    CHANNEL_SNAPSHOT_PATH.parent.mkdir(parents=True, exist_ok=True)
    CHANNEL_SNAPSHOT_PATH.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    existing = {"pending_review": [], "auto_replied": []}
    if COMMENTS_PATH.exists():
        try:
            existing = json.loads(COMMENTS_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass

    # Always strip any legacy demo- comments so only REAL YouTube comments remain
    existing["pending_review"] = [c for c in existing.get("pending_review", []) if not str(c.get("id", "")).startswith("demo-")]
    existing["auto_replied"] = [c for c in existing.get("auto_replied", []) if not str(c.get("id", "")).startswith("demo-")]

    known_ids = {c["id"] for c in existing["pending_review"]} | {c["id"] for c in existing["auto_replied"]}

    threads = http_json(
        f"https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&allThreadsRelatedToChannelId={urllib.parse.quote(channel_id)}&maxResults=25&order=time",
        headers={"Authorization": f"Bearer {token}"},
    ).get("items", [])

    replied_count = 0
    queued_count = 0

    for th in threads:
        sn = th.get("snippet", {})
        if sn.get("totalReplyCount", 0) > 0:
            continue
        top = sn.get("topLevelComment", {})
        cid = top.get("id")
        ts = top.get("snippet", {})
        if not cid or cid in known_ids:
            continue
        if ts.get("authorChannelId", {}).get("value") == channel_id:
            continue

        text = ts.get("textOriginal", "").strip()
        author = ts.get("authorDisplayName", "Viewer")
        video_title = title_map.get(sn.get("videoId", ""), "Channel Video")
        if not text:
            continue

        try:
            prompt = f"""Classify this YouTube comment on an Indian Hinglish Facts Shorts channel and write a natural matching reply.
Video title: "{video_title}"
Commenter name: "{author}"
Comment: "{text}"

Rules:
- question -> helpful accurate short Hinglish reply
- funny -> witty friendly Hinglish reply
- praise -> warm thank-you Hinglish reply
- suggestion -> appreciate idea
- Keep it gender-neutral unless commenter uses gendered words (do NOT call everyone "bhai" or "bro").
- unclear_language -> unfamiliar/mixed regional language/slang where you are NOT 100% sure
- sensitive -> asks for personal contact/number/collab/money, controversy, hate, or spam

Return ONLY JSON:
{{"intent":"question|funny|praise|suggestion|unclear_language|sensitive|spam","confidence":0.0,"reason":"short reason if review needed","reply":"1 short friendly Hinglish sentence"}}"""

            cls = parse_json_loose(call_gemini(prompt, json_mode=True))
            intent = cls.get("intent", "unclear_language")
            conf = float(cls.get("confidence", 0.0))
            reply = cls.get("reply", "Comment ke liye thank you! 🙌").strip()

            if intent in {"unclear_language", "sensitive", "spam"} or conf < 0.72:
                existing["pending_review"].insert(0, {
                    "id": cid,
                    "author": author,
                    "video_title": video_title,
                    "text": text,
                    "detected_intent": intent,
                    "reason": cls.get("reason", "Confirm meaning before replying."),
                    "suggested_reply": reply,
                    "confidence": conf,
                    "status": "pending",
                    "timestamp": now_label,
                })
                queued_count += 1
            else:
                http_json(
                    "https://www.googleapis.com/youtube/v3/comments?part=snippet",
                    method="POST",
                    headers={"Authorization": f"Bearer {token}"},
                    payload={"snippet": {"parentId": cid, "textOriginal": reply}},
                )
                existing["auto_replied"].insert(0, {
                    "id": cid,
                    "author": author,
                    "video_title": video_title,
                    "text": text,
                    "detected_intent": intent,
                    "reply_sent": reply,
                    "timestamp": f"Auto · {now_label}",
                })
                replied_count += 1
        except Exception as exc:
            print(f"[warn] comment {cid} skipped/queued: {exc}")
            existing["pending_review"].insert(0, {
                "id": cid,
                "author": author,
                "video_title": video_title,
                "text": text,
                "detected_intent": "review",
                "reason": f"Auto-reply paused: {str(exc)[:80]}",
                "suggested_reply": "Comment ke liye thank you! 🙌",
                "confidence": 0.3,
                "status": "pending",
                "timestamp": now_label,
            })
            queued_count += 1

    # Keep logs lean
    existing["pending_review"] = existing["pending_review"][:40]
    existing["auto_replied"] = existing["auto_replied"][:60]
    existing["updated_at"] = now_ist.isoformat(timespec="seconds")

    COMMENTS_PATH.write_text(json.dumps(existing, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[ok] channel synced ({snapshot['channel']['title']}), auto-replied: {replied_count}, queued: {queued_count}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["brief", "comments"], required=True)
    args = parser.parse_args()
    if args.mode == "brief":
        run_daily_brief()
    else:
        run_auto_comments()


if __name__ == "__main__":
    main()
