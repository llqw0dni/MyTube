"""Render a badge from public GitHub APK downloads, optionally updating its branch."""
import argparse
import base64
import json
import subprocess

REPOSITORY = "repos/llqw0dni/MyTube"
BRANCH = "download-count"
FILE = "downloads.svg"


def github(path, body=None):
    command = ["gh", "api", f"{REPOSITORY}/{path}"]
    if body is not None:
        command.extend(["--method", "PUT", "--input", "-"])
    output = subprocess.check_output(command, input=json.dumps(body).encode() if body else None)
    return json.loads(output)


def count_apks():
    total = 0
    page = 1
    while True:
        releases = github(f"releases?per_page=100&page={page}")
        for release in releases:
            if release["draft"]:
                continue
            for asset in release["assets"]:
                if asset["state"] == "uploaded" and asset["name"].lower().endswith(".apk"):
                    total += asset["download_count"]
        if len(releases) < 100:
            return total
        page += 1


def badge(total):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="190" height="26" role="img" aria-label="{total:,} APK downloads">
  <title>{total:,} APK downloads across all public releases</title>
  <rect width="190" height="26" rx="6" fill="#252630"/>
  <path d="M119 0h65a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-65Z" fill="#be2447"/>
  <g fill="#fff" font-family="Verdana,Arial,sans-serif" font-size="12" text-anchor="middle">
    <text x="60" y="17">APK downloads</text>
    <text x="154" y="17" font-weight="bold">{total:,}</text>
  </g>
</svg>
"""


def publish(svg):
    current = github(f"contents/{FILE}?ref={BRANCH}")
    if base64.b64decode(current["content"]) == svg.encode():
        return
    identity = {"name": "MyTube Project", "email": "mytube-project@users.noreply.github.com"}
    github(f"contents/{FILE}", {
        "branch": BRANCH,
        "message": "Refresh public APK download count",
        "sha": current["sha"],
        "content": base64.b64encode(svg.encode()).decode(),
        "committer": identity,
        "author": identity,
    })


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--publish", action="store_true")
    args = parser.parse_args()
    svg = badge(count_apks())
    if args.publish:
        publish(svg)
    else:
        print(svg, end="")
