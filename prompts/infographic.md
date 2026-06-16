# Generator Prompt — for image_generate

> **Aspect ratio**: 4:5 (1200×1500) — LinkedIn-safe portrait.
> **Layout**: linear-progression (vertical numbered cards)
> **Style**: corporate-memphis (flat vector, vibrant accents, clean sans-serif)
> **Compression note**: 26+ text elements degrade generator accuracy. Compressed each card to: number, phrase (≤4 words), one example, one trap-chip. Detail lives in the post caption, not the image.

---

## Prompt

Create a single vertical infographic, aspect ratio 4:5 (1200×1500), in the corporate-memphis style: flat vector illustration, vibrant accent colors (electric blue, warm coral, mustard yellow, deep navy), clean sans-serif typography, generous white space, subtle geometric shapes as background motifs (circles, squiggles, dots), no photographic elements.

CANVAS: cream-white background (#FAF7F2) with a soft geometric pattern in 8% opacity.

LOCKUP (top-right corner, mandatory):
- A 3D-style LinkedIn icon (rounded square, blue gradient, white "in" lettering) at ~48px height.
- Immediately to its right, the text "/in/pedroavelino" in dark navy bold sans-serif at the same visual height.
- Both elements aligned on a single horizontal line, top-right with 32px margin from edges.

HEADER BANNER (top center, 32px below top edge):
- Title (large, bold, dark navy, ~64px): "6 Phrases That Make Any AI 10x Faster"
- Subtitle (medium, gray, ~22px, directly below): "Type these in. Skip the 10-minute wait loop."
- Tertiary line (small, coral accent, ~16px): "Model-agnostic · No plugins · Works everywhere"

SIX NUMBERED CARDS (stacked vertically, each ~180px tall, 32px gap between, full-width with 48px side margins):

Each card structure:
- Large circular badge on the left containing the number 1-6 (white digit on coral, mustard, electric blue, deep teal, purple, and red respectively — one color per card).
- Right of the badge: a horizontal card panel with rounded corners, off-white fill, thin border.
- Inside each panel, top-to-bottom:
  1. Phrase in bold ~28px dark navy (max 4 words)
  2. Example in italic ~16px medium gray (one short sentence)
  3. A small warning chip at the bottom-right of the panel: a tiny ⚠ icon + 2-4 word trap label in coral text

Card 1: Number badge in CORAL. Phrase: "Run this in parallel". Example: "Analyze this landing page from 3 angles in parallel." Trap chip: "Vague = garbage"

Card 2: Number badge in MUSTARD. Phrase: "Write me a spec first". Example: "Spec → 1 outcome. No spec → 125 outcomes." Trap chip: "Plan mode ≠ spec"

Card 3: Number badge in ELECTRIC BLUE. Phrase: "Interview me". Example: "Ask me one question at a time until the spec is done." Trap chip: "Don't rush answers"

Card 4: Number badge in DEEP TEAL. Phrase: "Verify before you build". Example: "Give the AI a tool to see its own output." Trap chip: "Silent failures"

Card 5: Number badge in PURPLE. Phrase: "Turn this into a skill". Example: "Save the workflow as a reusable system prompt." Trap chip: "Build from real work"

Card 6: Number badge in RED. Phrase: "Automate this ⚠". Example: "Taste test + 80/20 check first. Default = augment." Trap chip: "AI slop at scale"

FOOTER STRIP (bottom, 48px from bottom edge, full-width band in soft navy):
- White text, ~18px: "Works with ChatGPT · Claude · Gemini · Cursor · Copilot · Aider"
- Small attribution line below, ~12px, 70% white opacity: "Inspired by a YouTube breakdown — adapted to be model-agnostic."

CRITICAL CONSTRAINTS:
- All text must be sharp, legible, spelled correctly. Do NOT hallucinate or alter any phrase.
- Maintain the corporate-memphis flat-vector aesthetic throughout — no 3D, no photos, no gradients on text.
- The 3D LinkedIn icon is the only 3D element allowed (small lockup only).
- The image must read clearly at LinkedIn mobile feed thumbnail size (~400px wide).
- No emojis in the body text (only the ⚠ warning chips, which are part of the chip design).
