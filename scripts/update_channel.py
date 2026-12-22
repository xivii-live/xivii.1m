#!/usr/bin/env python3
"""Sync XiVii FFx (@xivii.1m) YouTube stats and videos into data/channel.json.

Pure Python standard library — zero external packages required.

Modes:
  1. Official YouTube Data API v3 (when YOUTUBE_API_KEY env var is set):
     Updates exact subscribers, total channel views, video count, avatar,
     all latest videos (up to 50), exact views, likes, durations, and badges.
  2. Free YouTube Atom RSS feed fallback (when no YOUTUBE_API_KEY is set):
     Automatically adds new uploads, updates video titles/dates/views from
     YouTube's public RSS feed, and preserves existing likes/durations.
"""

from __future__ import annotations

import argparse
import copy
import datetime as dt
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "channel.json"
DEFAULT_CHANNEL_ID = "UCzBTJgCoaaUBXzI1cnOZlTQ"

SERIES_RULES = [
    ("solo-leveling", "Solo Leveling", ("sololeveling", "solo leveling", "sungjinwoo", "jinwoo")),
    ("jjk", "Jujutsu Kaisen", ("jujutsukaisen", "jujutsu kaisen", "jjk", "sukuna", "gojo", "yuji")),
    ("dragon-ball", "Dragon Ball", ("dragonball", "dragon ball", "goku", "vegeta", "dbz", "gohan")),
    ("mha", "My Hero Academia", ("myheroacademia", "my hero academia", "mha", "bnha", "dabi", "deku", "bakugo")),
    ("marvel", "Marvel", ("marvel", "avengers", "doomsday", "loki", "rdj", "ironman", "spiderman", "thor")),
    ("naruto", "Naruto", ("naruto", "sasuke", "itachi", "madara", "obito", "kakashi")),
    ("one-piece", "One Piece", ("onepiece", "one piece", "luffy", "zoro", "sanji", "shanks")),
    ("demon-slayer", "Demon Slayer", ("demonslayer", "demon slayer", "kimetsu", "tanjiro", "rengoku", "zenitsu")),
    ("aot", "Attack on Titan", ("attackontitan", "attack on titan", "aot", "eren", "levi", "mikasa")),
    ("bleach", "Bleach", ("bleach", "ichigo", "aizen", "yoruichi")),
    ("chainsaw-man", "Chainsaw Man", ("chainsawman", "chainsaw man", "denji", "makima", "power")),
    ("free-fire", "Free Fire", ("freefire", "free fire", "ffmax", "ffx")),
]


def http_get_text(url: str, timeout: int = 20) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "xivii-1m-site-sync/1.0 (+https://github.com)",
            "Accept": "application/json, application/atom+xml, text/xml;q=0.9, */*;q=0.8",
        },
    )
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except urllib.error.HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
            time.sleep(2**attempt)

    raise RuntimeError(f"Unable to fetch {url} after retries.")


def api_get_json(endpoint: str, params: dict[str, str]) -> dict:
    query = urllib.parse.urlencode(params)
    url = f"https://www.googleapis.com/youtube/v3/{endpoint}?{query}"
    return json.loads(http_get_text(url))


def format_compact(value: int, add_plus: bool = False) -> str:
    if value >= 1_000_000:
        label = f"{value / 1_000_000:.2f}".rstrip("0").rstrip(".") + "M"
    elif value >= 10_000:
        label = f"{value / 1_000:.1f}".rstrip("0").rstrip(".") + "K"
    elif value >= 1_000:
        label = f"{value / 1_000:.2f}".rstrip("0").rstrip(".") + "K"
    else:
        return str(value)
    return f"{label}+" if add_plus else label


def format_views_label(value: int) -> str:
    if value >= 1_000_000:
        return f"{value / 1_000_000:.1f}".rstrip("0").rstrip(".") + "M"
    if value >= 1_000:
        # Match YouTube style (e.g. 1936 -> 1.9K, 3479 -> 3.4K)
        truncated = int(value / 100) / 10
        text = f"{truncated:.1f}".rstrip("0").rstrip(".")
        return f"{text}K"
    return str(value)


def parse_iso_duration(iso_dur: str) -> str:
    m = re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso_dur or "")
    if not m:
        return "Short"
    hours = int(m.group(1) or 0)
    minutes = int(m.group(2) or 0)
    seconds = int(m.group(3) or 0)
    if hours > 0:
        return f"{hours}:{minutes:02d}:{seconds:02d}"
    return f"{minutes}:{seconds:02d}"


