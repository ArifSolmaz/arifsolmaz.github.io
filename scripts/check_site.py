#!/usr/bin/env python3
"""Lightweight structural checks for the primary public site."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
CORE = [
    ROOT / "index.html",
    ROOT / "lab" / "index.html",
    ROOT / "publications" / "index.html",
    ROOT / "students" / "index.html",
    ROOT / "blog" / "index.html",
    ROOT / "blog" / "yasamayi-ne-zamana-erteliyoruz" / "index.html",
]
REQUIRED_ASSETS = [
    ROOT / "assets" / "site.css",
    ROOT / "assets" / "site.js",
    ROOT / "assets" / "sky.js",
    ROOT / "assets" / "images" / "milky-way-hero.jpg",
    ROOT / "lab" / "assets" / "spot-crossing.png",
    ROOT / "assets" / "stellarium" / "planet-previews" / "mercury.png",
    ROOT / "assets" / "stellarium" / "planet-previews" / "venus.png",
    ROOT / "assets" / "stellarium" / "planet-previews" / "obs_mars.jpg",
    ROOT / "assets" / "stellarium" / "planet-previews" / "obs_jupiter.jpg",
    ROOT / "assets" / "stellarium" / "planet-previews" / "obs_saturn.jpg",
    ROOT / "assets" / "stellarium" / "planet-previews" / "obs_uranus.jpg",
    ROOT / "assets" / "stellarium" / "planet-previews" / "obs_neptune.jpg",
]

class Inspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = []
        self.in_title = False
        self.meta = {}
        self.canonical = None
        self.ids = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if "id" in a:
            self.ids.add(a["id"])
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)

errors = []
for asset in REQUIRED_ASSETS:
    if not asset.exists() or asset.stat().st_size == 0:
        errors.append(f"missing asset: {asset.relative_to(ROOT)}")

for path in CORE:
    if not path.exists():
        errors.append(f"missing page: {path.relative_to(ROOT)}")
        continue
    html = path.read_text(encoding="utf-8")
    p = Inspector()
    p.feed(html)
    title = "".join(p.title).strip()
    if not title:
        errors.append(f"{path.relative_to(ROOT)}: missing <title>")
    if not p.meta.get("description"):
        errors.append(f"{path.relative_to(ROOT)}: missing meta description")
    if not p.canonical:
        errors.append(f"{path.relative_to(ROOT)}: missing canonical URL")
    if "<html" not in html.lower() or "</html>" not in html.lower():
        errors.append(f"{path.relative_to(ROOT)}: incomplete HTML document")
    for target in re.findall(r'href="#([^"]+)"', html):
        if target not in p.ids:
            errors.append(f"{path.relative_to(ROOT)}: unresolved fragment #{target}")

home = (ROOT / "index.html").read_text(encoding="utf-8")
if "stellarium-web-engine.js" in home:
    errors.append("index.html: Stellarium engine should be loaded only from assets/sky.js")
sky = (ROOT / "assets" / "sky.js").read_text(encoding="utf-8")
if "data-sky-launch" not in sky or "stellarium-web-engine.js" not in sky:
    errors.append("assets/sky.js: lazy sky bootstrap is incomplete")
if "data.stellarium.org/surveys/gaia" in sky:
    errors.append("assets/sky.js: legacy Stellarium Gaia endpoint must not be used")
if "/assets/stellarium/skydata/" not in sky:
    errors.append("assets/sky.js: local Stellarium sky-data fallback is missing")
if "surveys/sso/moon" not in sky or "surveys/sso/sun" not in sky:
    errors.append("assets/sky.js: official SSO survey paths are missing")
if "if(engine){" not in sky or "loading.hidden = true" not in sky:
    errors.append("assets/sky.js: reopen/loading-state guard is missing")
if "sky-time-rate" not in (ROOT / "index.html").read_text(encoding="utf-8") or "setTimeRate" not in sky:
    errors.append("sky time-rate control is missing")
if "getInfo('phase')" not in sky or "Phase note" not in sky:
    errors.append("sky phase info is missing")
if "surveys/sso/moon',key:'default'" in sky or 'surveys/sso/moon",key:"default"' in sky:
    errors.append("assets/sky.js: Moon survey must never be the default planet texture")
if "LOCAL_SKY_CULTURE" not in sky or "skycultures/western" not in sky:
    errors.append("assets/sky.js: local Western sky culture support is missing")
if "stellarium-web-engine.js?v=" not in sky or "stellarium-web-engine.wasm?v=" not in sky:
    errors.append("assets/sky.js: Stellarium engine assets are not cache-versioned")
if "PLANET_PREVIEWS" not in sky or "sky-planet-preview" not in home:
    errors.append("selected-planet close-up layer is missing")
if "pointAndLock" not in sky or "lockOnObject" not in sky:
    errors.append("sky selected-object centering/lock support is missing")
if "addEventListener('wheel'" not in sky or "{passive:false}" not in sky:
    errors.append("modern trackpad wheel zoom support is missing")
if "Mercury:'/assets/stellarium/planet-previews/mercury.png" not in sky or "Venus:'/assets/stellarium/planet-previews/venus.png" not in sky:
    errors.append("Mercury/Venus close-up support is missing")
if "getInfo('radius')" not in sky or "trueDiameterPx" not in sky or "smoothstep(4,16" not in sky:
    errors.append("planet previews must scale continuously from apparent angular radius")
if "fovDeg >" in sky:
    errors.append("planet preview must not use a hard FOV pop-in threshold")
if "forwardTouchToEngine" not in sky or "touch.clientX - rect.left" not in sky or "touch.clientY - rect.top" not in sky:
    errors.append("mobile touch bridge is missing corrected viewport coordinates")
if "touchstart',e=>forwardTouchToEngine" not in sky or "capture:true,passive:false" not in sky:
    errors.append("mobile touch bridge must capture and suppress the broken upstream touch handlers")
if "gesturechange" in sky or "gestureScale" in sky:
    errors.append("duplicate Safari gesture zoom path must not coexist with native multi-touch forwarding")

for path in CORE:
    html = path.read_text(encoding="utf-8")
    if "/assets/site.css?v=" not in html:
        errors.append(f"{path.relative_to(ROOT)}: site.css is not cache-versioned")
    if "/assets/site.js?v=" not in html:
        errors.append(f"{path.relative_to(ROOT)}: site.js is not cache-versioned")
if "/assets/sky.js?v=" not in home:
    errors.append("index.html: sky.js is not cache-versioned")

vendor = (ROOT / ".github" / "workflows" / "vendor-stellarium-skydata.yml").read_text(encoding="utf-8")
if "skycultures/western" not in vendor or "index.json" not in vendor:
    errors.append("vendor-stellarium-skydata.yml: Western sky culture is not vendored")
if "planet-previews" not in vendor or "for planet in mars jupiter saturn uranus neptune" not in vendor:
    errors.append("vendor-stellarium-skydata.yml: outer planet previews are not vendored")
if "mercury.png" not in vendor or "venus.png" not in vendor:
    errors.append("vendor-stellarium-skydata.yml: Mercury/Venus previews are not vendored")

try:
    posts = json.loads((ROOT / "blog" / "posts.json").read_text(encoding="utf-8"))
    if not isinstance(posts, list):
        errors.append("blog/posts.json: expected a list")
except Exception as exc:
    errors.append(f"blog/posts.json: invalid JSON ({exc})")

engine_workflow = (ROOT / ".github" / "workflows" / "build-stellarium-engine.yml").read_text(encoding="utf-8")
if ".clientX - rect.left" not in engine_workflow or ".clientY - rect.top" not in engine_workflow:
    errors.append("build-stellarium-engine.yml: mobile touch source patch is missing")
if "core_get_obj_at(gest->pos[0], gest->pos[1], 24)" not in engine_workflow:
    errors.append("build-stellarium-engine.yml: mobile tap selection tolerance patch is missing")
if "emscons.py" not in engine_workflow or "GITHUB_PATH" not in engine_workflow:
    errors.append("build-stellarium-engine.yml: emscons compatibility entrypoint is missing")
if "version: '6.0.10'" not in engine_workflow:
    errors.append("build-stellarium-engine.yml: Emscripten 6.0.10 pin is missing")

if errors:
    print("Site QA failed:")
    for error in errors:
        print(" -", error)
    sys.exit(1)

print(f"Site QA passed: {len(CORE)} core pages and {len(REQUIRED_ASSETS)} required assets checked.")
