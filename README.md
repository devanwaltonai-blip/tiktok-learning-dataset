# How TikTok Teaches (v1.1)

**Curator:** Devan Walton ([ORCID: 0009-0009-4905-7976](https://orcid.org/0009-0009-4905-7976)) · **DOI:** [10.5281/zenodo.25078836](https://doi.org/10.5281/zenodo.25078836) (Concept DOI: [10.5281/zenodo.25078835](https://doi.org/10.5281/zenodo.25078835))

[Explore the interactive website](https://devanwaltonai-blip.github.io/tiktok-learning-dataset/) · [Download the v1.1 bundle](https://devanwaltonai-blip.github.io/tiktok-learning-dataset/tiktok-learning-v1.zip) · [Dataset Card](DATASET_CARD.md) · [Codebook](CODEBOOK.md) · [Coding Rubric](RUBRIC.md)

How do 60-second TikTok videos teach through iterative failure—and why do viewers respond *"I'm so smart"* instead of asking follow-up questions? This open learning-sciences dataset pairs **2,266 public TikTok videos** (1,657 scored across three independent calibrated decision models; **1,443 in-study educational videos** across 835 creators) with **13,820 coded audience comments** across 340 videos.

## Start with the study sample

| File | Unit | Coverage |
| --- | --- | --- |
| [data/videos.csv](data/videos.csv) | One public TikTok video | 2,266 collected, 1,657 scored, 1,443 in-study (`in_study = 1`) |
| [data/comments.csv](data/comments.csv) | One coded top-level comment | 13,820 responses across 340 study videos |
| [data/reliability.json](data/reliability.json) | Inter-model agreement | 1,657 videos and 1,041-comment tri-model validation panel |
| [figures/](figures/) | Publication figures | 6 high-resolution monochrome plates (600-DPI PNG + Vector PDF) |

Read both CSVs as UTF-8 and **import `video_id` as text** to preserve all 19 digits. Filter `videos.csv` to `in_study == 1` for the 1,443 educational study videos.

```python
import pandas as pd

videos = pd.read_csv("data/videos.csv", dtype={"video_id": "string"}, keep_default_na=False)
comments = pd.read_csv("data/comments.csv", dtype={"video_id": "string"})
study = videos.query("in_study == 1")
print(study.narrative_structure.value_counts())

responses = comments.merge(
    study[["video_id", "narrative_structure"]],
    on="video_id",
    validate="many_to_one",
)
assert len(responses) == len(comments)
print(pd.crosstab(responses.narrative_structure, responses.comment_cognitive_type, normalize="index").round(3))
```

Run `python verify.py` with Python 3.9+ for a zero-dependency integrity check, or run `python chart_data.py` to regenerate `site_data.js` and `tiktok-learning-v1.zip` directly from the CSV/JSON tables.

## Privacy and Citation

This release retains public creator handles and TikTok links for provenance while omitting viewer usernames, original comment IDs, raw comment text, raw captions, transcripts, and audiovisual media. Please respect viewer privacy and avoid re-identification attempts.

### APA Citation

> Walton, D. (2026). *How TikTok Teaches: Educational Short-Form Videos, Learning-Science Structure, and Audience Responses* (Version 1.1) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.25078836

### BibTeX

```bibtex
@dataset{walton_2026_tiktok_learning,
  author    = {Walton, Devan},
  title     = {How TikTok Teaches: Educational Short-Form Videos, Learning-Science Structure, and Audience Responses},
  version   = {1.1},
  year      = {2026},
  month     = dec,
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25078836},
  url       = {https://doi.org/10.5281/zenodo.25078836},
  note      = {ORCID: 0009-0009-4905-7976}
}
```
