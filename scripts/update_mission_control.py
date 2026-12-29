#!/usr/bin/env python3
"""Render public-only repository telemetry to a self-contained SVG.
No third-party dependencies. Failure leaves the last successful asset intact.
"""
import argparse
import collections
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode, quote
from xml.sax.saxutils import escape

OWNER = "lakshyatyagi24"
OUT = Path(__file__).resolve().parents[1] / "assets/mission/signal.svg"

def fetch_repos(owner):
    """Use only the public user-repositories endpoint; filter again defensively."""
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "mission-control-profile",
               "X-GitHub-Api-Version": "2022-11-28"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    rows = []
    for page in range(1, 101):
        url = f"https://api.github.com/users/{quote(owner, safe='')}/repos?" + urlencode(
            {"type": "owner", "sort": "full_name", "direction": "asc", "per_page": 100, "page": page})
        with urlopen(Request(url, headers=headers), timeout=30) as res:
            batch = json.load(res)
        if not isinstance(batch, list):
            raise ValueError("Unexpected repository API response")
        rows.extend(batch)
        if len(batch) < 100:
            return rows
    raise ValueError("Pagination limit reached; refusing to publish incomplete totals")

def summarize(rows):
    # Fail closed if malformed rather than including unknown visibility.
    repos = {r["id"]: r for r in rows if r.get("private") is False
             and r.get("fork") is False
             and r.get("owner", {}).get("login", "").casefold() == OWNER.casefold()
             and r.get("name") != OWNER}
    languages = collections.Counter(r["language"] for r in repos.values() if r.get("language"))
    return {"repos": len(repos),
            "stars": sum(int(r.get("stargazers_count") or 0) for r in repos.values()),
            "forks": sum(int(r.get("forks_count") or 0) for r in repos.values()),
            "languages": sorted(languages.items(), key=lambda x: (-x[1], x[0].casefold()))[:4]}

def render(data=None):
    stats = [("ORIGINAL REPOS", "—"), ("STARS RECEIVED", "—"), ("FORKS RECEIVED", "—")]
    note = "First refresh pending · source: public repository metadata"
    language = "Language breakdown will appear after the first successful refresh."
    if data is not None:
        stats = [("ORIGINAL REPOS", f"{data['repos']:,}"), ("STARS RECEIVED", f"{data['stars']:,}"), ("FORKS RECEIVED", f"{data['forks']:,}")]
        note = "Public owned non-fork repositories · profile repository excluded"
        language = "Primary languages by repo count: " + ("  ·  ".join(f"{name} {count}" for name, count in data["languages"]) or "No language data")
    tiles = []
    for i, (label, value) in enumerate(stats):
        x = 28 + 354 * i
        tiles.append(f'<rect x="{x}" y="62" width="336" height="102" rx="15" fill="#16273b" stroke="#416071"/>'
                     f'<text x="{x+20}" y="91" font-size="15" fill="#a4c5d0">{escape(label)}</text>'
                     f'<text x="{x+20}" y="143" font-size="46" font-weight="bold" fill="#6ee7c9">{escape(value)}</text>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="248" viewBox="0 0 1120 248" role="img" aria-labelledby="t d">
<title id="t">Public GitHub signal</title><desc id="d">{escape(note)}. {escape(language)}</desc>
<rect width="1120" height="248" rx="20" fill="#0f192b"/><rect x="1" y="1" width="1118" height="246" rx="20" fill="none" stroke="#33475a"/>
<g font-family="ui-monospace,Consolas,monospace">
<text x="28" y="37" font-size="19" font-weight="bold" fill="#eaf6f6">PUBLIC SIGNAL</text>
<text x="1092" y="37" font-size="15" text-anchor="end" fill="#6ee7c9">GITHUB API</text>
{''.join(tiles)}
<text x="28" y="193" font-size="18" fill="#eaf6f6">{escape(language)}</text>
<text x="28" y="222" font-size="15" fill="#9cb3c4">{escape(note)}</text>
</g>
</svg>
'''

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--fixture", type=Path, help="Render from a JSON list of repo records")
    parser.add_argument("--initial", action="store_true", help="Render a truthful pending-state card")
    parser.add_argument("--output", type=Path, default=OUT)
    args = parser.parse_args()
    if args.initial and args.fixture:
        parser.error("Choose --initial or --fixture, not both.")
    data = None if args.initial else summarize(json.loads(args.fixture.read_text()) if args.fixture else fetch_repos(OWNER))
    svg = render(data)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    # Do not touch the file when its content is unchanged.
    if not args.output.exists() or args.output.read_text() != svg:
        temp = args.output.with_suffix(".tmp")
        temp.write_text(svg, encoding="utf-8")
        temp.replace(args.output)

if __name__ == "__main__":
    main()
