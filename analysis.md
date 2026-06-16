# Analysis

## Topic
"6 Phrases That Make Any AI 10x Faster" — a model-agnostic reframing of a YouTube breakdown originally about Claude Code power phrases.

## Data Type
Educational listicle / how-to / cheat sheet. Six distinct items, each with the same structure (phrase → when → example → trap). High verbal density, low numerical density.

## Complexity
Medium. The ideas are not trivial but the visual should be a fast scan — each card answers "what do I type?" and "when do I type it?" in under 5 seconds.

## Tone
Pragmatic, slightly opinionated, anti-hype. The original creator is explicit that 99% of users get these wrong, and phrase #6 ("automate this") is positioned as dangerous. The infographic should preserve that edge — not feel like generic productivity content.

## Audience
LinkedIn users who use AI tools (ChatGPT, Claude, Gemini, Cursor, Copilot) and want to ship more, faster. Probably:
- Indie hackers / founders
- Knowledge workers
- Engineers who use AI assistants
- Marketers and operators

## Language
English (matches original source and target audience).

## Design Decisions
- **Layout**: linear-progression — six numbered cards in a vertical flow, easy to scan, native to the "1-2-3-4-5-6" structure of the content.
- **Style**: corporate-memphis — flat vector, vibrant accent colors, clean typography. LinkedIn-native aesthetic, works in a busy feed.
- **Aspect**: 4:5 (1200×1500) — closest safe portrait for LinkedIn mobile feed. Title and footer will not be cropped.
- **Lockup**: 3D LinkedIn icon + `/in/pedroavelino` in the top-right corner (mandatory for LinkedIn-bound images).

## Learning Objectives
After reading the infographic, the viewer should be able to:
1. Recall all six phrases without scrolling back
2. Know which phrase to use for which situation
3. Avoid the named trap for each phrase
4. Understand that the same patterns work across multiple AI tools

## Visual Cues
- Numbered cards (1-6) in large circular badges
- Each card: phrase (bold), when-to-use (one line), example (italic/code style), trap (small warning icon)
- Footer strip listing compatible tools
- Top-right LinkedIn lockup
- Bottom: source attribution

## Key Constraints
- Image generators degrade at 20+ text elements. We have 6 cards × ~4 text lines + header + footer = ~26 elements. Compression needed — see `prompts/infographic.md` for technique.
- Lockup placement must be explicit in the prompt.
- Footer must be readable on mobile, so contrast matters.
