<div align="center">
<a name="ai-power-phrases"></a>

# 💬 AI Power Phrases

### Get your AI to ask first.

**Six prompts to catch missing details, check your draft and save what works. No plugins.**

**by [Pedro Avelino](https://www.linkedin.com/in/pedroavelino/)**

<a href="https://www.linkedin.com/in/pedroavelino/"><img src="docs/readme/linkedin.png" alt="Pedro Avelino on LinkedIn" height="20"></a>
<a href="https://github.com/4velinux/ai-power-phrases"><img src="docs/readme/github.png" alt="4velinux’s AI Power Phrases on GitHub" height="20"></a>
<a href="https://ko-fi.com/psavasp"><img src="docs/readme/ko-fi.png" alt="Buy Pedro a coffee on Ko-fi" height="20"></a>

<a href="#examples"><img src="docs/readme/prompts.png" alt="6 prompts" height="20"></a>
<a href="harness-engineering-carousel.pdf"><img src="docs/readme/pdf.png" alt="PDF with 7 slides" height="20"></a>
<a href="final/"><img src="docs/readme/png.png" alt="4:5 portrait PNGs" height="20"></a>

<img src="docs/readme/hero.png" alt="Ask me one question at a time. Three original cards show how to ask, save a playbook and review from three angles." width="900">

### 📋 [**Copy the first prompt**](#quick-start) → try it.

**I left out one detail on purpose. See if your AI asks for it.**

[Six prompts](#examples) · [Get the PDF](harness-engineering-carousel.pdf) · [Tutorial](tutorial.md)

</div>

---

<a name="how-it-works"></a>
<a name="harness-engineering"></a>

## 🕵️ Why this exists

Friday’s workshop has moved. You ask your AI to let everyone know. You get a lovely email thanking everyone for their flexibility.

**Where’s the workshop?**

You never told it. I’d rather answer that question once in a chat than have everyone ask me on Friday.

That’s what I mean by **Harness Engineering**. You decide what the assistant needs to ask, what it can check and when it has to wait for you.

---

<a name="quick-start"></a>

## 🚀 Get started

Paste this into ChatGPT, Claude, Gemini or whichever assistant you use. Leave the new room out.

```text
Write a one-line update for
everyone attending Friday’s
10 am workshop. We’ve moved
out of Room 2.

Ask me one question at a time.
Wait until you know the new
room before you draft.
```

The assistant should ask **which room you’re moving to** and wait. Reply with `Room 8`.

Here’s what that one answer changes.

| Draft | Example update |
| --- | --- |
| Before | Friday’s workshop has moved. Please check the new location. |
| After | Friday’s 10 am workshop is in Room 8 instead of Room 2. |

The wording will vary. Did it wait for you to say **Room 8**? Did it keep **Friday at 10 am**? If it guessed a room, even the right one, it missed the point.

---

<a name="examples"></a>

## ✨ What’s inside

Try any of these in the same chat. Click a title to open the original card.

<a name="1-ask-me-one-question-at-a-time"></a>

### 💬 1. [Ask me one question at a time](final/01_card1.png)

The room is settled. You still need to decide how to reach people.

```text
Help me decide how to reach
everyone before Friday.
Ask me one question at a time.
Wait for each reply.
```

<a name="2-save-this-as-a-playbook"></a>

### 📒 2. [Save this as a playbook](final/02_card2.png)

Once you like the update, save the template in your own notes for next time.

```text
Turn the room change message
into a template. Leave blanks
for the event, day, time and
both rooms. Add a checklist
to use before sending.
```

<a name="3-work-on-this-from-3-angles-at-once"></a>

### 👀 3. [Work on this from 3 angles at once](final/03_card3.png)

Give each reader a different reason to check the message.

```text
Read the update as a new
guest, a regular and the
person making the door sign.
What could each get wrong?
```

<a name="4-map-it-out-before-you-build-it"></a>

### 🗺️ 4. [Map it out before you build it](final/04_card4.png)

A room change might affect the calendar, an email and a sign.

```text
Plan the room change across
email, calendar and signage.
List each edit, who approves
it and how to check it.
Flag gaps. Don’t edit yet.
```

<a name="5-check-the-work-before-you-ship-it"></a>

### ✅ 5. [Check the work before you ship it](final/05_card5.png)

Try a deliberate mistake. The check should catch **11 am** and restore **10 am**.

```text
Booking: Friday, 10 am, Room 8
Draft: Friday, 11 am, Room 8
Compare day, time and room.
List errors and fix the draft.
```

<a name="6-run-this-on-autopilot"></a>

### 🤖 6. [Run this on autopilot](final/06_card6.png)

Start with a dry run. A missing room should stop the process.

```text
Test a reminder rule.
Draft only. Flag any booking
that has no room and skip it.
A: Friday, 10 am, Room 8
B: Friday, 2 pm, room unknown
Show both results. Don’t send
or schedule anything.
```

---

## 💡 Good to know

- **🔒 Keep the guest list to yourself.** A hosted assistant processes what you paste. It can draft this update without names, private links or door codes.
- **👀 Check the booking.** The examples above are illustrative. If both the draft and the chat say 11 am, I’d still check the original booking.
- **🧰 Check your tools.** Try the prompts in Cursor, Copilot or Aider too. A single chat can play three roles. Running independent agents, saving instructions and scheduling work depend on the tool and its permissions.
- **✋ Keep the send button.** Would an 80% correct reminder be good enough? If the answer is no, or the decision needs your judgment, let the assistant draft it. You decide what goes out.

---

<a name="whats-in-this-repo"></a>

## 🎨 Make your own carousel

**🖼️ The finished slides** · [Seven-slide PDF](harness-engineering-carousel.pdf) · [Cover](final/00_cover.png) · [All PNGs](final/)

**🛠️ The walkthrough** · [Follow the tutorial](tutorial.md) to turn a topic of your own into a set of cards.

I adapted [Austin Marchese’s Claude Code walkthrough](https://www.youtube.com/watch?v=TP73qyFWDcY) into six plain-language prompts. The [source notes](source.md) explain what changed. Please credit Austin and link to the video when adapting the material.

<details>
<summary>Files, style and production notes for making your own carousel</summary>

### Files

Start with the [content outline](structured-content.md), [design analysis](analysis.md) and [generator prompt](prompts/infographic.md). These are early drafts. Use the [finished cards](final/) for the published wording and order. The [ideas file](ideas.md) includes alternate hooks and captions.

### Style

The seven 1200 × 1500 PNGs use a 4:5 portrait layout, cream paper, navy lettering and coral accents. Each card carries the LinkedIn mark and `/in/pedroavelino` at the top right and closes with “Save it, share it, just try it!”

### How this was built

I mapped the six patterns to a cover and six cards, tested a sample, then made the cover and generated the detail cards in parallel. I added side margins to bring the 2:3 renders to 4:5, checked every slide and bundled the PDF.

The [tutorial](tutorial.md) walks through the five production phases. To rebuild the README artwork from the finished cards, follow the commands in [render.cjs](docs/readme/render.cjs).

</details>

---

<a name="contribute"></a>

## 🤝 Contributing

Did your AI make up a room number? [Open an issue](https://github.com/4velinux/ai-power-phrases/issues/new) with the prompt, what you expected and what came back. Please strip out any private details first.

<a name="license"></a>
<a name="author"></a>

## 📄 License

MIT. Reuse the prompts, structure and style in your own words.

By [Pedro Avelino](https://www.linkedin.com/in/pedroavelino/) · [GitHub](https://github.com/4velinux) · [Buy me a coffee on Ko-fi](https://ko-fi.com/psavasp)
