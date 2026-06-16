# Tutorial — How to Build This Carousel

This is the step-by-step you can run to reproduce the "Harness Engineering" carousel, or to adapt the same workflow to any other content you want to turn into a LinkedIn carousel.

The workflow has 5 phases. Each phase has a specific output that gates the next phase, so you can pause and course-correct at every step.

---

## Phase 1 — Map the content (1-2 hours)

**Goal**: turn a vague topic into a tight, scannable content model.

**Steps**:

1. Start with a single idea or source (a video, a book, a talk, a personal observation).
2. Write the headline first. Make it a **declaration**, not a topic. Compare:
   - Topic: "How to use AI better"
   - Declaration: "Prompt engineering is dead. Long live Harness Engineering."
   The declaration gives the post a stance, which is what stops the scroll.
3. Pick 4-8 supporting points. Each point should fit on one slide as a 3-line bullet block.
4. For each point, write 3 sub-lines: WHY, WHEN, WHAT. The WHAT line is the literal prompt the reader can copy-paste.
5. Cut anything that does not fit on one slide. The discipline of "one slide, one idea" is what makes a carousel saveable.

**Output**: a `structured-content.md` with the headline, the cover sub-headline, and one block per slide.

---

## Phase 2 — Pick the visual style (30-60 min)

**Goal**: lock the style and layout before you generate a single pixel.

**Steps**:

1. Pick a **layout** that matches the content shape. For 4-8 numbered points, the safest is `linear-progression` (vertical cards, 1-2-3-4).
2. Pick a **style** that matches the audience. For executives / "warm but professional", `craft-handmade` works. For pure technical audiences, `ui-wireframe` or `dense-modules` work.
3. **Generate sample first cards in 3 styles.** Do not commit to a style without seeing it. Generate the same content in 3 different styles, compare, pick one.
4. Lock the **aspect ratio**. For LinkedIn, use 4:5 (1200×1500). Avoid 2:3 — it gets cropped badly on mobile.

**Pitfalls**:
- Don't pick a style from a mood board alone. Generators all behave slightly differently. Always see a real sample before committing.
- Don't skip the aspect-ratio decision. Cropping ruins hours of work.

**Output**: 3 sample images + 1 chosen style + 1 chosen aspect ratio.

---

## Phase 3 — Generate the cover for approval (15-30 min)

**Goal**: lock the most-important slide (the cover) before generating the 6 detail slides.

**Steps**:

1. Write the cover prompt. Include: background, lockup (handle + icon), headline, sub-headline, footer text.
2. Specify the "visual hook" — what's the one thing that makes the cover different? For our carousel it was the **faded "Prompt engineering" + bold "is dead."** — a typographic tension.
3. Render. QC visually.
4. Send to the user (or to your reviewer) for sign-off.

**Why this is a separate phase**: changing the cover is cheap. Changing 6 detail cards after they've been generated is expensive. Get the cover right first.

**Output**: 1 approved cover image.

---

## Phase 4 — Generate the detail cards in parallel (30-60 min)

**Goal**: render all detail cards fast, then QC.

**Steps**:

1. For each card, write a prompt with the same template: lockup, prompt-number tag, headline, three sub-sections, warning chip, footer.
2. Generate cards 1-3 in parallel. Then 4-6 in parallel. (Most APIs rate-limit beyond 3-4 concurrent calls.)
3. **QC every card visually.** Look for: garbled text, missing sections, wrong footer, lockup present, spell-check the headlines.
4. Re-render any cards that fail QC. Don't try to "fix in post" — regenerate.

**Pitfalls**:
- Generators degrade at 20+ text elements. Keep each card under 10 distinct text regions.
- "Don't rush" is a common garble. Spell it explicitly in the prompt.
- The warning chip in the prompt needs to be marked as a hand-drawn shape, not an emoji. Generators will substitute emojis otherwise.

**Output**: N detail cards, all QC-passed.

---

## Phase 5 — Post-process and bundle (15-30 min)

**Goal**: deliver the final assets.

**Steps**:

1. **Letterbox** all images from the generator's native aspect (often 2:3 = 1024×1536) to your target aspect (4:5 = 1200×1500). White side margins, keep height, scale width. Don't crop — letterbox.
2. **Bundle as PDF**. Use `img2pdf` (lossless) instead of PIL's PDF writer if libjpeg is missing. A 7-page PDF of 1200×1500 images is ~15MB.
3. **Assemble a preview contact sheet** for quick review (PIL: paste all 7 images in a 1×7 row, downscale 50%).
4. **Package the kit**: PNGs + PDF + prompts + content blueprint + this tutorial.
5. **Publish**: push to a public GitHub repo so the post can link to the source kit.

**Output**: 7 PNGs + 1 PDF + 1 README + 1 prompts.md, ready to publish.

---

## What to adapt for a different post

- **Source**: swap the YouTube video for a book, a talk, a personal experience
- **Patterns**: 4-8 patterns is the sweet spot. 3 is too thin. 10 is too long.
- **Style**: pick the style that matches your audience, not the style you personally like
- **Aspect**: 4:5 for LinkedIn. 9:16 for Reels / TikTok. 1:1 for cross-post safety.
- **Footer**: keep a soft CTA ("Save it, share it, just try it!") — it drives the save metric which drives the algorithm

---

## Tooling notes

- **Generator used**: openai-codex (`gpt-image-2-medium`)
- **Fallback rule**: none. If codex is rate-limited, wait. Don't fall back to a different provider mid-carousel — visual style consistency depends on the same model.
- **QC vision**: MiniMax `understand_image` times out occasionally. Fall back to direct `vision_analyze` of the local image. Both work; direct is more reliable.
- **PDF assembly**: `img2pdf` is the cleanest tool. PIL's PDF writer requires libjpeg.
