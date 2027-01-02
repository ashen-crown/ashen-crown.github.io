"""Rebuild secondary pages, the sitemap and robots.txt.

The two homepages are hand-authored in index.html and en/index.html.
Edit them there. Never regenerate them from the archived page.template.html.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://ashen-crown.github.io/"
for language in ("index.html", "en/index.html"):
    if not (ROOT / language).is_file():
        raise FileNotFoundError(language)

import datetime
import pages

pages.build_all(ROOT)

# sitemap: every page that should appear in search (thank-you and 404 pages stay out)
today = datetime.date.today().isoformat()
entries = [("", "1.0"), ("store/", "0.5"), ("odds/", "0.5"), ("privacy/", "0.3"), ("terms/", "0.3"), ("account-delete/", "0.3")]
urls = []
for path, prio in entries:
    alts = (f'    <xhtml:link rel="alternate" hreflang="ko" href="{BASE}{path}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="en" href="{BASE}en/{path}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="x-default" href="{BASE}{path}"/>\n')
    for loc in (BASE + path, BASE + "en/" + path):
        urls.append(f"  <url>\n    <loc>{loc}</loc>\n{alts}    <lastmod>{today}</lastmod>\n    <priority>{prio}</priority>\n  </url>")
(ROOT / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")
print("wrote sitemap.xml")

(ROOT / "robots.txt").write_text(
    "User-agent: *\nAllow: /\nDisallow: /tools/\nDisallow: /thanks/\nDisallow: /en/thanks/\n"
    f"Sitemap: {BASE}sitemap.xml\n", encoding="utf-8")
print("wrote robots.txt")
