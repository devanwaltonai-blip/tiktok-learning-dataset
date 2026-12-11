"""Regenerate site_data.js (all 1,443 real study videos + interactive chart aggregates),
counts.js, and tiktok-learning-v1.zip directly from the public CSV/JSON release files.

Runs with Python 3.9+ standard library only.
"""

from __future__ import annotations

import csv
import json
import math
import statistics
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"

FMT_KEYS = [
    "iterative_failure_escalation",
    "single_misconception_refutation",
    "step_by_step_how_it_works",
    "listicle_or_trivia",
    "narrative_or_other",
]
FMT_IDX = {k: i for i, k in enumerate(FMT_KEYS)}

DOM_KEYS = [
    "everyday_design",
    "civil_structural",
    "mechanical_aerospace",
    "physics_space",
    "computing_tech",
    "biology_medicine",
    "economics_systems",
    "history_other",
]
DOM_IDX = {k: i for i, k in enumerate(DOM_KEYS)}

COMM_TYPES = [
    "genuine_learning_aha",
    "curiosity_or_transfer_question",
    "participatory_ego_play",
    "technical_critique_or_correction",
    "scaffolding_or_ai_callout",
    "humor_meme_or_offtopic",
]


def fval(v: str, default: float = 0.0) -> float:
    try:
        return float(v) if v not in ("", None) else default
    except ValueError:
        return default


def ival(v: str, default: int = 0) -> int:
    try:
        return int(float(v)) if v not in ("", None) else default
    except ValueError:
        return default


def mean_safe(vals: list[float]) -> float:
    return round(sum(vals) / len(vals), 3) if vals else 0.0


def med_safe(vals: list[float]) -> float:
    return round(statistics.median(vals), 2) if vals else 0.0


