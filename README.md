# How TikTok teaches

[Explore the interactive guide](https://devanwaltonai-blip.github.io/tiktok-learning-dataset/) · [Download the data and documentation](https://devanwaltonai-blip.github.io/tiktok-learning-dataset/tiktok-learning-v1.zip) · [Coding rubric](RUBRIC.md)

How do short videos explain why a design fails? What do viewers say when the narrator invites them to fix it? Compare five ways of explaining ideas on TikTok and six kinds of audience response.

## Start with the study sample

| File | Unit | Coverage |
| --- | --- | --- |
| [videos.csv](data/videos.csv) | One public TikTok video | 2,266 collected, 1,657 scored, 1,443 in the study |
| [comments.csv](data/comments.csv) | One coded top-level response | 13,820 responses across 340 study videos |
| [reliability.json](data/reliability.json) | Agreement by dimension | 1,657 videos and a separate 1,041-comment reliability panel |

Read both CSVs as UTF-8. **Import video_id as text** to preserve every digit. Blanks indicate missing or inapplicable values. Filter videos to `in_study = 1` to select the 1,443 educational videos from 835 creator handles. To count videos, use the video table before joining. A join repeats each video once per sampled response.

```python
import pandas as pd

videos = pd.read_csv("data/videos.csv", dtype={"video_id": "string"}, keep_default_na=False)
comments = pd.read_csv("data/comments.csv", dtype={"video_id": "string"})
study = videos.query("in_study == 1")
print(study.narrative_structure.value_counts())
responses = comments.merge(study[["video_id", "narrative_structure"]],
                           on="video_id", validate="many_to_one")
assert len(responses) == len(comments)
print(pd.crosstab(responses.narrative_structure, responses.comment_cognitive_type,
                  normalize="index").round(3))
```

Run `python verify.py` with Python 3.9+ for a dependency-free check and a breakdown by format. The repository also includes `chart_data.py`, which regenerates the interactive chart counts from the two CSV files.

## How the sample was built

The researchers used Monid AI to collect public TikTok records through targeted keyword searches, relevance and date sorting, and creator catalogs. Posts span April 2020 to December 2026. Counts reflect collection-time snapshots. Public links can change. The sample deliberately includes several teaching formats and does not estimate their prevalence across TikTok.

Three models scored 1,657 videos using captions and transcripts. The study retained videos with an educational probability of at least 0.65 and positive views. The 214 remaining scored videos and 609 unscored records stay in the table for sensitivity and coverage checks.

The comment sample covers a subset of videos and excludes very short responses. Gemini scored every released comment. OpenAI and TypeSafe also scored 1,000 of them. The larger reliability panel includes records outside the final linked sample. See [field definitions](CODEBOOK.md) and the [exact scoring prompts and anchors](RUBRIC.md).

Viewer language can suggest curiosity, humor or self-confidence. It cannot establish learning gains. Comments cluster within videos and videos within creators. Account for those dependencies when estimating uncertainty. Treat the low-agreement factual accuracy risk score as exploratory.

## Privacy and citation

This release retains public creator attribution and video links. It omits viewer handles, original comment IDs, comment text, captions, transcripts and audiovisual files. Please avoid attempts to identify viewers. For corrections or removal requests, use [Issues](https://github.com/devanwaltonai-blip/tiktok-learning-dataset/issues) without posting private information.

Suggested citation — *How TikTok teaches: Educational videos and audience responses*. Dataset, version 1.0 (10 December 2026). https://github.com/devanwaltonai-blip/tiktok-learning-dataset

Third-party material remains subject to its respective rights.
