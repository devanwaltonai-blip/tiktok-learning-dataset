# Coding guide

Study rubric rubric_v2_1. Binary fields report probabilities. Score fields report expected values. For category fields, use the labels listed below.

## Videos

### `is_educational` (binary)

Does this video transcript genuinely attempt to explain a real-world scientific, engineering, technical, historical, economic, or everyday-design concept or mechanism (as opposed to a pure comedy skit, horror story, product advertisement, movie clip, vlog, or candy/trivia guessing game)?


### `topic_domain` (choice)

Select the primary subject domain of this video.

- `civil_structural` — Bridges, seawalls, dams, tunnels, roads, buildings, foundations, railways, coastal or civil infrastructure.
- `mechanical_aerospace` — Engines, aircraft, cars, ships, gears, turbines, propulsion, tires, machinery, or aerospace.
- `everyday_design` — Everyday inventions and household or urban objects (zippers, locks, toilets, escalators, trampolines, pens, tools).
- `physics_space` — Fundamental physics, rockets, spaceflight, nuclear energy, pressure, magnetism, optics, or Earth/weather physics.
- `biology_medicine` — Human body, medicine, vaccines, anesthesia, evolution, neuroscience, anatomy, or biology.
- `computing_tech` — Microchips, internet, encryption, GPS, software, AI, electronics, or telecommunications.
- `economics_systems` — Money, inflation, traffic jams, markets, finance, logistics, or urban/social systems.
- `history_other` — History, geography, general trivia, or non-STEM / other topics.

### `ai_templated_style` (score)

How strongly does this script exhibit formulaic, translated, or AI-generated viral explainer phrasing (e.g., literal translated templates like 'Whoever invented X was a genius', robotic transitions, generic narration) versus a natural, spontaneous human speaker?

- `0` — Clearly spontaneous, natural human speaker or conversational educator voice
- `1` — Scripted human explainer with polished standard narration
- `2` — Formulaic viral-template phrasing with mild synthetic or translated cues
- `3` — Strongly templated, awkwardly translated, or AI-generated explainer copy

### `narrative_structure` (choice)

Select the primary narrative/rhetorical structure of the explanation.

- `iterative_failure_escalation` — Walks step-by-step through 2 or more sequential Attempt -> Failure/Limitation -> Design Patch cycles building toward a working invention or system.
- `single_misconception_refutation` — Confronts ONE intuitive misconception, flaw, or surprising paradox and explains the real mechanism without multi-step design iteration.
- `step_by_step_how_it_works` — Sequential walkthrough of how an existing system works without motivating design features via failed naive attempts.
- `listicle_or_trivia` — Rapid collection of multiple facts, items, or accidental inventions without one deep causal arc.
- `narrative_or_other` — Historical anecdote, news/documentary report, product demo, skit, or non-explanatory format.

### `hook_strategy` (choice)

How does the opening of the video (first 1-2 sentences) hook the viewer?

- `paradox_or_flaw` — Opens by exposing a counterintuitive flaw, puzzle, danger, or common myth.
- `absurd_or_shock` — Opens with a crude, bizarre, comedic, or shock-value premise.
- `hypothetical_builder` — Opens by placing the viewer in a hypothetical design or problem-solving challenge ('If you want to build...').
- `awe_or_genius_claim` — Opens with praise, amazement, or curiosity claim ('Whoever invented X was a genius').
- `direct_expository` — Opens with a straightforward declarative topic statement or direct question without shock or builder framing.

### `failure_escalation_depth` (score)

How many distinct, genuine 'Naive/Prior Design -> Failure Mode or Limitation -> Concrete Design Patch' iterations does the script walk through? Do NOT count casual conversational 'but/so' transitions in stories.

- `0` — Zero failure-and-patch design iterations
- `1` — One single design flaw/limitation and its fix
- `2` — Two sequential failure-and-patch iterations
- `3` — Three sequential failure-and-patch iterations
- `4` — Four or more sequential failure-and-patch iterations

### `participatory_agency` (score)

How strongly does the script cast the viewer ('you') as the active inventor or problem-solver?

- `0` — Detached third-person exposition ('Engineers build...', 'It works by...')
- `1` — Light viewer address ('Have you ever wondered...?', 'Imagine...')
- `2` — Active viewer simulation ('If you build a wall... so you curve it...')
- `3` — Full co-inventor arc with explicit competence/ego payoff ('Clever... Congratulations, genius, you just invented X')

### `rational_reconstruction` (binary)

Does the script use ahistorical 'rational reconstruction' — presenting an existing invention or engineering system as if a single clever designer invented it linearly by patching one flaw after another, rather than recounting its actual historical development?


### `misconception_refutation` (score)

To what extent does the script explicitly surface a naive intuition or common misconception and refute it by explaining why it fails (Refutation Text / conceptual change principle)?

