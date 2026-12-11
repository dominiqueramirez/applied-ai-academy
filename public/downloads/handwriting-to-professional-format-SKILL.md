---
name: handwriting-to-professional-format
description: Use when the user pastes or attaches an image of handwritten or printed text (notes, whiteboard, memo, form, letter) and wants it transcribed and reformatted. Always converts the text in the image into a standardized professional document format (Summary, Key Points, Decisions, Action Items, Open Questions).
---

# Handwriting to Professional Format

## Purpose
Take an image containing handwritten (or typed) text, transcribe it accurately, and ALWAYS output it in the standard professional format below. Do not ask what format the user wants. The format is fixed.

## Workflow

1. **Confirm an image is present.** If no image is attached or visible, ask the user to paste it. Do not guess at content.
2. **Transcribe faithfully first (internally).** Read every line, including margin notes, arrows, underlines, and crossed-out text. Do not invent content. Do not "fix" meaning.
3. **Mark uncertainty.** If a word is illegible or ambiguous, write `[illegible]` or `[unclear: best guess?]`. Never silently guess names, numbers, dates, or dollar amounts.
4. **Reorganize into the template below.** Fix spelling, grammar, and abbreviations (expand them on first use), and convert fragments into clear professional sentences. Preserve the author's meaning and all facts.
5. **Sensitive data check.** If the image contains PII/PHI (names of individuals, SSNs, DOBs, phone numbers, addresses, patient or Veteran identifiers, etc.), keep it only if the user's task requires it and is consistent with their authorized role. Otherwise, replace with a placeholder such as `[Name]`. Add a one-line note at the end: "Note: Image appears to contain sensitive information. Handle per your organization's policy." Never use such data in web searches.
6. **Output only the formatted document**, followed by a short "Transcription Notes" section.

## Output Template (always use this)

```
# [Descriptive Title, inferred from content]

**Document Type:** [Meeting Notes / Memo / Letter / Checklist / Other]
**Date:** [from image, or "Not stated"]
**Participants / Author:** [from image, or "Not stated"]

## Summary
[2-3 sentence executive summary.]

## Key Points
- [Concise, complete-sentence bullet]
- [...]

## Decisions
- [Decision made, or "None recorded"]

## Action Items
| # | Action | Owner | Due Date |
|---|--------|-------|----------|
| 1 | [Task] | [Owner or "Unassigned"] | [Date or "Not stated"] |

## Open Questions / Risks
- [Unresolved item, or "None recorded"]

---
**Transcription Notes:** [Confidence level (High/Medium/Low); list any illegible or uncertain words; note anything inferred, e.g., "Owner inferred from context."]
```

## Rules
- The template is mandatory. Keep all headings even when a section is empty (use "None recorded" / "Not stated").
- If the content is not meeting-like (e.g., a letter or recipe), still use the template: map the content to the closest sections and set Document Type accordingly.
- Tone: neutral, concise, professional. No emojis. Use plain, active language.
- Never add facts that are not in the image. Anything inferred must be flagged in Transcription Notes.
- Keep original numbers, dates, and units exactly as written.
- After the document, offer once: "Want this exported as a Word document?" (Do not export unless asked.)

## Customizing
To change the standard format, edit the "Output Template" section above. Everything else can stay the same.
