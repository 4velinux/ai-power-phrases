# Harness Engineering

> A 7-slide LinkedIn carousel: "Prompt engineering is dead. Long live Harness Engineering."

## What's in this repo

This is the production kit for a LinkedIn carousel post that re-frames how busy professionals (not just engineers) get 10x out of AI assistants.

The carousel covers 6 universal prompt patterns that work in **ChatGPT, Claude, Gemini, Cursor, Copilot, and Aider** — no plugins, no model-specific syntax, no AI hype language.

The 6 patterns (in carousel order):

| # | Pattern | Why it works |
|---|---------|--------------|
| 1 | Ask me one question at a time | AI pulls answers out of you. Not essays. |
| 2 | Save this as a playbook | One solved problem becomes next week's one-click skill. |
| 3 | Work on this from 3 angles at once | Parallel breaks the loop a single model gets stuck in. |
| 4 | Map it out before you build it | 3 steps × 5 options = 125 outcomes. A spec collapses to 1. |
| 5 | Check the work before you ship it | AI hallucinates. It does not know what you did not tell it. |
| 6 | Run this on autopilot | Default = augment. Automate only if taste + 80/20 both pass. |

## Files

- `final/00_cover.png` ... `final/06_card6.png` — the 7 finished slides (1200×1500, 4:5)
- `harness-engineering-carousel.pdf` — bundled PDF of all 7 slides
- `prompts/infographic.md` — the generator prompt spec (style, layout, rules)
- `prompts/00_cover.txt` ... `prompts/06_card6.txt` — the exact prompts used for each slide
- `style-samples/` — earlier style comparisons (ui-wireframe, origami, craft-handmade) for reference
- `source.md` — the conceptual notes the post is built on
- `analysis.md` — design decisions, why the layout + style were chosen
- `structured-content.md` — the full content blueprint (every word that ended up on a card)
- `tutorial.md` — how to reproduce this workflow with any AI tool
- `ideas.md` — adjacent post concepts, hook variants, caption drafts

## Style

- **Style**: craft-handmade (hand-drawn, cut-paper, warm pastels)
- **Aspect ratio**: 4:5 (1200×1500) — LinkedIn-safe portrait
- **Lockup**: 3D LinkedIn icon + `/in/pedroavelino` in the top-right of every slide
- **Color palette**: cream background, dark navy text, coral accents
- **Footer**: every slide ends with `Save it, share it, just try it!`

## How this was built

1. Mapped the conceptual content (the 6 patterns) into a 7-card structure
2. Selected style + layout (craft-handmade, vertical linear-progression)
3. Generated a sample first card, iterated on style
4. Generated the cover (slide 0) for approval
5. Generated slides 1-6 in parallel
6. Letterboxed all renders from 2:3 to 4:5
7. Visually QC'd every slide
8. Bundled as a 7-page PDF
9. Packaged the full kit for distribution

Full walkthrough in [tutorial.md](tutorial.md).

## License

MIT — take the prompts, take the structure, take the style. Just change the words for your own post.

## Author

Pedro Avelino — /in/pedroavelino
