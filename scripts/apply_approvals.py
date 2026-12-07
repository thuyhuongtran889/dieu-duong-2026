#!/usr/bin/env python3
"""Áp dụng các mục được duyệt trong GitHub Issue "Cập nhật chờ duyệt".

Chạy khi chủ kho sửa (tích/bỏ tích) issue có nhãn cap-nhat-cho-duyet.
- Ô đã tích  [x] -> thêm vào dao-tao/cap-nhat/data/approved.json (hiện trên website)
- Ô bỏ tích  [ ] -> gỡ khỏi approved.json nếu trước đó đã duyệt từ chính issue này
Chỉ dùng thư viện chuẩn của Python.
"""
import base64, datetime as dt, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPROVED = os.path.join(ROOT, "dao-tao", "cap-nhat", "data", "approved.json")
LINE = re.compile(r"^\s*[-*]\s+\[( |x|X)\]\s.*?<!--k:([A-Za-z0-9_\-=]+)-->", re.M)
TOPICS = {"hoi-suc-cap-cuu", "nhi-khoa", "cham-soc-vet-thuong", "ho-hap-nhi", "tieu-hoa-nhi", "van-ban-dieu-duong"}


def clean(s, n=300):
    return re.sub(r"[<>\"\r\n]", " ", str(s or ""))[:n].strip()


def safe_url(u):
    u = str(u or "")
    return u if re.match(r"^https://[\w.-]+(/|$)", u) else ""


def main():
    event = json.load(open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8"))
    issue = event.get("issue", {})
    body, num = issue.get("body") or "", issue.get("number")
    try:
        approved = json.load(open(APPROVED, encoding="utf-8"))
    except Exception:
        approved = {"videos": [], "laws": []}
    approved.setdefault("videos", []); approved.setdefault("laws", [])
    today = dt.date.today().isoformat()
    added = removed = 0
    for mark, payload in LINE.findall(body):
        try:
            x = json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4)).decode("utf-8"))
        except Exception:
            continue
        key, topic = clean(x.get("key"), 120), x.get("topic")
        if topic not in TOPICS:
            continue
        lst = approved["videos"] if x.get("type") == "video" else approved["laws"]
        idx = next((i for i, a in enumerate(lst) if a.get("key") == key), None)
        if mark.lower() == "x" and idx is None:
            if x.get("type") == "video":
                vid = str(x.get("id", ""))
                if not re.fullmatch(r"[\w-]{11}", vid):
                    continue
                lst.append({"key": key, "id": vid, "topic": topic, "title": clean(x.get("title")), "by": clean(x.get("by"), 120),
                            "date": clean(x.get("date"), 10), "approved_at": today, "issue": num})
            else:
                url = safe_url(x.get("url"))
                if not url:
                    continue
                lst.append({"key": key, "topic": topic, "title": clean(x.get("title")), "url": url, "by": clean(x.get("by"), 120),
                            "doc": clean(x.get("doc"), 40), "tvpl": safe_url(x.get("tvpl")), "date": clean(x.get("date"), 10),
                            "approved_at": today, "issue": num})
            added += 1
        elif mark == " " and idx is not None and lst[idx].get("issue") == num:
            lst.pop(idx)
            removed += 1
    approved["updated_at"] = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    os.makedirs(os.path.dirname(APPROVED), exist_ok=True)
    with open(APPROVED, "w", encoding="utf-8") as f:
        json.dump(approved, f, ensure_ascii=False, indent=1)
    print(f"Issue #{num}: thêm {added}, gỡ {removed}. Tổng: {len(approved['videos'])} video, {len(approved['laws'])} văn bản/tin.")


if __name__ == "__main__":
    sys.exit(main())
