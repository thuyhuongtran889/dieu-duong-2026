#!/usr/bin/env python3
"""Theo dõi nội dung hằng tuần cho Thư viện cập nhật (chạy bằng GitHub Actions).

1. Kiểm tra mọi video YouTube trong dao-tao/cap-nhat/topics.js còn hoạt động không
   -> video đã bị xoá/riêng tư được ghi vào dead_videos và tự ẩn trên website.
2. Tìm video mới từ các kênh bệnh viện / Bộ Y tế đáng tin cậy (RSS YouTube, không cần khóa API).
3. Tìm tin về văn bản mới của Bộ Y tế (Google News RSS) theo từng chuyên đề.
4. Mục mới được đưa vào một GitHub Issue có ô tích; chỉ khi chủ kho tích chọn
   (xem scripts/apply_approvals.py) thì mục đó mới xuất hiện trên website.

Không tự thay đổi nội dung bài giảng, liều thuốc hay câu hỏi quiz.
Chỉ dùng thư viện chuẩn của Python.
"""
import base64, datetime as dt, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS_JS = os.path.join(ROOT, "dao-tao", "cap-nhat", "topics.js")
DATA_DIR = os.path.join(ROOT, "dao-tao", "cap-nhat", "data")
WATCH = os.path.join(DATA_DIR, "content-watch.json")
APPROVED = os.path.join(DATA_DIR, "approved.json")
UA = "Mozilla/5.0 (compatible; dieu-duong-2026-content-watch)"
NOW = dt.datetime.now(dt.timezone.utc)

TOPIC_NAMES = {
    "hoi-suc-cap-cuu": "Hồi sức cấp cứu", "nhi-khoa": "Nhi khoa", "cham-soc-vet-thuong": "Chăm sóc vết thương",
    "ho-hap-nhi": "Hô hấp nhi", "tieu-hoa-nhi": "Tiêu hóa nhi", "van-ban-dieu-duong": "Thông tư & quy định điều dưỡng",
}
CHILD = ["trẻ", "nhi", "bé", "sơ sinh", "con "]
# (từ khóa bắt buộc có ít nhất 1, từ khóa bổ sung bắt buộc nếu có)
TOPIC_RULES = {
    "hoi-suc-cap-cuu": (["cấp cứu", "hồi sức", "ngừng tim", "ngưng tim", "ngừng tuần hoàn", "cpr", "phản vệ", "sốc ", "suy hô hấp"], None),
    "cham-soc-vet-thuong": (["vết thương", "thay băng", "loét", "vết mổ", "tì đè", "tỳ đè", "bỏng"], None),
    "ho-hap-nhi": (["viêm phổi", "tiểu phế quản", "hen", "khò khè", "hô hấp", "rsv", "ho "], CHILD),
    "tieu-hoa-nhi": (["tiêu chảy", "oresol", "ors", "mất nước", "nôn", "tiêu hóa", "rota"], CHILD),
    "nhi-khoa": (["dấu hiệu nguy hiểm", "sốt", "co giật", "chăm sóc trẻ", "dùng thuốc cho trẻ", "sơ sinh", "đau ở trẻ"], CHILD),
    "van-ban-dieu-duong": (["thông tư", "nghị định", "luật khám", "sự cố y khoa", "an toàn người bệnh", "kiểm soát nhiễm khuẩn", "điều dưỡng", "giấy phép hành nghề"], None),
}
# Kênh YouTube của bệnh viện / cơ quan y tế (đã kiểm tra 12/2026)
CHANNELS = {
    "UCn0w51pHNPSy6ugY74haw1g": "Bạch Mai Y học trực tuyến",
    "UCCynEui361ICVRtoWWR3E8A": "Khoa Dược – BV Nhi Trung ương",
    "UCpfNT4Shp-UJ8Dbzowm_YRQ": "Bệnh viện Đa khoa Tâm Anh",
    "UCuqtKp77ZbFRUFLq05-ddkw": "Bệnh viện ĐKQT Vinmec",
    "UCguKV7Rmel81AmcFfQv_JYQ": "Bệnh viện ĐKQT Hải Phòng",
    "UCvZjlWIrxsVP5wBbNfuowFA": "Trung tâm Truyền thông GDSK TW – Bộ Y tế",
    "UC4aeR0XolNiyXYta6CSqO1Q": "Bệnh viện Sản Nhi Phú Thọ",
    "UCct2g5hB_fPavwUseYXG_6g": "Bệnh viện Đại học Y Dược TP.HCM",
    "UC-OotptSff-3oMvpw0yyHRw": "Bệnh viện FV",
    "UCZ5wI2hnWRqx6XO8A0Ues7w": "Bệnh viện Ung Bướu Hà Nội",
    "UCqInFAlYp3mFYVG2uEIJtxw": "Bệnh viện Sản Nhi Nghệ An",
    "UC0ak4zqvS_enN2onpxVz20g": "Tập đoàn Y khoa Hoàn Mỹ",
}
# Truy vấn Google News tìm văn bản/hướng dẫn mới của Bộ Y tế
NEWS_QUERIES = {
    "van-ban-dieu-duong": ['"Bộ Y tế" thông tư điều dưỡng', '"khám bệnh, chữa bệnh" thông tư OR "nghị định" mới', '"Bộ Y tế" "kiểm soát nhiễm khuẩn" OR "sự cố y khoa" OR "an toàn người bệnh" quy định'],
    "hoi-suc-cap-cuu": ['"Bộ Y tế" hướng dẫn "phản vệ" OR "cấp cứu" OR "hồi sức" quyết định'],
    "nhi-khoa": ['"Bộ Y tế" "hướng dẫn chẩn đoán" "trẻ em"'],
    "ho-hap-nhi": ['"Bộ Y tế" hướng dẫn "viêm phổi" OR "hen" OR "tiểu phế quản" trẻ em'],
    "tieu-hoa-nhi": ['"Bộ Y tế" hướng dẫn "tiêu chảy" OR "tiêu hóa" trẻ em'],
    "cham-soc-vet-thuong": ['"Bộ Y tế" hướng dẫn "vết thương" OR "loét" OR "nhiễm khuẩn vết mổ"'],
}
LAW_WORDS = ["thông tư", "quyết định", "nghị định", "luật", "hướng dẫn", "ban hành", "quy định"]
DOC_RE = re.compile(r"\b\d{1,5}/(?:\d{4}/)?(?:TT|NĐ|ND|QĐ|QD|QH\d*|CT|VBHN)[-‑][A-ZĐ]{2,}\b|\b\d{1,5}/(?:QĐ|QD|CT)[-‑]BYT\b", re.I)