- `0` — Never surfaces a naive intuition or misconception
- `1` — Implicitly hints at a simpler approach without explaining why it fails
- `2` — Explicitly states a naive intuition or misconception and explains why it fails before giving the correct model
- `3` — Repeatedly elicits and refutes cascading intuitive expectations across multiple steps

### `causal_mechanism_depth` (score)

Rate the depth of physical, technical, or causal mechanism explanation in this transcript.

- `0` — Surface trivia or labeling with no causal explanation
- `1` — Single-link cause-and-effect statement ('curved walls deflect waves')
- `2` — Multi-step causal mechanism explaining how underlying forces, energy, or interactions operate
- `3` — Systems-level trade-off reasoning explaining competing constraints (fixing failure A creates constraint B, requiring integrated design)

### `contrasting_cases` (binary)

Does the script explicitly compare two or more concrete design or system variants differing on a key structural variable so the viewer can see what that variable causes (e.g., straight vs. curved seawall, square vs. round airplane windows, flat vs. banked road)?


### `analogical_bridging` (binary)

Does the script anchor an unfamiliar technical concept to a concrete everyday analogy or familiar object (e.g., sandcastle to dike, thumbtack to pile hammer, ice cube in oven to turbine blade, bike pedals to crankshaft)?


### `scaffolding_coherence` (score)

Rate the logical and pedagogical scaffolding coherence from step to step for a novice viewer (vs. jarring unexplained leaps, skipped mechanisms, or absurd jumps like 'so you build a nuclear power plant').

- `0` — Fragmented, incoherent, unexplained jargon dump, or jarring/absurdist logical leaps
- `1` — Loosely connected steps with noticeable skipped links or hand-waving
- `2` — Smooth, logically connected step-by-step progression accessible to a novice
- `3` — Exemplary progressive elaboration where every step builds tightly on the prior constraint without extraneous jargon

### `brainrot_absurdity` (score)

Rate the degree of absurdist, crude, shock-humor, or internet-'brainrot' tone in the script.

- `0` — Serious, straightforward educational tone
- `1` — Light playful humor, mild hyperbole, or casual conversational tone
- `2` — Heavy internet slang, meme tropes, sensationalism, or exaggerated comedic framing
- `3` — Overtly absurdist, crude, shock-humor, or intentionally nonsensical escalation premises ('brainrot' style)

### `epistemic_accuracy_risk` (score)

Assess ONLY the factual and scientific accuracy of the technical or causal claims in this transcript (ignore comedic tone or ahistorical 'you invented it' framing; judge strictly whether the underlying physics, engineering, biology, or factual claims are true or erroneous).

- `0` — Core scientific/technical claims are accurate for a short-form explanation
- `1` — Mostly accurate core mechanism with minor oversimplification or omitted nuance
- `2` — Contains noticeable factual/conceptual errors, garbled logic, or misleading causal claims
- `3` — Core mechanism is factually false, fabricated, pseudoscientific, or nonsensical

### `illusion_of_simplicity_risk` (score)

How strongly does the explanation risk inducing an 'illusion of explanatory depth' by making complex engineering or scientific breakthroughs look trivially obvious or effortless?

- `0` — Honestly conveys real complexity, constraints, or limits of a short explanation
- `1` — Moderate compression appropriate for short-form without implying effortless mastery
- `2` — Smoothly glosses over major hard hurdles so the solution looks deceptively simple
- `3` — Strong illusion of effortless mastery — compresses major breakthroughs into trivial one-liners ('just add X, boom, genius')

## Comments

### `comment_cognitive_type` (choice)

Classify the primary cognitive or social response expressed by this TikTok viewer comment.

- `genuine_learning_aha` — Expresses new understanding, insight, gratitude for learning, or appreciation of how the mechanism works.
- `curiosity_or_transfer_question` — Asks a substantive 'what if / why not / how does this apply to Y?' follow-up question or tests a boundary case.
- `technical_critique_or_correction` — Points out a factual/physical error, missing constraint, counterexample, or domain-expert nuance.
- `participatory_ego_play` — Playfully adopts the co-inventor persona ('I'm so smart', 'I did that?', 'I invented this').
- `scaffolding_or_ai_callout` — Calls out skipped logical jumps ('1, 2, skip a few', 'nuclear power plant'), AI voice/slop, or stolen/reposted scripts.
- `humor_meme_or_offtopic` — Pure joke, meme, emoji, tag, or off-topic banter unrelated to the explanation's mechanism.

### `shows_curiosity_or_transfer` (binary)

Does this comment ask a meaningful follow-up question, probe an edge case, or connect the video's concept to another real-world context?


### `challenges_accuracy_or_logic` (binary)

Does this comment challenge the scientific/historical accuracy, realism, completeness, or logical leaps of the video?

