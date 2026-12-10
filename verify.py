"""Validate the public release and reproduce the guide's format counts."""
import csv
from collections import Counter
from pathlib import Path

def read(name):
    with (Path(__file__).parent / "data" / name).open(encoding="utf8", newline="") as f:
        return list(csv.DictReader(f))

videos = read("videos.csv")
comments = read("comments.csv")
assert len(videos) == len({v["video_id"] for v in videos}) == 2266
assert sum(v["coded"] == "1" for v in videos) == 1657
for v in videos:
    eligible = (v["coded"] == "1" and float(v["is_educational"]) >= .65
                and int(v["views"] or 0) > 0)
    assert eligible == (v["in_study"] == "1")
study = {v["video_id"]: v for v in videos if v["in_study"] == "1"}
assert len(study) == 1443
assert len({v["author_handle"] for v in study.values()}) == 835
assert len(comments) == len({c["comment_key"] for c in comments}) == 13820
assert len({c["video_id"] for c in comments}) == 340
assert Counter(c["models_present"] for c in comments) == {"1": 12820, "3": 1000}
counts = Counter(v["narrative_structure"] for v in study.values())
responses = Counter(study[c["video_id"]]["narrative_structure"] for c in comments)
print("Videos  Comments  Format")
for key, n in counts.most_common():
    print(f"{n:6}  {responses[key]:8}  {key}")