def get(url, timeout=25, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "vi,en"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404):
                return e.code, b""
            last = e
        except Exception as e:  # mạng chập chờn: thử lại
            last = e
        time.sleep(2 * (i + 1))
    print(f"  ! lỗi mạng {url[:90]}: {last}", file=sys.stderr)
    return None, b""


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def norm(s):
    return " " + re.sub(r"\s+", " ", (s or "").lower()) + " "


def match_topics(text):
    t = norm(text)
    out = []
    for tid, (words, need) in TOPIC_RULES.items():
        if any(w in t for w in words) and (need is None or any(n in t for n in need)):
            out.append(tid)
    return out


def check_videos(existing_ids, prev):
    dead, fails = [], dict(prev.get("video_failures", {}))
    for vid in sorted(existing_ids):
        code, _ = get("https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(f"https://www.youtube.com/watch?v={vid}", safe=""))
        if code in (401, 403, 404):
            fails[vid] = fails.get(vid, 0) + 1
        elif code == 200:
            fails.pop(vid, None)
        # code None = lỗi mạng: giữ nguyên trạng thái cũ
        if fails.get(vid, 0) >= 2:  # lỗi 2 tuần liên tiếp mới ẩn, tránh báo nhầm
            dead.append(vid)
    return dead, fails


def channel_videos(known):
    out = []
    ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    for cid, cname in CHANNELS.items():
        code, body = get(f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}")
        if code != 200 or not body:
            continue
        try:
            root = ET.fromstring(body)
        except ET.ParseError:
            continue
        for e in root.findall("a:entry", ns):
            vid = (e.findtext("yt:videoId", default="", namespaces=ns) or "").strip()
            title = (e.findtext("a:title", default="", namespaces=ns) or "").strip()
            pub = (e.findtext("a:published", default="", namespaces=ns) or "")[:10]
            if not vid or vid in known:
                continue
            try:
                if (NOW.date() - dt.date.fromisoformat(pub)).days > 180:
                    continue
            except ValueError:
                pass
            for tid in match_topics(title):
                out.append({"key": f"v:{vid}:{tid}", "type": "video", "topic": tid, "id": vid, "title": title,
                            "by": cname, "url": f"https://www.youtube.com/watch?v={vid}", "date": pub})
    return out


def news_laws():
    out, seen_titles = [], set()
    for tid, queries in NEWS_QUERIES.items():
        for q in queries:
            url = "https://news.google.com/rss/search?" + urllib.parse.urlencode({"q": q + " when:14d", "hl": "vi", "gl": "VN", "ceid": "VN:vi"})
            code, body = get(url)
            if code != 200 or not body:
                continue
            try:
                root = ET.fromstring(body)
            except ET.ParseError:
                continue
            for it in root.iter("item"):
                title = (it.findtext("title") or "").strip()
                link = (it.findtext("link") or "").strip()
                src = (it.findtext("source") or "").strip()
                pub = (it.findtext("pubDate") or "").strip()
                if not title or title in seen_titles:
                    continue
                t = norm(title)
                if not any(w in t for w in LAW_WORDS) or "y tế" not in t and not DOC_RE.search(title):
                    continue
                seen_titles.add(title)
                m = DOC_RE.search(title)
                doc = m.group(0).replace("‑", "-").upper().replace("ND", "NĐ").replace("QD", "QĐ") if m else ""
                key = "l:" + base64.urlsafe_b64encode(title.encode("utf-8")).decode()[:40] + ":" + tid
                try:
                    date = dt.datetime.strptime(pub[:25], "%a, %d %b %Y %H:%M:%S").date().isoformat()
                except ValueError:
                    date = ""
                out.append({"key": key, "type": "law", "topic": tid, "title": title, "url": link, "by": src, "date": date, "doc": doc,
                            "tvpl": ("https://thuvienphapluat.vn/page/tim-van-ban.aspx?keyword=" + urllib.parse.quote(doc)) if doc else ""})
    return out


def issue_body(items, dead, dead_titles):
    lines = ["## Cập nhật chờ duyệt – Thư viện cập nhật điều dưỡng", "",
             "Hệ thống tự tìm video mới từ kênh bệnh viện/Bộ Y tế và tin về văn bản mới của Bộ Y tế.",
             "**Tích ô ☑ để duyệt** – mục được tích sẽ tự xuất hiện trên trang chuyên đề sau vài phút. Bỏ tích để gỡ xuống.",
             "Hãy mở xem nội dung trước khi duyệt. Nội dung bài giảng, liều thuốc và câu hỏi quiz **không** tự thay đổi.", ""]
    for tid, name in TOPIC_NAMES.items():
        group = [x for x in items if x["topic"] == tid]
        if not group:
            continue
        lines.append(f"### {name}")
        for x in group:
            payload = base64.urlsafe_b64encode(json.dumps(x, ensure_ascii=False).encode("utf-8")).decode()
            kind = "🎬 Video" if x["type"] == "video" else "📄 Văn bản/tin"
            extra = f" · số hiệu **{x['doc']}** ([tra cứu thuvienphapluat]({x['tvpl']}))" if x.get("doc") else ""
            lines.append(f"- [ ] {kind}: [{x['title']}]({x['url']}) — {x['by']} {x['date']}{extra} <!--k:{payload}-->")
        lines.append("")
    if dead:
        lines.append("### ⚠️ Video không còn xem được (đã tự ẩn trên website)")
        for v in dead:
            lines.append(f"- `{v}` {dead_titles.get(v, '')} – cần thay video khác trong `dao-tao/cap-nhat/topics.js`")
        lines.append("")
    lines.append(f"_Tạo tự động {NOW.strftime('%d/%m/%Y %H:%M')} UTC bởi workflow Weekly content watch._")
    return "\n".join(lines)


def gh_api(method, path, data=None):
    token, repo = os.environ.get("GITHUB_TOKEN"), os.environ.get("GITHUB_REPOSITORY")
    if not token or not repo:
        return None
    req = urllib.request.Request(f"https://api.github.com/repos/{repo}{path}", method=method,
                                 data=json.dumps(data).encode() if data is not None else None,
                                 headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read() or b"null")
    except urllib.error.HTTPError as e:
        print(f"  ! GitHub API {method} {path}: {e.code} {e.read()[:200]}", file=sys.stderr)
        return None


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    src = open(TOPICS_JS, encoding="utf-8").read()
    existing = set(re.findall(r"V\('([\w-]{11})'", src))
    titles = dict(re.findall(r"V\('([\w-]{11})','([^']*)'", src))
    prev = load(WATCH, {})
    approved = load(APPROVED, {"videos": [], "laws": []})
    approved_ids = {v["id"] for v in approved.get("videos", [])}
    seen = set(prev.get("seen", []))

    print(f"Kiểm tra {len(existing | approved_ids)} video…")
    dead, fails = check_videos(existing | approved_ids, prev)
    print(f"Tìm video mới từ {len(CHANNELS)} kênh…")
    vids = channel_videos(existing | approved_ids)
    print("Tìm tin văn bản mới…")
    laws = news_laws()

    new_items = [x for x in vids + laws if x["key"] not in seen][:60]
    newly_dead = [v for v in dead if v not in prev.get("dead_videos", [])]
    seen |= {x["key"] for x in new_items}
    watch = {"updated_at": NOW.isoformat(timespec="seconds"), "videos_checked": len(existing | approved_ids),
             "dead_videos": dead, "video_failures": fails, "seen": sorted(seen)[-3000:],
             "last_found": new_items}
    with open(WATCH, "w", encoding="utf-8") as f:
        json.dump(watch, f, ensure_ascii=False, indent=1)
    print(f"Mục mới: {len(new_items)} · video lỗi: {len(dead)} (mới {len(newly_dead)})")

    if new_items or newly_dead:
        gh_api("POST", "/labels", {"name": "cap-nhat-cho-duyet", "color": "0077c0", "description": "Nội dung mới chờ duyệt cho Thư viện cập nhật"})
        r = gh_api("POST", "/issues", {"title": f"Cập nhật chờ duyệt – {NOW.strftime('%d/%m/%Y')} ({len(new_items)} mục mới)",
                                        "body": issue_body(new_items, newly_dead, titles), "labels": ["cap-nhat-cho-duyet"]})
        if r:
            print("Đã tạo issue:", r.get("html_url"))


if __name__ == "__main__":
    main()