def format_date_label(iso_date: str) -> str:
    date_part = (iso_date or "")[:10]
    try:
        parsed = dt.date.fromisoformat(date_part)
        return parsed.strftime("%b %d, %Y").replace(" 0", " ")
    except ValueError:
        return date_part


def detect_series(raw_title: str, description: str = "") -> tuple[str, str]:
    haystack = f"{raw_title} {description}".lower()
    for category, series, keywords in SERIES_RULES:
        if any(k in haystack for k in keywords):
            return category, series
    if "amv" in haystack or "anime" in haystack:
        return "anime", "Anime"
    return "edits", "Edits"


def extract_tags(raw_title: str, fallback_series: str) -> list[str]:
    tags = re.findall(r"#[A-Za-z0-9_]+", raw_title or "")
    seen: list[str] = []
    for tag in tags:
        low = tag.lower()
        if low not in seen:
            seen.append(low)
        if len(seen) >= 4:
            break
    if not seen:
        slug = re.sub(r"[^a-z0-9]+", "", fallback_series.lower())
        if slug:
            seen.append(f"#{slug}")
        seen.append("#amv")
    return seen


def clean_display_title(raw_title: str, series: str) -> str:
    # Remove hashtags and trim common trailing punctuation/symbols
    no_tags = re.sub(r"#\S+", "", raw_title or "")
    # Keep letters, numbers, basic punctuation, spaces
    cleaned = re.sub(r"[^\w\s&:'\-/.,!?()]", "", no_tags, flags=re.ASCII)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" -|•.,")
    if len(cleaned) >= 4:
        return cleaned[:60]
    return f"{series} Edit"


def next_milestone(value: int, milestones: list[int]) -> int:
    for m in milestones:
        if value < m:
            return m
    return max(value, 1)


def compute_ring_percent(value: int, milestones: list[int]) -> int:
    target = next_milestone(value, milestones)
    pct = int(round((value / target) * 100)) if target else 0
    return max(15, min(98, pct))


def assign_badges(videos: list[dict]) -> None:
    if not videos:
        return
    for v in videos:
        v["badge"] = ""

    # Sort copy by date desc to mark newest
    by_date = sorted(videos, key=lambda x: str(x.get("publishedAt", "")), reverse=True)
    by_views = sorted(videos, key=lambda x: int(x.get("views", 0)), reverse=True)
    by_likes = sorted(videos, key=lambda x: int(x.get("likes", 0)), reverse=True)

    used: set[str] = set()
    for label, pool in (
        ("Latest", by_date),
        ("Most Viewed", by_views),
        ("Most Liked", by_likes),
    ):
        for candidate in pool:
            vid = candidate["id"]
            if vid not in used:
                candidate["badge"] = label
                used.add(vid)
                break

    if len(by_views) >= 2:
        for candidate in by_views[1:4]:
            if candidate["id"] not in used and int(candidate.get("views", 0)) >= 1000:
                candidate["badge"] = "Trending"
                break


def update_milestone_label(subs: int) -> str:
    if subs >= 1_000_000:
        return f"{subs // 1_000_000}M+ Subscribers"
    if subs >= 100_000:
        return f"{(subs // 100_000) * 100_000:,}+ Subscribers"
    if subs >= 10_000:
        return f"{(subs // 10_000) * 10_000:,}+ Subscribers"
    if subs >= 1_000:
        return f"{(subs // 1_000) * 1_000:,}+ Subscribers"
    return f"{subs:,} Subscribers"


def parse_public_subscriber_count(html: str) -> int | None:
    labels = re.findall(
        r'"accessibilityLabel"\s*:\s*"([^"]*subscribers[^"]*)"',
        html,
        flags=re.IGNORECASE,
    )
    labels.extend(
        re.findall(
            r'"subscriberCountText"\s*:\s*"([^"]+)"',
            html,
            flags=re.IGNORECASE,
        )
    )
    for label in labels:
        match = re.search(
            r"(?P<count>\d[\d,.]*)\s*(?P<unit>thousand|million|billion|[kmb])?\s+subscribers",
            label,
            flags=re.IGNORECASE,
        )
        if not match:
            continue

        number = match.group("count")
        unit = (match.group("unit") or "").lower()
        if unit:
            value = float(number.replace(",", "."))
            multiplier = {
                "k": 1_000,
                "thousand": 1_000,
                "m": 1_000_000,
                "million": 1_000_000,
                "b": 1_000_000_000,
                "billion": 1_000_000_000,
            }[unit]
            return round(value * multiplier)

        return int(number.replace(",", "").replace(".", ""))
    return None


