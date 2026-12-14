"""Crawl the running site, fail on broken internal links/images or horizontal scroll, and save screenshots.

usage: python3 scripts/check_site.py http://localhost:3000 OUT_DIR
External links are checked with a HEAD/GET request; LinkedIn blocks bots, so 999/429 count as reachable.
"""
import sys
import urllib.request
from pathlib import Path
from urllib.parse import urljoin, urlparse

from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip("/"), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
errors, seen, queue, external = [], set(), ["/"], set()


def ext_ok(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        return urllib.request.urlopen(req, timeout=15).status < 400
    except urllib.error.HTTPError as e:
        return e.code in (429, 999)
    except Exception:
        return False


with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height, tag in [(1280, 900, "desktop"), (390, 844, "phone")]:
        page = browser.new_page(viewport={"width": width, "height": height})
        todo = list(queue) if tag == "desktop" else sorted(seen)
        done = set()
        while todo:
            path = todo.pop(0)
            if path in done:
                continue
            done.add(path)
            resp = page.goto(base + path, wait_until="networkidle")
            if not resp or resp.status != 200:
                errors.append(f"{tag} {path}: HTTP {resp and resp.status}")
                continue
            # Scroll to the bottom so lazy images load before we check them.
            page.evaluate("async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); }")
            page.wait_for_load_state("networkidle")
            broken = page.evaluate("[...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)")
            errors += [f"{tag} {path}: image not loaded {s}" for s in broken]
            if page.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"):
                errors.append(f"{tag} {path}: horizontal scroll")
            for href in page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))"):
                u = urlparse(urljoin(base + path, href))
                if href.startswith(("mailto:", "tel:")):
                    continue
                if u.netloc == urlparse(base).netloc:
                    if u.path not in done and tag == "desktop":
                        todo.append(u.path)
                    seen.add(u.path)
                else:
                    external.add(href)
            name = (path.strip("/").replace("/", "_") or "home") + f"-{tag}.png"
            page.screenshot(path=str(out / name), full_page=True)
        page.close()
    browser.close()

errors += [f"external link unreachable: {u}" for u in sorted(external) if not ext_ok(u)]
print("pages:", sorted(seen))
print("external:", sorted(external))
print("\n".join(errors) or "OK: no broken links, images or horizontal scroll")
sys.exit(1 if errors else 0)
