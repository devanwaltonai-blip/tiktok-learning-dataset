# Dataset Card: How TikTok Teaches (v1.1)

**Curator:** Devan Walton ([ORCID: 0009-0009-4905-7976](https://orcid.org/0009-0009-4905-7976))  
**DOI:** [10.5281/zenodo.25078836](https://doi.org/10.5281/zenodo.25078836) (Concept DOI: [10.5281/zenodo.25078835](https://doi.org/10.5281/zenodo.25078835))  
**Release Date:** December 10, 2026  
**License:** CC-BY-4.0 (code and annotations; underlying third-party TikTok posts remain subject to their respective rights)  
**Interactive Explorer:** https://devanwaltonai-blip.github.io/tiktok-learning-dataset/  
**Repository:** https://github.com/devanwaltonai-blip/tiktok-learning-dataset

## Overview

This dataset examines how short-form educational TikTok videos explain complex scientific, engineering, and everyday design concepts—and how viewers respond in public comments. It focuses on the tension between conventional step-by-step explainers, misconception-refutation clips, and viral iterative failure-escalation ("educational brainrot") videos that walk viewers through naive attempts, cascading physical failures, and iterative fixes before declaring, *"Congratulations, genius, you have just invented the seawall."*

## Composition

- **`data/videos.csv`**: 2,266 deduplicated public TikTok video records across 799+ creator accounts spanning seven STEM and everyday-design domains (1,657 scored across three independent calibrated decision-model families; 1,443 in-study educational videos with `in_study = 1`, `is_educational >= 0.65`, and `views > 0` across 835 handles).
- **`data/comments.csv`**: 13,820 coded top-level audience comments linked via `video_id` to 340 in-study educational videos (1,000 cross-coded by all three model families; 12,820 coded by Gemini Decision 1).
- **`data/reliability.json`**: Formal tri-model inter-rater reliability (Krippendorff's $\alpha$, pairwise Pearson $r$ or Cohen's $\kappa$, and per-model calibration averages) across all 16 video dimensions (*n* = 1,657) and 3 comment dimensions (*n* = 1,041 validation panel).

## Sampling Design

To prevent popularity-only survivorship bias, records were gathered via two complementary sampling arms: (1) 50 multi-domain keyword queries combining failure-escalation and paradox hooks with relevance- and date-sorted searches across seven STEM domains, and (2) multi-video catalogs (up to 40–49 videos per account) across 26 core creators to enable within-creator fixed-effects comparisons. Proportions in this benchmark reflect a purposefully balanced multi-format sample rather than a random draw of all TikTok uploads.

## Coding Methodology & Reliability

Every scored video transcript and caption was rated independently by three separate calibrated decision-model families (`gemini-decision-1`, `gpt-6-luna`, and `jev-1.14.0`). Core structural and learning-science dimensions achieved substantial to near-perfect inter-model agreement ($\alpha = .70\text{–}.95$, including `.95` for participatory agency, `.90` for failure-escalation depth, `.89` for topic domain, `.85` for rational reconstruction, `.83` for causal mechanism depth, `.82` for brainrot absurdity, `.81` for misconception refutation, `.80` for narrative structure, and `.77` for illusion of simplicity). Audience cognitive stance achieved $\alpha = .72$ (72.3% exact three-way agreement). The exploratory `epistemic_accuracy_risk` score achieved low inter-model agreement ($\alpha = .38$) and should not be treated as an objective fact-checking oracle.

## Privacy & Ethical Considerations

To protect ordinary viewers' privacy and respect platform terms, public release files omit viewer usernames, original comment IDs, raw comment text, raw captions, transcripts, and audiovisual media. Public creator handles and TikTok URLs are retained strictly for scholarly provenance and replication. Researchers should not attempt to re-identify individual commenters.

## Citation

> Walton, D. (2026). *How TikTok Teaches: Educational Short-Form Videos, Learning-Science Structure, and Audience Responses* (Version 1.1) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.25078836