def parse_public_total_views(html: str) -> int | None:
    labels = re.findall(
        r'"viewCountText"\s*:\s*"([^"]+)"',
        html,
        flags=re.IGNORECASE,
    )
    for label in labels:
        match = re.search(r"(?P<count>\d[\d,.]*)\s+views", label, flags=re.IGNORECASE)
        if match:
            return int(match.group("count").replace(",", "").replace(".", ""))
    return None


def sync_public_channel_stats(data: dict, channel_id: str) -> dict:
    updated = copy.deepcopy(data)
    channel_url = f"https://www.youtube.com/channel/{channel_id}/about"
    try:
        html = http_get_text(channel_url)
    except (urllib.error.HTTPError, urllib.error.URLError) as exc:
        print(f"Warning: Could not refresh public channel stats: {exc}", file=sys.stderr)
        return updated

    subscribers = parse_public_subscriber_count(html)
    stats = updated["channel"]["stats"]
    if subscribers is not None:
        stats["subscribers"] = format_compact(subscribers)
        stats["subscribersNumeric"] = subscribers
        stats["subscribersRingPercent"] = compute_ring_percent(
            subscribers, [1_500, 2_000, 5_000, 10_000, 25_000, 50_000, 100_000, 1_000_000]
        )
        updated["channel"]["milestoneLabel"] = update_milestone_label(subscribers)
        print(f"Updated public subscriber count: {stats['subscribers']}")
    else:
        print(
            "Warning: YouTube did not expose a subscriber count; keeping the saved count.",
            file=sys.stderr,
        )

    total_views = parse_public_total_views(html)
    if total_views is not None:
        stats["totalViews"] = format_views_label(total_views) + (
            "+" if total_views >= 1_000 else ""
        )
        stats["totalViewsNumeric"] = total_views
        stats["totalViewsRingPercent"] = compute_ring_percent(
            total_views, [15_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000]
        )
        print(f"Updated public channel views: {total_views:,}")
    else:
        print(
            "Warning: YouTube did not expose total channel views; keeping the saved count.",
            file=sys.stderr,
        )
    return updated


