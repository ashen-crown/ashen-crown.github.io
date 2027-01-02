"""Check static landing pages without contacting any service or sending a form."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Home(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.attrs = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.attrs.append(a)
        if "id" in a:
            assert a["id"] not in self.ids, a["id"]
            self.ids.add(a["id"])
        for field in ("href", "src"):
            if field in a:
                self.urls.append(a[field])


def verify(prefix):
    page = (ROOT / prefix / "index.html").read_text(encoding="utf-8")
    parsed = Home()
    parsed.feed(page)
    assert "data-note" not in page and "noindex" not in page
    assert {"playtest", "faq", "apply", "raid", "platform", "companions", "screens",
            "lightbox", "roadmap", "world", "pillars", "overhaul"} <= parsed.ids
    assert parsed.urls.count("/play/") >= 3
    for path in ("store/", "terms/", "privacy/", "odds/"):
        assert f"/{prefix}{path}" in parsed.urls
    for url in parsed.urls:
        u = urlsplit(url)
        if u.scheme:
            assert u.hostname == "ashen-crown.github.io" or u.scheme == "mailto", url
        elif u.path and u.path != "/play/":
            local = ROOT / u.path.lstrip("/")
            if local.is_dir():
                local /= "index.html"
            assert local.is_file(), local
        elif u.fragment:
            assert u.fragment in parsed.ids, url
    for attr, n in (("cast", 5), ("boss", 4), ("slide", 10)):
        assert [a["data-"+attr] for a in parsed.attrs if "data-"+attr in a] == list(map(str, range(n)))
    form = next(a for a in parsed.attrs if a.get("id") == "playtest-form")
    assert form["action"] == "https://formsubmit.co/ashencrown.support@gmail.com"
    assert form["method"].lower() == "post"
    fields = {a.get("name"): a for a in parsed.attrs}
    assert all("required" in fields[k] for k in ("email", "닉네임", "개인정보동의"))
    assert fields["_next"]["value"] == "https://ashen-crown.github.io/" + prefix + "thanks/"
    assert (ROOT / prefix / "thanks/index.html").exists()
    assert "_honey" in fields
    for block in re.findall(r'<script [^>]*type="application/(?:ld\+)?json"[^>]*>(.*?)</script>', page, re.S):
        json.loads(block)


if __name__ == "__main__":
    for lang in ("", "en/"):
        verify(lang)
    css = (ROOT / "home-0101.css").read_text(encoding="utf-8")
    js = (ROOT / "js/home-0101.js").read_text(encoding="utf-8")
    paths = re.findall(r'url\((/[^)]+)\)', css) + re.findall(r'"(/img/[^"]+)"', js)
    for name in paths:
        assert (ROOT / name.lstrip("/")).is_file(), name
    print("Both languages, forms, anchors and all landing assets verified.")
