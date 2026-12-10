# Field definitions

Each video appears once. Join comments to videos on the exact text of `video_id`. All counts are snapshots. An empty cell does not imply zero.

## Videos

| Fields | Interpretation |
| --- | --- |
| video_id, author_handle, url | Platform ID as a string, public creator handle at collection and canonical video link |
| posted_at, duration_sec | ISO 8601 publication time in UTC and running time in seconds |
| source_group | Discovery batch. Creator feeds and catalogs sample channels. Target and control batches use different search terms. These are sampling labels, not experimental assignments. |
| views, likes, comments_count, shares, saves | Platform totals, including comments beyond the study sample |
| creator_followers | Follower count for the creator when observed |
| transcript_status, transcript_language | Retrieval result and reported track language. An error or no_speech_404 means a track was unavailable to the collector. |
| coded, in_study | 1 for a record with model annotations and 1 for the final analysis subset, respectively. Otherwise 0. |
| word_count, words_per_sec | Transcript word count and approximate words per second of video |
| time_to_first_conflict_sec | Start of the first caption segment matching an English conflict cue such as “but”, “problem” or “fails”. A blank can mean no match. |
| you_ratio | Second-person terms such as “you” and “your” per 100 transcript words |
| clone_cluster_id | Candidate shared-script group linked by Jaccard similarity of at least 0.25 between filtered word sets in likely English transcripts. Links are transitive. A match does not prove copying. |
| like_rate, save_rate, share_rate | Corresponding action count divided by views, multiplied by 100 |
| views_per_follower | Views divided by followers where defined |
| models_present | Number of contributing models |

## Reading the 16 video dimensions

The [rubric](RUBRIC.md) defines each field, category and scale point. The suffixes below apply across dimensions. For example, `failure_escalation_depth` is the mean expected score on a 0–4 scale. A value of 2.5 is possible.

- **Binary and score fields** report a mean probability (0–1) or mean expected score. The suffix `_sd` gives the population standard deviation across models.
- **Choice fields** report the category with the largest mean probability. The suffix `_prob` gives that probability and `_agree3` equals 1 when all three top choices match.
- **Provider suffixes** `_gemini`, `_openai` and `_typesafe` give each model's own value or top category.
- **mean_uncertainty** averages the standard deviations divided by scale range for numeric dimensions and one minus the winning probability for choice dimensions. It is a descriptive index.

## Comments

| Field | Interpretation |
| --- | --- |
| comment_key | Unique release-local row label. It cannot link viewers across responses. |
| video_id | Parent video in the study sample |
| likes | Likes on the individual response |
| comment_cognitive_type | Highest mean probability among six response categories in the [rubric](RUBRIC.md#comments) |
| shows_curiosity_or_transfer | Mean probability of a substantive follow-up, edge case or new application |
| challenges_accuracy_or_logic | Mean probability of questioning accuracy, realism or reasoning |
| models_present | 1 for Gemini alone or 3 for Gemini, OpenAI and TypeSafe |

## Agreement

In [reliability.json](data/reliability.json), each section gives its panel size and statistics by dimension. Krippendorff's alpha measures chance-adjusted agreement. Pairwise correlations describe association. Exact agreement measures matching choices. The 1,041-comment panel was evaluated before restricting the released comments to study videos.