def main() -> None:
    with (DATA / "videos.csv").open(encoding="utf-8", newline="") as f:
        all_videos = list(csv.DictReader(f))
    with (DATA / "comments.csv").open(encoding="utf-8", newline="") as f:
        comments = list(csv.DictReader(f))
    reliability = json.loads((DATA / "reliability.json").read_text(encoding="utf-8"))

    study = [r for r in all_videos if r["in_study"] == "1"]
    study_by_id = {r["video_id"]: r for r in study}

    # Index comments by video_id
    comms_by_vid: dict[str, list[dict[str, str]]] = defaultdict(list)
    for c in comments:
        if c["video_id"] in study_by_id:
            comms_by_vid[c["video_id"]].append(c)

    # 1. Audience reactions by 5 formats + Clean vs. Absurdist ("Brainrot") Iterative split
    comment_groups: dict[str, dict] = {}
    for fmt in FMT_KEYS:
        rows = [c for c in comments if study_by_id[c["video_id"]]["narrative_structure"] == fmt]
        vids_here = {c["video_id"] for c in rows}
        cnt = Counter(c["comment_cognitive_type"] for c in rows)
        comment_groups[fmt] = {
            "videos": len(vids_here),
            "total": len(rows),
            "counts": {t: cnt.get(t, 0) for t in COMM_TYPES},
        }

    # Clean vs Absurdist ("Brainrot" >= 1.8) groups matching publication Figure 2
    def _group_stats(v_list: list[dict[str, str]]) -> dict:
        v_ids = {r["video_id"] for r in v_list}
        rows = [c for vid in v_ids for c in comms_by_vid.get(vid, [])]
        cnt = Counter(c["comment_cognitive_type"] for c in rows)
        # Also per-video means for k >= 10
        pv_sub, pv_ego, pv_aha, pv_cur = [], [], [], []
        for vid in v_ids:
            cs = comms_by_vid.get(vid, [])
            if len(cs) >= 10:
                n = len(cs)
                aha = sum(1 for c in cs if c["comment_cognitive_type"] == "genuine_learning_aha")
                cur = sum(1 for c in cs if c["comment_cognitive_type"] == "curiosity_or_transfer_question")
                ego = sum(1 for c in cs if c["comment_cognitive_type"] == "participatory_ego_play")
                pv_sub.append(100.0 * (aha + cur) / n)
                pv_aha.append(100.0 * aha / n)
                pv_cur.append(100.0 * cur / n)
                pv_ego.append(100.0 * ego / n)
        return {
            "videos": len({c["video_id"] for c in rows}),
            "k10": len(pv_sub),
            "total": len(rows),
            "counts": {t: cnt.get(t, 0) for t in COMM_TYPES},
            "pv_substantive": round(sum(pv_sub) / len(pv_sub), 1) if pv_sub else 0.0,
            "pv_aha": round(sum(pv_aha) / len(pv_aha), 1) if pv_aha else 0.0,
            "pv_curiosity": round(sum(pv_cur) / len(pv_cur), 1) if pv_cur else 0.0,
            "pv_ego": round(sum(pv_ego) / len(pv_ego), 1) if pv_ego else 0.0,
        }

    paradox_groups = {
        "step_clean": _group_stats([r for r in study if r["narrative_structure"] == "step_by_step_how_it_works" and fval(r["brainrot_absurdity"]) < 1.8]),
        "refut_clean": _group_stats([r for r in study if r["narrative_structure"] == "single_misconception_refutation" and fval(r["brainrot_absurdity"]) < 1.8]),
        "iter_clean": _group_stats([r for r in study if r["narrative_structure"] == "iterative_failure_escalation" and fval(r["brainrot_absurdity"]) < 1.8]),
        "absurdist": _group_stats([r for r in study if fval(r["brainrot_absurdity"]) >= 1.8]),
    }

    # 2. Format profiles (means + engagement medians)
    format_profiles = {}
    for fmt in FMT_KEYS:
        sub = [r for r in study if r["narrative_structure"] == fmt]
        views_l = [ival(r["views"]) for r in sub if ival(r["views"]) > 0]
        likes_l = [fval(r["like_rate"]) for r in sub if r["like_rate"] != ""]
        saves_l = [fval(r["save_rate"]) for r in sub if r["save_rate"] != ""]
        shares_l = [fval(r["share_rate"]) for r in sub if r["share_rate"] != ""]
        format_profiles[fmt] = {
            "n": len(sub),
            "med_views": int(round(statistics.median(views_l))) if views_l else 0,
            "med_like": med_safe(likes_l),
            "med_save": med_safe(saves_l),
            "med_share": med_safe(shares_l),
            "refutation": mean_safe([fval(r["misconception_refutation"]) for r in sub]),
            "causal": mean_safe([fval(r["causal_mechanism_depth"]) for r in sub]),
            "scaffolding": mean_safe([fval(r["scaffolding_coherence"]) for r in sub]),
            "simplicity": mean_safe([fval(r["illusion_of_simplicity_risk"]) for r in sub]),
            "agency": mean_safe([fval(r["participatory_agency"]) for r in sub]),
            "brainrot": mean_safe([fval(r["brainrot_absurdity"]) for r in sub]),
            "contrasting": round(100.0 * sum(fval(r["contrasting_cases"]) for r in sub) / len(sub), 1),
            "analogy": round(100.0 * sum(fval(r["analogical_bridging"]) for r in sub) / len(sub), 1),
            "rational": round(100.0 * sum(fval(r["rational_reconstruction"]) for r in sub) / len(sub), 1),
        }

    # 3. Within-creator escalation depth (32 creators with >=4 educational videos & complete saves)
    by_creator: dict[str, list[dict[str, str]]] = defaultdict(list)
    for r in study:
        if r["author_handle"] and r["save_rate"] != "" and ival(r["views"]) > 0:
            by_creator[r["author_handle"]].append(r)

    multi_creators = {h: rows for h, rows in by_creator.items() if len(rows) >= 4}
    bins_v: dict[int, list[float]] = defaultdict(list)
    bins_s: dict[int, list[float]] = defaultdict(list)
    for h, rows in multi_creators.items():
        lvs = [math.log10(ival(r["views"])) for r in rows]
        srs = [fval(r["save_rate"]) for r in rows]
        mv, sv = statistics.mean(lvs), statistics.pstdev(lvs) or 1.0
        ms, ss = statistics.mean(srs), statistics.pstdev(srs) or 1.0
        for r, lv, sr in zip(rows, lvs, srs):
            d = fval(r["failure_escalation_depth"])
            b = 0 if d < 0.5 else 1 if d < 1.5 else 2 if d < 2.5 else 3
            bins_v[b].append((lv - mv) / sv)
            bins_s[b].append((sr - ms) / ss)

    within_creator = {
        "n_creators": len(multi_creators),
        "n_videos": sum(len(v) for v in multi_creators.values()),
        "bins": [],
    }
    for b, lbl in [(0, "0 cycles"), (1, "1 cycle"), (2, "2 cycles"), (3, "3+ cycles")]:
        vs, ss = bins_v[b], bins_s[b]
        n = len(vs)
        mv = sum(vs) / n if n else 0.0
        ms = sum(ss) / n if n else 0.0
        sev = (statistics.stdev(vs) / math.sqrt(n)) if n > 1 else 0.0
        ses = (statistics.stdev(ss) / math.sqrt(n)) if n > 1 else 0.0
        within_creator["bins"].append({
            "bin": b,
            "label": lbl,
            "n": n,
            "views_z": round(mv, 3),
            "views_se": round(sev, 3),
            "save_z": round(ms, 3),
            "save_se": round(ses, 3),
        })

    # 4. Domain concentration & like-rate lift
    domains_data = []
    for dk in DOM_KEYS:
        sub = [r for r in study if r["topic_domain"] == dk]
        it = [r for r in sub if r["narrative_structure"] == "iterative_failure_escalation"]
        oth = [r for r in sub if r["narrative_structure"] != "iterative_failure_escalation"]
        it_likes = [fval(r["like_rate"]) for r in it if r["like_rate"] != ""]
        oth_likes = [fval(r["like_rate"]) for r in oth if r["like_rate"] != ""]
        domains_data.append({
            "key": dk,
            "n": len(sub),
            "n_iter": len(it),
            "iter_pct": round(100.0 * len(it) / len(sub), 1) if sub else 0.0,
            "like_iter": round(sum(it_likes) / len(it_likes), 2) if it_likes else None,
            "like_other": round(sum(oth_likes) / len(oth_likes), 2) if oth_likes else None,
        })

    # 5. AI-Templated Style 4-tier tradeoff
    ai_tiers_spec = [
        ("Natural Human", 0.0, 0.75),
        ("Scripted Human", 0.75, 1.5),
        ("Viral Template", 1.5, 2.25),
        ("AI / Translated", 2.25, 3.01),
    ]
    ai_tiers = []
    for label, lo, hi in ai_tiers_spec:
        sub = [r for r in study if lo <= fval(r["ai_templated_style"]) < hi]
        simp = [fval(r["illusion_of_simplicity_risk"]) for r in sub]
        acc = [fval(r["epistemic_accuracy_risk"]) for r in sub]
        pv_aha, pv_cur = [], []
        for r in sub:
            cs = comms_by_vid.get(r["video_id"], [])
            if len(cs) >= 10:
                pv_aha.append(100.0 * sum(1 for c in cs if c["comment_cognitive_type"] == "genuine_learning_aha") / len(cs))
                pv_cur.append(100.0 * sum(fval(c["shows_curiosity_or_transfer"]) for c in cs) / len(cs))
        ai_tiers.append({
            "label": label,
            "n": len(sub),
            "k": len(pv_aha),
            "simplicity": mean_safe(simp),
            "accuracy_risk": mean_safe(acc),
            "aha_pct": round(sum(pv_aha) / len(pv_aha), 1) if pv_aha else 0.0,
            "curiosity_pct": round(sum(pv_cur) / len(pv_cur), 1) if pv_cur else 0.0,
        })

    # 6. Compact point array for all 1,443 in-study videos:
    # [fmt_i, dom_i, causal, simplicity, refutation, depth, brainrot, views, like_rate, save_rate, handle, url]
    points = []
    for r in study:
        points.append([
            FMT_IDX.get(r["narrative_structure"], 4),
            DOM_IDX.get(r["topic_domain"], 7),
            round(fval(r["causal_mechanism_depth"]), 2),
            round(fval(r["illusion_of_simplicity_risk"]), 2),
            round(fval(r["misconception_refutation"]), 2),
            round(fval(r["failure_escalation_depth"]), 2),
            round(fval(r["brainrot_absurdity"]), 2),
            ival(r["views"]),
            round(fval(r["like_rate"]), 2),
            round(fval(r["save_rate"]), 2),
            (r["author_handle"] or "")[:26],
            r["url"] or "",
        ])

    payload = {
        "counts": {
            "collected": len(all_videos),
            "scored": sum(1 for r in all_videos if r["coded"] == "1"),
            "study": len(study),
            "creators": len({r["author_handle"] for r in study}),
            "comments": len(comments),
            "comment_videos": len(comms_by_vid),
        },
        "comment_groups": comment_groups,
        "paradox_groups": paradox_groups,
        "format_profiles": format_profiles,
        "within_creator": within_creator,
        "domains": domains_data,
        "ai_tiers": ai_tiers,
        "points": points,
        "reliability": {
            "n_videos": reliability["videos"]["n"],
            "n_comments": reliability["comments"]["n"],
            "videos": {k: v["krippendorff_alpha"] for k, v in reliability["videos"]["dimensions"].items()},
            "comments": {k: v["krippendorff_alpha"] for k, v in reliability["comments"]["dimensions"].items()},
        },
    }

    js_text = "// Generated from public dataset files by chart_data.py\n"
    js_text += "window.TIKTOK_DATA = " + json.dumps(payload, separators=(",", ":")) + ";\n"
    (ROOT / "site_data.js").write_text(js_text, encoding="utf-8")
    print(f"Wrote site_data.js ({len(js_text):,} bytes, {len(points)} study video points)")

    # Keep legacy counts.js updated too
    (ROOT / "counts.js").write_text(
        "const groups = " + json.dumps(comment_groups, sort_keys=True, indent=2) + ";\n",
        encoding="utf-8",
    )

    # Rebuild tiktok-learning-v1.zip bundle cleanly
    zip_path = ROOT / "tiktok-learning-v1.zip"
    bundle_files = [
        "README.md",
        "CITATION.cff",
        "CODEBOOK.md",
        "RUBRIC.md",
        "DATASET_CARD.md",
        "verify.py",
        "chart_data.py",
        "data/videos.csv",
        "data/comments.csv",
        "data/reliability.json",
    ]
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel in bundle_files:
            p = ROOT / rel
            if p.exists():
                zf.write(p, arcname=f"tiktok-learning-v1/{rel}")
    print(f"Wrote {zip_path.name} ({zip_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
