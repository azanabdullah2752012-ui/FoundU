# Slop Report — FoundU

> Evaluated: 20 December 2026
> Target: `/Users/azanabdullah/Documents/git repos/FoundU` — React/Vite product UI
> Evidence channels: code / production build — unverifiable: rendered screenshots, responsive behavior, keyboard pass, live control clicks
> Brief provided: no
> Evaluator: slop-eval v1.1.0
> Framework: [pols.dev anti-slop design law](https://pols.dev/slop.md)

## Summary

| Metric | Value |
|--------|-------|
| **Slop Index** | **24.81/100** |
| Overall score | 75.19/100 |
| Grade | B — Considered |
| Tells detected | 12 (0 critical, 3 major, 9 minor) |
| Signature (Axis 7) | 64.3/100 |
| Absolute rules | 2 pass · 0 fail · 4 unverifiable |

FoundU is a thoughtful interactive learning workspace with real curriculum specificity and a strong custom focal interaction in `ThoughtSynthesizer`. What keeps it from feeling premium is not a broken interface; it is visual convergence: Plus Jakarta Sans, rounded white cards, hairline borders, icon-in-box patterns, full-page graph paper, and several unrelated accent colors make the product feel assembled from familiar education/dashboard conventions rather than signed by one unmistakable visual idea.

> Implementation follow-up: the highest-impact visual fixes from this baseline were applied after the audit. The global dot grid was removed, local texture was restrained, product chrome was brought back to the green system, and major headings now use a more characterful system display face. Lesson-diagram colors were intentionally preserved where they carry instructional meaning.

## Scorecard

| # | Axis | Weight | Score | Tells (crit/maj/min) |
|---|------|--------|-------|----------------------|
| 1 | Color & Light | 2x | 35/100 | 0/2/1 |
| 2 | Typography & Copy | 2x | 75/100 | 0/1/2 |
| 3 | Components & Ornament | 1x | 75/100 | 0/0/5 |
| 4 | Layout & Composition | 2x | 95/100 | 0/0/1 |
| 5 | Motion & Interaction | 1x | 100/100 | 0/0/0 |
| 6 | Execution & Craft | 2x | 100/100 | 0/0/0 |
| 7 | Signature & Uniqueness | 3x | 64.3/100 | — |
| 8 | Cohesion | 2x | 75/100 | — |

## Section Ledger

| Section | Verdict | Tells | Top findings | Action |
|---------|---------|-------|--------------|--------|
| Header / navigation | SUSPICIOUS | 3 | T1, K1, K13 | Replace generic status badges with a tighter product-specific status system |
| Curriculum / sidebar | SUSPICIOUS | 3 | K1, K22, K24 | Reduce icon-box and pill repetition; preserve the strong progress model |
| Thought Synthesizer | SUSPICIOUS | 4 | C9, C12, C15, K13 | Keep the artifact; simplify its substrate and palette |
| Lesson workspace | SUSPICIOUS | 2 | T4, K13 | Reserve mono for actual equations/data and vary surface treatment |
| Scratchpad / overlays | CLEAN | 0 | — | Keep; verify mobile escape and focus behavior in live testing |

**Section summary:** 0 CLEAN · 4 SUSPICIOUS · 0 INFLATED · 0 CRITICAL

## Detected tells

| ID | Tell | Sev | Section | Evidence |
|----|------|-----|---------|----------|
| C9 | Saturated accent sprayed everywhere | major | Thought Synthesizer / curriculum | Multiple unrelated vivid accents are defined in `src/index.css:23-33` and used across tracks in `src/components/navigation/KhanSidebar.tsx:25-43` and SVG glyphs in `src/components/atlas/CurriculumAtlas.tsx:31-136`. |
| C15 | Full-page grid / graph-paper background | major | Global canvas | `src/index.css:36-40` applies a radial-dot grid to `body` across the whole product. |
| T1 | Google-shelf signature face | major | Global typography | `index.html:8-10` loads Google-hosted Plus Jakarta Sans; `src/index.css:7-9` makes it the primary family for the product. |
| K1 | Icon-pack icons everywhere | minor | Header / navigation / workspace | `lucide-react` is imported in `src/App.tsx:4` and used throughout navigation, controls, lessons, and utility surfaces. |
| K2 | Pill / eyebrow badge | minor | Header / lesson chrome | Rounded status and kicker treatments recur in `src/App.tsx:184-198` and `src/components/navigation/KhanSidebar.tsx:60-63`. |
| K13 | Hairline light border on every box | minor | All sections | Repeated `border-[#D8E6D7]` card treatment appears in `src/App.tsx:291`, `src/components/navigation/KhanSidebar.tsx:59`, and `src/components/atlas/ThoughtSynthesizer.tsx:21`. |
| K22 | Metadata as tinted pill chips, everywhere | minor | Sidebar / lesson list | Progress, mastery, lesson tags, and question counts are all chip-wrapped in `src/components/navigation/KhanSidebar.tsx:110-118,228-242` and `src/components/atlas/CurriculumAtlas.tsx:231-255`. |
| K24 | Icon or logo in a box | minor | Header / lesson list | The F mark is boxed in `src/App.tsx:168-170`; lesson glyphs are boxed in `src/components/atlas/CurriculumAtlas.tsx:216-219`. |
| T4 | Mono as the house voice | minor | Lesson metadata / labels | `font-mono` is used for tags and UI labels in `src/components/atlas/CurriculumAtlas.tsx:255` and `src/components/workspace/ModuleWorkspace.tsx:134-140`, beyond equations/data. |
| T5 | One label treatment everywhere | minor | Product chrome | Uppercase + tracking labels recur in `src/App.tsx:294-295`, `src/components/navigation/KhanSidebar.tsx:60-63`, and `src/components/atlas/ThoughtSynthesizer.tsx:37-40`. |
| L6 | Small-label-over-big-heading | minor | Curriculum / lesson headers | The label-then-heading pattern appears in `src/components/atlas/CurriculumAtlas.tsx:147-157` and `src/App.tsx:294-300`. |
| C12 | Background glow blob | minor | Thought Synthesizer | A blurred radial gradient atmosphere is applied at `src/components/atlas/ThoughtSynthesizer.tsx:30`. |

## Excluded tells

No tells excluded. No brief or documented design decision was provided.

## Absolute rules

| # | Rule | Status | Evidence |
|---|------|--------|----------|
| 1 | Content visible by default | pass | No entrance-gated `opacity:0` / translated-away content found in the source sweep; animated expansion content is conditionally rendered but not hidden by an entrance gate. |
| 2 | Clear the cut | unverifiable | Requires rendered desktop/mobile inspection for clipping and fixed-height seams. |
| 3 | Parallel alignment | unverifiable | No comparison/pricing table is present; rendered lesson/card alignment was not available to inspect. |
| 4 | Real centering | unverifiable | SVGs use centered anchors in places, but optical centering requires a rendered zoom check. |
| 5 | Legible contrast | pass | The inspected text/button pairs use deliberate dark-on-light and white-on-dark values, with a global visible focus ring at `src/index.css:52-55`; full rendered contrast remains outside the available evidence. |
| 6 | Controls work | unverifiable | The source wires controls to handlers, but the available browser preview was a different app and could not exercise FoundU clicks. |

## Signature assessment (Axis 7)

| # | Element | Score | Justification |
|---|---------|-------|---------------|
| S1 | Signature artifact | 100 | `ThoughtSynthesizer` is a custom, interactive grammar/math/logic instrument rather than a stock hero visual. |
| S2 | Atmosphere | 50 | The page has a dotted canvas and a local glow, but the atmosphere is mostly a repeated substrate rather than a composed environment. |
| S3 | Layered depth | 100 | Foreground controls, midground SVG phenomenon, and patterned/background surfaces create multiple reads in `ThoughtSynthesizer`. |
| S4 | Character display face | 0 | Identity rests on Google-hosted Plus Jakarta Sans rather than a distinctive display face. |
| S5 | Bespoke silhouette | 50 | The custom SVG diagrams are distinctive, but the surrounding UI shapes remain mostly default rounded cards and pills. |
| S6 | Treated nav | 50 | The sticky status header is considered, but its visual language is still a familiar dashboard row. |
| S7 | Real specificity | 100 | Curriculum names, lesson content, formulas, tracks, and interactive explanations are product-specific and concrete. |

## Cohesion assessment (Axis 8)

| # | Check | Score | Justification |
|---|-------|-------|---------------|
| H1 | One palette | 50 | Botanical green is a clear base, but blue, violet, coral, amber, and yellow accents compete across tracks and status states. |
| H2 | One type voice | 100 | One primary family is used consistently; mono is mostly confined to data-like labels and equations. |
| H3 | One system | 50 | Rounded surfaces, pills, borders, icons, and shadows are consistent, but repeated UI-kit conventions flatten hierarchy. |
| H4 | Composed from the brief | 100 | The layout and copy are clearly built around interactive foundational learning rather than a generic marketing sequence. |

## Prioritized fixes

### 1. Collapse the palette into a signature learning color system

**Evidence:** C9 (`src/index.css:23-33`) · **Impact:** Axis 1 (+30 potential), Axis 8 (+25 potential)

**Do:** Keep pine/jade as the core system. Give each track a tonal variant of that system instead of blue, violet, coral, and amber competing at equal intensity. Reserve one warm accent for feedback and achievement only.

### 2. Replace the full-page dot grid with local, purposeful instrument texture

**Evidence:** C15 (`src/index.css:36-40`) · **Impact:** Axis 1 (+30 potential), Axis 7/S2 (+25 potential)

**Do:** Remove the body-wide grid. Keep a tighter reticle or blueprint texture inside the Thought Synthesizer and selected lesson canvases, with a deliberate fade at their edges.

### 3. Give FoundU a typographic signature

**Evidence:** T1 (`index.html:8-10`, `src/index.css:7-9`) · **Impact:** Axis 2 (+15 potential), Axis 7/S4 (+50 potential)

**Do:** Test one self-hosted character display face for lesson titles and artifact labels, with system sans for body copy. Choose it for FoundU’s tactile, explanatory voice rather than using a familiar Google default.

### 4. Reduce card/pill/icon-box repetition

**Evidence:** K1, K2, K13, K22, K24 across `src/App.tsx`, `src/components/navigation/KhanSidebar.tsx`, and `src/components/atlas/CurriculumAtlas.tsx` · **Impact:** Axis 3 (+25 potential), Axis 8 (+25 potential)

**Do:** Keep cards for true grouping only. Strip borders from low-level metadata, use bare marks instead of icon tiles where possible, and introduce one custom silhouette for lesson nodes or progress states.

### 5. Preserve and promote the Thought Synthesizer as the product signature

**Evidence:** S1/S3/S7 = strong in `src/components/atlas/ThoughtSynthesizer.tsx` · **Impact:** Axis 7 (+15–25 potential)

**Do:** Make this instrument the visual anchor of the first viewport and let the rest of the interface borrow its construction language: one diagram grammar, one light direction, one interaction cue, fewer generic dashboard badges.

## Grade scale

| Grade | Overall | Slop Index | Verdict |
|-------|---------|------------|---------|
| A | 80–100 | 0–20 | Premium — deliberate, signed, executed |
| B | 60–79 | 21–40 | Considered — mostly deliberate, some defaults |
| C | 40–59 | 41–60 | Generic — clean but templated or unsigned |
| D | 20–39 | 61–80 | Slop — assembled from presets |
| F | 0–19 | 81–100 | Pure slop |

---

*Generated by [slop-eval](https://github.com/fabricioctelles/skills) v1.1.0 against [the pols.dev anti-slop design law](https://pols.dev/slop.md).*