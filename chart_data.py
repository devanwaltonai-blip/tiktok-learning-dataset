"""Run python chart_data.py to rebuild the website's aggregate counts."""
import csv
import json
from collections import Counter
from pathlib import Path

root = Path(__file__).parent

def read(name):
    with (root / "data" / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))

videos = {r["video_id"]: r["narrative_structure"]
          for r in read("videos.csv") if r["in_study"] == "1"}
comments = read("comments.csv")
groups = {}
for kind in sorted(set(videos.values())):
    rows = [r for r in comments if videos[r["video_id"]] == kind]
    groups[kind] = dict(videos=len({r["video_id"] for r in rows}),
                        total=len(rows),
                        counts=Counter(r["comment_cognitive_type"] for r in rows))
assert sum(g["total"] for g in groups.values()) == 13820
(root / "counts.js").write_text("const groups = " + json.dumps(
    groups, sort_keys=True, indent=2) + ";\n", encoding="utf-8")