def sync_via_api(data: dict, api_key: str, channel_id: str) -> dict:
    updated = copy.deepcopy(data)
    existing_by_id = {v["id"]: v for v in data.get("videos", [])}

    # 1. Fetch channel info + statistics
    ch_res = api_get_json(
        "channels",
        {
            "part": "snippet,statistics,contentDetails",
            "id": channel_id,
            "key": api_key,
        },
    )
    items = ch_res.get("items") or []
    if not items:
        raise RuntimeError(f"Channel ID {channel_id} not found via YouTube API.")

    ch = items[0]
    snippet = ch.get("snippet", {})
    stats = ch.get("statistics", {})
    uploads_playlist = (
        ch.get("contentDetails", {})
        .get("relatedPlaylists", {})
        .get("uploads")
    )

    ch_node = updated["channel"]
    ch_node["name"] = snippet.get("title") or ch_node["name"]
    if snippet.get("customUrl"):
        ch_node["handle"] = snippet["customUrl"]
    thumbs = snippet.get("thumbnails", {})
    avatar = (
        thumbs.get("high", {}).get("url")
        or thumbs.get("medium", {}).get("url")
        or thumbs.get("default", {}).get("url")
    )
    if avatar:
        ch_node["avatarUrl"] = avatar

    # 2. Fetch up to 50 latest uploads
    video_ids: list[str] = []
    if uploads_playlist:
        pl_res = api_get_json(
            "playlistItems",
            {
                "part": "contentDetails",
                "playlistId": uploads_playlist,
                "maxResults": "50",
                "key": api_key,
            },
        )
        for item in pl_res.get("items", []):
            vid = item.get("contentDetails", {}).get("videoId")
            if vid:
                video_ids.append(vid)

    # 3. Fetch full stats/details for all videos
    videos: list[dict] = []
    total_likes_sum = 0
    for start in range(0, len(video_ids), 50):
        chunk = video_ids[start : start + 50]
        v_res = api_get_json(
            "videos",
            {
                "part": "snippet,statistics,contentDetails",
                "id": ",".join(chunk),
                "key": api_key,
            },
        )
        for item in v_res.get("items", []):
            vid = item["id"]
            v_snip = item.get("snippet", {})
            v_stat = item.get("statistics", {})
            v_cont = item.get("contentDetails", {})

            raw_title = v_snip.get("title", "")
            description = v_snip.get("description", "")
            views = int(v_stat.get("viewCount", 0))
            likes = int(v_stat.get("likeCount", 0))
            total_likes_sum += likes
            pub_iso = (v_snip.get("publishedAt") or "")[:10]

            prev = existing_by_id.get(vid, {})
            category, series = detect_series(raw_title, description)
            if prev.get("category") and prev.get("series") and category in ("edits", "anime"):
                category = prev["category"]
                series = prev["series"]

            title = prev.get("title") or clean_display_title(raw_title, series)
            videos.append(
                {
                    "id": vid,
                    "title": title,
                    "rawTitle": raw_title,
                    "series": series,
                    "category": category,
                    "views": views,
                    "viewsLabel": format_views_label(views),
                    "likes": likes,
                    "duration": parse_iso_duration(v_cont.get("duration", "")),
                    "publishedAt": pub_iso,
                    "publishedLabel": format_date_label(pub_iso),
                    "badge": "",
                    "tags": extract_tags(raw_title, series),
                }
            )

    excluded_video_ids = set(data.get("excludedVideoIds", []))
    videos = [video for video in videos if video["id"] not in excluded_video_ids]
    videos.sort(key=lambda x: str(x.get("publishedAt", "")), reverse=True)
    assign_badges(videos)
    updated["videos"] = videos

    # 4. Update channel stats
    subs = int(stats.get("subscriberCount", ch_node["stats"]["subscribersNumeric"]))
    total_views = int(stats.get("viewCount", ch_node["stats"]["totalViewsNumeric"]))
    video_count = int(stats.get("videoCount", len(videos)))
    likes_count = total_likes_sum if videos else ch_node["stats"]["totalLikesNumeric"]

    ch_node["milestoneLabel"] = update_milestone_label(subs)
    ch_node["stats"] = {
        "subscribers": format_compact(subs),
        "subscribersNumeric": subs,
        "subscribersRingPercent": compute_ring_percent(
            subs, [1_500, 2_000, 5_000, 10_000, 25_000, 50_000, 100_000, 1_000_000]
        ),
        "totalViews": format_views_label(total_views) + ("+" if total_views >= 1_000 else ""),
        "totalViewsNumeric": total_views,
        "totalViewsRingPercent": compute_ring_percent(
            total_views, [15_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000]
        ),
        "totalLikes": format_views_label(likes_count) + ("+" if likes_count >= 1_000 else ""),
        "totalLikesNumeric": likes_count,
        "totalLikesRingPercent": compute_ring_percent(
            likes_count, [1_500, 2_000, 5_000, 10_000, 25_000, 50_000, 100_000]
        ),
        "videoCount": video_count,
    }
    updated["syncSource"] = "youtube-api"
    return updated


def parse_rss_xml(xml_text: str) -> list[dict]:
    ns = {
        "atom": "http://www.w3.org/2005/Atom",
        "yt": "http://www.youtube.com/xml/schemas/2015",
        "media": "http://search.yahoo.com/mrss/",
    }
    root = ET.fromstring(xml_text)
    entries: list[dict] = []
    for entry in root.findall("atom:entry", ns):
        vid_el = entry.find("yt:videoId", ns)
        title_el = entry.find("atom:title", ns)
        pub_el = entry.find("atom:published", ns)
        group = entry.find("media:group", ns)
        desc_el = group.find("media:description", ns) if group is not None else None
        stats_el = (
            group.find("media:community/media:statistics", ns)
            if group is not None
            else None
        )
        star_el = (
            group.find("media:community/media:starRating", ns)
            if group is not None
            else None
        )

        if vid_el is None or not vid_el.text:
            continue
        views = int(stats_el.attrib.get("views", "0")) if stats_el is not None else 0
        rating_count = int(star_el.attrib.get("count", "0")) if star_el is not None else 0
        entries.append(
            {
                "id": vid_el.text.strip(),
                "rawTitle": (title_el.text or "").strip() if title_el is not None else "",
                "publishedAt": ((pub_el.text or "")[:10]) if pub_el is not None else "",
                "description": (desc_el.text or "").strip() if desc_el is not None else "",
                "views": views,
                "ratingCount": rating_count,
            }
        )
    return entries


