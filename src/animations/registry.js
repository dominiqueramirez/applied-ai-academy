import { lazy } from 'react'

// id -> { title, hint, component }. Each component renders only the inner interactive content.
export const animations = {
  'next-word': { title: 'Watch an AI write, one word at a time', hint: 'Press play to see how a language model picks each next word.', component: lazy(() => import('./NextWord.jsx')) },
  tokenizer: { title: 'Try it: see your words as tokens', hint: 'Type anything. Each colored chip is one token.', component: lazy(() => import('./Tokenizer.jsx')) },
  'context-window': { title: 'The context window fills up', hint: 'Add messages and watch what happens when the AI runs out of room.', component: lazy(() => import('./ContextWindow.jsx')) },
  'long-chat-cost': { title: 'Why long chats burn through tokens', hint: 'Every new question makes the AI re-read the whole conversation.', component: lazy(() => import('./LongChatCost.jsx')) },
  'prompt-builder': { title: 'Build a better prompt', hint: 'Switch on each ingredient and watch the prompt (and the result) improve.', component: lazy(() => import('./PromptBuilder.jsx')) },
  hallucination: { title: 'Closed book vs. open book', hint: 'Compare an AI guessing from memory with an AI reading your documents.', component: lazy(() => import('./Hallucination.jsx')) },
  'model-tiers': { title: 'Pick the right model for the job', hint: 'Bigger models are smarter but slower and cost more.', component: lazy(() => import('./ModelTiers.jsx')) },
  'tool-picker': { title: 'Which AI tool should I use?', hint: 'Answer a quick question to get a suggestion.', component: lazy(() => import('./ToolPicker.jsx')) },
  'vscode-anatomy': { title: 'A guided tour of VS Code', hint: 'Hover over or tap each area of the window.', component: lazy(() => import('./VSCodeAnatomy.jsx')) },
  'terminal-demo': { title: 'The terminal, translated', hint: 'Each command comes with a plain-English translation.', component: lazy(() => import('./TerminalDemo.jsx')) },
  'setup-map': { title: 'Your road to AI on a VA computer', hint: 'Click each stop to see what happens there.', component: lazy(() => import('./SetupMap.jsx')) },
  'build-loop': { title: 'The vibe coding loop', hint: 'Describe, build, test, give feedback. Repeat until it is right.', component: lazy(() => import('./BuildLoop.jsx')) },
  'csv-to-dashboard': { title: 'From spreadsheet to dashboard', hint: 'Watch raw data turn into charts.', component: lazy(() => import('./CsvToDashboard.jsx')) },
  'git-save-points': { title: 'Git: save points for your project', hint: 'Make saves, make a mistake, then roll back.', component: lazy(() => import('./GitSavePoints.jsx')) },
  'chatbot-vs-agent': { title: 'Chatbot vs. agent', hint: 'Same request, two very different helpers.', component: lazy(() => import('./ChatbotVsAgent.jsx')) },
  'approval-levels': { title: 'How much freedom should your agent have?', hint: 'Slide between approval levels to see what each allows.', component: lazy(() => import('./ApprovalLevels.jsx')) },
  'skill-anatomy': { title: 'Inside a SKILL.md file', hint: 'Tap each highlighted part to learn what it does.', component: lazy(() => import('./SkillAnatomy.jsx')) },
  'mcp-hub': { title: 'MCP: one plug, many tools', hint: 'Plug apps into the AI and see what it can do.', component: lazy(() => import('./McpHub.jsx')) },
  'browser-automation': { title: 'Watch an AI fill out a web form', hint: 'The AI clicks and types. You review before anything is submitted.', component: lazy(() => import('./BrowserAutomation.jsx')) },
  'second-brain': { title: 'Growing a second brain', hint: 'Watch notes appear and link together.', component: lazy(() => import('./SecondBrain.jsx')) },
  'ai-teams': { title: 'From one chatbot to a team of agents', hint: 'A manager agent hands out work and you review the result.', component: lazy(() => import('./AiTeams.jsx')) },
}
