---
name: meeting-analyzer
description: 'Analyze a meeting transcript (.vtt) to extract key discussion points, action items with assigned owners, key decisions, unresolved questions, and important insights — then draft a professional follow-up email and save everything as a markdown file. Use this skill when asked to: analyze a meeting, summarize a transcript, extract action items, find task assignments, create meeting notes, identify who is responsible for what, draft a follow-up email from a meeting, generate a recap from a transcript, identify insights from a meeting, or produce a meeting summary from a .vtt file.'
argument-hint: 'Optional: path to .vtt transcript file (defaults to the .vtt file in the current workspace)'
---

# Meeting Analyzer

Reads a `.vtt` meeting transcript, extracts structured information, and saves a complete meeting notes markdown file — including a draft follow-up email — to the same folder as the transcript.

---

## When to Use

- User asks to analyze or summarize a meeting transcript
- User wants action items, task assignments, or decisions pulled from a meeting
- User needs a follow-up email drafted from a meeting
- User has a `.vtt` transcript file and wants structured notes
- Keywords: "meeting notes", "action items", "follow-up email", "meeting recap", "who was assigned", "what did we decide", "transcript summary", "important insights"

---

## Procedure

Follow these steps exactly, in order.

### Step 1 — Locate the Transcript

1. If the user provided a file path or file name, use that.
2. Otherwise, search the current workspace for all `.vtt` files.
3. If exactly one `.vtt` file is found, use it automatically.
4. If multiple `.vtt` files are found, list them and ask the user to choose one.
5. Note the **full folder path** of the chosen file — the output will be saved there.

### Step 2 — Read and Clean the Transcript

1. Read the entire `.vtt` file.
2. Strip all WebVTT formatting:
   - Remove the `WEBVTT` header line
   - Remove all timestamp lines (e.g., `00:01:23.456 --> 00:01:27.890`)
   - Remove blank separator lines between cue blocks
   - Remove cue identifiers (numeric or string IDs before timestamps)
   - Remove HTML tags within cues if present (e.g., `<v Speaker>`)
3. If speaker labels remain (e.g., `John Smith: ...`), preserve them — they are critical for detecting task owners.
4. Produce a clean, readable text version of the transcript for analysis.

### Step 3 — Determine the Meeting Date

1. Try to detect the meeting date from:
   - The `.vtt` filename (look for date patterns: `YYYY-MM-DD`, `MM-DD-YYYY`, `Month DD YYYY`)
   - Timestamps or metadata within the file
   - The file's modification date as a last resort (use `YYYY-MM-DD` format)
2. Use this date for the output filename and the notes header.

### Step 4 — Analyze the Transcript

Using the cleaned transcript text, identify and extract each of the following sections. Be thorough but concise. Infer from context when language is not explicit.

#### 4a. Meeting Summary
Write 3–5 sentences summarizing what the meeting was about, who participated (if detectable), and its overall purpose or outcome.

#### 4b. Key Discussion Points
Bullet list of the main topics or themes discussed. Group related comments together. Aim for 5–10 bullets.

#### 4c. Key Decisions
List decisions that were explicitly made or agreed upon during the meeting. If no explicit decisions were made, note that. Format each as:
- **Decision:** [what was decided] *(if a decision-maker is identifiable, note them)*

#### 4d. Action Items
List every task, next step, or commitment mentioned. For each item:
- Detect the assigned owner from the transcript context (e.g., "John will...", "Can you take care of...", "I'll handle...")
- If no owner is detectable, mark as `Unassigned`
- Format each as a checkbox:

```
- [ ] Task description — **Owner:** Name (or Unassigned)
```

#### 4e. Unresolved Questions
List any questions that were raised during the meeting but not clearly answered or deferred for follow-up.

#### 4f. Important Insights
Note any significant observations, data points, ideas, or themes that emerged — even if they did not result in a formal decision or action item. These are "worth remembering" moments.

### Step 5 — Draft the Follow-Up Email

Write a complete, professional follow-up email addressed generically to "Team." Use formal language and a respectful tone. The email should:

- **Subject line:** `Meeting Recap — [Meeting Title or Topic] — [Date]`
- Open with a brief thank-you for attending
- Include a 2–3 sentence summary of the meeting's purpose and outcome
- List all action items clearly, with owners where known
- Mention any key decisions
- Close with next steps or an offer to answer questions
- Sign off as: `[Your Name]` (leave as a placeholder)

Format the email in a standard business letter block within the markdown (use a code block or a clearly labeled section).

### Step 6 — Compose the Output Markdown File

Assemble all extracted information into a single markdown file using the template below. Use the following output filename format:

```
YYYY-MM-DD_Meeting-Notes.md
```

Where `YYYY-MM-DD` is the meeting date determined in Step 3.

Save the file to the **same folder** as the source `.vtt` transcript file.

---

## Output File Template

Use this exact structure for the output markdown file:

```markdown
# Meeting Notes — [Meeting Title]
**Date:** YYYY-MM-DD  
**Source Transcript:** [filename.vtt]  
**Generated:** [today's date]

---

## Meeting Summary
[3–5 sentence overview]

---

## Key Discussion Points
- Point 1
- Point 2
- ...

---

## Key Decisions
- **Decision:** [decision text] *(Owner: Name, if applicable)*
- ...

---

## Action Items
- [ ] Task — **Owner:** Name
- [ ] Task — **Owner:** Unassigned
- ...

---

## Unresolved Questions
- Question 1
- ...

---

## Important Insights
- Insight 1
- ...

---

## Draft Follow-Up Email

**To:** Team  
**Subject:** Meeting Recap — [Meeting Title] — [Date]

---

[Full email body here]

---
*Meeting notes generated by the Meeting Analyzer skill.*
```

---

## Output Rules

- Save to the **same folder** as the source `.vtt` file
- Filename format: `YYYY-MM-DD_Meeting-Notes.md`
- If a file with that name already exists, append `_v2`, `_v3`, etc.
- After saving, confirm the full file path to the user
- Do **not** delete or modify the original `.vtt` file