def sync_via_rss(data: dict, channel_id: str) -> dict:
    updated = copy.deepcopy(data)
    rss_url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
    xml_text = http_get_text(rss_url)
    entries = parse_rss_xml(xml_text)

    existing_by_id = {v["id"]: copy.deepcopy(v) for v in data.get("videos", [])}
    for entry in entries:
        vid = entry["id"]
        prev = existing_by_id.get(vid)
        raw_title = entry["rawTitle"]
        views = entry["views"]
        if prev:
            prev["rawTitle"] = raw_title or prev["rawTitle"]
            if entry["publishedAt"]:
                prev["publishedAt"] = entry["publishedAt"]
                prev["publishedLabel"] = format_date_label(entry["publishedAt"])
            if views >= int(prev.get("views", 0)):
                prev["views"] = views
                prev["viewsLabel"] = format_views_label(views)
            if entry["ratingCount"] > int(prev.get("likes", 0)):
                prev["likes"] = entry["ratingCount"]
            existing_by_id[vid] = prev
        else:
            category, series = detect_series(raw_title, entry["description"])
            existing_by_id[vid] = {
                "id": vid,
                "title": clean_display_title(raw_title, series),
                "rawTitle": raw_title,
                "series": series,
                "category": category,
                "views": views,
                "viewsLabel": format_views_label(views),
                "likes": entry["ratingCount"],
                "duration": "Short",
                "publishedAt": entry["publishedAt"],
                "publishedLabel": format_date_label(entry["publishedAt"]),
                "badge": "",
                "tags": extract_tags(raw_title, series),
            }

    excluded_video_ids = set(data.get("excludedVideoIds", []))
    videos = [
        video for video in existing_by_id.values()
        if video["id"] not in excluded_video_ids
    ]
    videos.sort(key=lambda x: str(x.get("publishedAt", "")), reverse=True)
    assign_badges(videos)
    updated["videos"] = videos

    stats = updated["channel"]["stats"]
    stats["videoCount"] = max(int(stats.get("videoCount", 0)), len(videos))
    likes_sum = sum(int(v.get("likes", 0)) for v in videos)
    if likes_sum > int(stats.get("totalLikesNumeric", 0)):
        stats["totalLikesNumeric"] = likes_sum
        stats["totalLikes"] = format_views_label(likes_sum) + ("+" if likes_sum >= 1_000 else "")
        stats["totalLikesRingPercent"] = compute_ring_percent(
            likes_sum, [1_500, 2_000, 5_000, 10_000, 25_000, 50_000, 100_000]
        )

    updated["syncSource"] = "youtube-rss"
    return updated


def data_without_timestamp(obj: dict) -> dict:
    clean = copy.deepcopy(obj)
    clean.pop("updatedAt", None)
    return clean


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync YouTube channel data into data/channel.json")
    parser.add_argument("--source", choices=["auto", "api", "rss"], default="auto")
    parser.add_argument("--dry-run", action="store_true", help="Print summary without writing file")
    args = parser.parse_args()

    if not DATA_PATH.exists():
        print(f"ERROR: {DATA_PATH} not found.", file=sys.stderr)
        return 1

    original = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    channel_id = original.get("channel", {}).get("channelId") or DEFAULT_CHANNEL_ID
    api_key = os.environ.get("YOUTUBE_API_KEY", "").strip()

    use_api = args.source == "api" or (args.source == "auto" and bool(api_key))
    if use_api:
        if not api_key:
            print("ERROR: YOUTUBE_API_KEY environment variable is required for --source api.", file=sys.stderr)
            return 1
        print("Syncing via official YouTube Data API v3...")
        updated = sync_via_api(original, api_key, channel_id)
    else:
        print("Syncing via public YouTube RSS feed (no API key set)...")
        updated = sync_via_rss(original, channel_id)
        updated = sync_public_channel_stats(updated, channel_id)

    changed = data_without_timestamp(original) != data_without_timestamp(updated)
    if changed:
        updated["updatedAt"] = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        if args.dry_run:
            print(f"[DRY RUN] Would update {DATA_PATH} ({len(updated['videos'])} videos, source={updated['syncSource']}).")
        else:
            DATA_PATH.write_text(json.dumps(updated, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            print(f"Updated {DATA_PATH}: {len(updated['videos'])} videos, subs={updated['channel']['stats']['subscribers']}, views={updated['channel']['stats']['totalViews']}, likes={updated['channel']['stats']['totalLikes']}.")
    else:
        print("No channel or video changes detected.")

    # Export GitHub Actions output if running in CI
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a", encoding="utf-8") as fh:
            fh.write(f"changed={'true' if changed else 'false'}\n")
            fh.write(f"source={updated.get('syncSource', 'unknown')}\n")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (urllib.error.HTTPError, urllib.error.URLError, ET.ParseError, RuntimeError) as exc:
        print(f"Sync failed: {exc}", file=sys.stderr)
        sys.exit(1)
