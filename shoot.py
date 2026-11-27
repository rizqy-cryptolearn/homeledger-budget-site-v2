#!/usr/bin/env python3
"""Shoot HomeLedger v2 screenshots with Camoufox from shots.json.
Usage: shoot.py [--probe] [--only PREFIX]
  --probe writes half-width drafts to /tmp/hl2-probe/ for a quick look.
  full run writes screenshots/ in the entry dir.
Server must be running (node serve.ts --port PORT, default 8092 via HL_PORT).
"""
import json
import os
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ENTRY = HERE  # script lives in the entry dir
PORT = int(os.environ.get("HL_PORT", "8092"))
PROBE = "--probe" in sys.argv
ONLY = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--only=")), None)

shots = json.loads((ENTRY / "shots.json").read_text())
if ONLY:
    shots = [s for s in shots if s["file"].startswith(ONLY)]
out_dir = Path("/tmp/hl2-probe") if PROBE else ENTRY / "screenshots"
out_dir.mkdir(parents=True, exist_ok=True)

from camoufox.sync_api import Camoufox

with Camoufox(headless=True) as browser:
    for s in shots:
        w, h = s["viewport"]["width"], s["viewport"]["height"]
        if PROBE:
            w //= 2
        page = browser.new_page(viewport={"width": w, "height": h})
        url = f"http://127.0.0.1:{PORT}/{s['path'].lstrip('/')}" if False else f"http://127.0.0.1:{PORT}/" + s["path"].lstrip("#")
        # shots.json paths are hash routes like "#/" — serve index and set the hash
        frag = s["path"]
        page.goto(f"http://127.0.0.1:{PORT}/{frag}")
        try:
            page.wait_for_function("window.__shotReady === true", timeout=15000)
        except Exception:
            time.sleep(2)
        page.screenshot(path=str(out_dir / s["file"]))
        print("shot", s["file"], f"{w}x{h}")
        page.close()
print("done ->", out_dir)
