// Plain-English glossary. `short` powers hover tooltips site-wide; `match` lists the words that get auto-linked.
export const categories = [
  { id: 'basics', label: 'AI basics' },
  { id: 'tools', label: 'AI tools & products' },
  { id: 'computer', label: 'Computer basics' },
  { id: 'building', label: 'Building apps & websites' },
  { id: 'agents', label: 'Agents, skills & automation' },
  { id: 'data', label: 'Data & files' },
  { id: 'safety', label: 'Safety, rules & cost' },
]

export const glossary = [
  // ---------- AI basics ----------
  {
    id: 'ai', term: 'AI', full: 'Artificial Intelligence', category: 'basics', noAuto: true,
    short: 'Computer software that can do things that used to need a human brain, like writing, summarizing, answering questions, or recognizing pictures.',
    long: 'Today when people say "AI" they almost always mean generative AI chat tools like ChatGPT, Claude, Copilot, or Gemini. These tools learned patterns from enormous amounts of text and images, and use those patterns to produce new text, images, code, and more.',
    analogy: 'A very well-read intern who has skimmed most of the internet, works instantly, never gets tired, but sometimes confidently makes things up.',
  },
  {
    id: 'generative-ai', term: 'Generative AI', category: 'basics', match: ['generative AI', 'Generative AI', 'GenAI'],
    short: 'AI that creates something new (text, images, code, audio, video) instead of just sorting or labeling existing things.',
    long: 'Older AI mostly classified things ("is this email spam?"). Generative AI produces brand-new content: a draft email, a picture, a working app, a voiceover. ChatGPT, Claude, Copilot, Gemini, and image tools like Nano Banana are all generative AI.',
  },
  {
    id: 'llm', term: 'LLM', full: 'Large Language Model', category: 'basics', match: ['LLM', 'LLMs', 'large language model', 'large language models', 'Large Language Model', 'Large Language Models'],
    short: 'The "brain" inside chat AI tools. A huge program trained on massive amounts of text that predicts the next word, over and over, to write its answers.',
    long: 'An LLM does not look facts up the way a search engine does. It learned patterns from reading a staggering amount of text, and when you ask it something, it predicts the most likely next piece of text, one small chunk at a time. That is why it is great at writing and reasoning, and also why it can sometimes "hallucinate" wrong answers that sound right.',
    analogy: 'The world\'s most advanced autocomplete, like the word suggestions on your phone keyboard, scaled up a billion times.',
  },
  {
    id: 'model', term: 'Model', category: 'basics', match: ['AI model', 'AI models', 'model picker'],
    short: 'A specific AI "brain" you can choose, like Claude Opus, Claude Sonnet, GPT, or Gemini. Different models are better at different things and cost different amounts.',
    long: 'Companies release many models. Bigger models are usually smarter but slower and more expensive; smaller ones are fast and cheap. Tools like VS Code with GitHub Copilot let you pick the model from a dropdown (the "model picker"). New, more capable models come out every few months, so the "best" one keeps changing.',
    analogy: 'Different engines you can put in the same car. The car (the app) stays the same; the engine (the model) changes how fast and powerful it is.',
  },
  {
    id: 'chatbot', term: 'Chatbot', category: 'basics', match: ['chatbot', 'chatbots', 'Chatbot'],
    short: 'A program you talk to by typing (or speaking) in a chat window, like ChatGPT, Claude, or Microsoft 365 Copilot Chat.',
    long: 'A chatbot is the simplest way to use AI: you type a question, it types an answer. The Applied AI team often describes a journey from chatbots (you ask, it answers) to agents (you give it a goal, it does the work).',
  },
  {
    id: 'prompt', term: 'Prompt', category: 'basics', match: ['prompt', 'prompts', 'Prompt', 'Prompts', 'prompting'],
    short: 'The message or instructions you give an AI. A clear, detailed prompt gets a much better answer than a vague one.',
    long: 'A prompt can be a question, a request, or a long set of instructions with examples and files attached. A useful pattern: tell the AI who to act as (role), give it background (context), say exactly what you want back (format), and set limits (constraints). The more context you give, the less it has to guess.',
    analogy: 'A work order. "Fix the car" gets you a confused mechanic. "Replace the front left tire with the spare in the trunk" gets the job done.',
  },
  {
    id: 'prompt-engineering', term: 'Prompt engineering', category: 'basics', match: ['prompt engineering', 'Prompt engineering', 'Prompt Engineering'],
    short: 'The skill of writing prompts that reliably get great results: giving a role, context, examples, format, and limits.',
  },
  {
    id: 'token', term: 'Token', category: 'basics', match: ['token', 'tokens', 'Token', 'Tokens'],
    short: 'The small chunks of text an AI reads and writes, roughly ¾ of a word each. AI usage limits and costs are counted in tokens.',
    long: 'AI models don\'t see words; they see tokens. "Veterans" might be split into "Veter" + "ans". Everything counts: your prompt, any files you attach, the whole conversation so far, and the AI\'s answer. A rough rule: 1,000 tokens ≈ 750 words. Because the AI re-reads the entire chat every time you send a message, long conversations burn through tokens fast.',
    analogy: 'Like minutes on an old prepaid phone plan. Everything you say and hear uses them up, and long calls get expensive.',
  },
  {
    id: 'context-window', term: 'Context window', category: 'basics', match: ['context window', 'context windows', 'Context window', 'Context Window'],
    short: 'How much text an AI can "hold in its head" at once: your instructions, files, and the whole conversation. When it fills up, older stuff gets dropped or squished.',
    long: 'Every model has a maximum number of tokens it can consider at one time. Fill it up and the AI starts forgetting the beginning of the conversation, or the app "compacts" (summarizes) the older parts. This is a big reason the team recommends starting a new chat when you change topics.',
    analogy: 'A desk. You can only spread out so many papers before the oldest ones fall off the edge.',
  },
  {
    id: 'hallucination', term: 'Hallucination', category: 'basics', match: ['hallucination', 'hallucinations', 'hallucinate', 'hallucinates', 'hallucinating', 'Hallucination'],
    short: 'When an AI states something false, like a fake fact, quote, or link, with total confidence.',
    long: 'Because AI predicts likely-sounding text rather than looking things up, it can invent statistics, citations, or policy details that sound perfect but aren\'t real. The fix: give it real source documents to work from (grounding), ask it to cite sources, and always check important facts yourself.',
    analogy: 'A student who didn\'t do the reading but answers confidently anyway.',
  },
  {
    id: 'grounding', term: 'Grounding', category: 'basics', match: ['grounding', 'grounded', 'Grounding'],
    short: 'Giving the AI real documents or data to base its answer on, so it doesn\'t have to rely on memory (and is less likely to make things up).',
  },
  {
    id: 'rag', term: 'RAG', full: 'Retrieval-Augmented Generation', category: 'basics', match: ['RAG', 'retrieval-augmented generation', 'Retrieval-Augmented Generation'],
    short: 'A technique where the AI first looks up relevant documents, then writes its answer using them. It turns a "closed-book test" into an "open-book test."',
    analogy: 'An open-book exam instead of a closed-book one.',
  },
  {
    id: 'temperature', term: 'Temperature', category: 'basics', match: ['temperature', 'Temperature'],
    short: 'A setting that controls how predictable or creative an AI\'s answers are. Low = consistent and factual. High = more varied and creative.',
  },
  {
    id: 'multimodal', term: 'Multimodal', category: 'basics', match: ['multimodal', 'Multimodal', 'multi-modal'],
    short: 'An AI that can understand more than text, such as images, screenshots, audio, video, and PDFs.',
    long: 'Multimodal AI is why you can paste a screenshot and say "make the button look like this," or upload a photo of handwritten notes and get a typed summary.',
  },
  {
    id: 'system-instructions', term: 'System instructions', category: 'basics', match: ['system instructions', 'system prompt', 'system message', 'System instructions'],
    short: 'Behind-the-scenes rules given to an AI that shape how it behaves in every conversation. They outrank your individual messages.',
    analogy: 'The job description, versus the daily task list.',
  },
  {
    id: 'fine-tuning', term: 'Fine-tuning', category: 'basics', match: ['fine-tuning', 'fine-tune', 'Fine-tuning', 'fine tuning'],
    short: 'Retraining an AI model on specialized data so it gets better at one narrow job. Slow and expensive compared to just writing better prompts.',
  },
  {
    id: 'frontier-model', term: 'Frontier model', category: 'basics', match: ['frontier model', 'frontier models', 'Frontier model'],
    short: 'The newest, most powerful AI models from the leading AI companies, the "cutting edge" at any given moment.',
  },
  {
    id: 'benchmark', term: 'Benchmark', category: 'basics', match: ['benchmark', 'benchmarks', 'Benchmark'],
    short: 'A standard test used to compare AI models, like a report card. Sites such as Artificial Analysis rank models by benchmark scores and price.',
  },
  {
    id: 'knowledge-cutoff', term: 'Knowledge cutoff', category: 'basics', match: ['knowledge cutoff', 'training cutoff', 'Knowledge cutoff'],
    short: 'The date an AI model\'s training data ends. It doesn\'t know about anything after that unless it can search the web or you give it the information.',
  },
  {
    id: 'thinking', term: 'Reasoning / thinking', category: 'basics', match: ['extended thinking', 'reasoning model', 'reasoning models', 'effort level', 'chain of thought'],
    short: 'A mode where the AI works through a problem step by step before answering. Slower and uses more tokens, but better for hard tasks. Some tools call this an "effort level."',
  },
  {
    id: 'compacting', term: 'Compacting', category: 'basics', match: ['compacting', 'compacts', 'compact the conversation', '/compact'],
    short: 'When an AI tool automatically summarizes the older part of a long conversation to free up room in its context window. Details can get lost when this happens.',
  },
  {
    id: 'ai-slop', term: 'AI slop', category: 'basics', match: ['AI slop'],
    short: 'Low-effort, generic, obviously-AI content: bland writing, weird images, filler. The opposite of what you want to publish.',
  },

  // ---------- Tools ----------
  {
    id: 'chatgpt', term: 'ChatGPT', category: 'tools', match: ['ChatGPT'], caseSensitive: true,
    short: 'OpenAI\'s popular AI chat assistant. Good at writing, brainstorming, analysis, and image generation.',
  },
  {
    id: 'claude', term: 'Claude', category: 'tools', match: ['Claude'], caseSensitive: true,
    short: 'An AI assistant made by the company Anthropic. Known for strong writing, coding, and careful reasoning. Comes in model sizes: Opus (most powerful), Sonnet (balanced), and Haiku (fastest).',
    long: 'Claude shows up in several forms: the Claude chat app (on the web or the desktop app), Claude Code (a coding agent), and as models you can pick inside GitHub Copilot in VS Code. The team used Claude heavily for writing, building apps, and creating skills.',
  },
  {
    id: 'opus-sonnet-haiku', term: 'Opus, Sonnet & Haiku', category: 'tools', match: ['Opus', 'Sonnet', 'Haiku'], caseSensitive: true,
    short: 'The three sizes of Claude models. Opus = biggest and smartest (costs most). Sonnet = smart and balanced. Haiku = fast and cheap for simple jobs.',
    analogy: 'Like a senior expert, a solid professional, and a speedy assistant. Match the person to the job.',
  },
  {
    id: 'claude-desktop', term: 'Claude Desktop', category: 'tools', match: ['Claude Desktop', 'Claude desktop'],
    short: 'The Claude app you install on your computer (instead of using it in a web browser). It can work with files on your computer and connect to other software.',
  },
  {
    id: 'claude-code', term: 'Claude Code', category: 'tools', match: ['Claude Code'],
    short: 'Anthropic\'s AI coding agent. Instead of just chatting, it can read your project files, write code, run commands, and fix errors on its own.',
  },
  {
    id: 'artifact', term: 'Artifact', category: 'tools', match: ['artifact', 'artifacts', 'Artifact', 'Artifacts'],
    short: 'In Claude, a separate window next to the chat where it shows something it built: a document, a chart, or even a working mini-app you can click on.',
  },
  {
    id: 'ai-project', term: 'Project (in Claude/ChatGPT)', category: 'tools', match: ['Claude Project', 'Claude Projects', 'ChatGPT Projects'],
    short: 'A folder-like workspace in an AI chat app where you save instructions and reference files once, so every new chat in that project already knows them.',
  },
  {
    id: 'm365-copilot', term: 'Microsoft 365 Copilot', category: 'tools', match: ['Microsoft 365 Copilot', 'M365 Copilot', 'Copilot Chat', 'Microsoft 365 Copilot Chat'],
    short: 'Microsoft\'s AI assistant built into Outlook, Teams, Word, Excel, and PowerPoint. It can search and summarize your work email, chats, meetings, and files.',
    long: 'Not the same thing as GitHub Copilot! Microsoft 365 Copilot lives in your Office apps. A popular use on the team: asking it to compile everything you worked on over a month or a year (great for performance reviews).',
  },
  {
    id: 'github-copilot', term: 'GitHub Copilot', category: 'tools', match: ['GitHub Copilot'],
    short: 'An AI assistant subscription that plugs into VS Code. It lets you chat with (and hand work to) many AI models like Claude, GPT, and Gemini right where your files live.',
    long: 'Despite the name, GitHub Copilot is a different product from Microsoft 365 Copilot. It is the "AI engine access" for VS Code: a subscription that gives your code editor access to many top AI models, which can then read, create, and edit files on your computer. The team\'s most-recommended setup is VS Code + GitHub Copilot.',
    analogy: 'If VS Code is the workshop, GitHub Copilot is the subscription that lets expert AI helpers walk in and use the tools.',
  },
  {
    id: 'copilot-studio', term: 'Copilot Studio', category: 'tools', match: ['Copilot Studio'],
    short: 'A Microsoft tool for building your own custom AI assistants ("agents") without much code, often connected to your organization\'s data.',
  },
  {
    id: 'gemini', term: 'Gemini', category: 'tools', match: ['Gemini'], caseSensitive: true,
    short: 'Google\'s family of AI models and its chat assistant. Some Gemini models are also available inside VS Code through GitHub Copilot.',
  },
  {
    id: 'notebooklm', term: 'NotebookLM', category: 'tools', match: ['NotebookLM'],
    short: 'A free Google tool where you upload your own documents and it becomes an expert on just those sources. It can make summaries, slide decks, and even podcast-style audio overviews.',
  },
  {
    id: 'perplexity', term: 'Perplexity', category: 'tools', match: ['Perplexity'], caseSensitive: true,
    short: 'An AI-powered search engine that answers questions and shows the web sources it used.',
  },
  {
    id: 'vs-code', term: 'VS Code', full: 'Visual Studio Code', category: 'tools', match: ['VS Code', 'Visual Studio Code', 'VSCode'],
    short: 'A free program from Microsoft for creating and editing files, especially code. With GitHub Copilot added, it becomes a powerful place to work alongside AI.',
    long: 'VS Code looks intimidating at first, but think of it as a supercharged file explorer plus text editor. On the left: your folders and files. In the middle: whatever file you\'re looking at. On the right: the AI chat. At the bottom: the terminal. You don\'t need to write code yourself; you describe what you want in the chat and the AI builds it.',
    analogy: 'A workshop where you and your AI helpers can see and work on the same files together.',
  },
  {
    id: 'playwright', term: 'Playwright', category: 'tools', match: ['Playwright'], caseSensitive: true,
    short: 'Free software that lets a program (or an AI) control a web browser: open pages, click buttons, type into forms, and read what\'s on screen.',
  },
  {
    id: 'hootsuite', term: 'Hootsuite', category: 'tools', match: ['Hootsuite'],
    short: 'A social media management tool used to schedule posts and pull analytics for many accounts in one place.',
  },
  {
    id: 'obsidian', term: 'Obsidian', category: 'tools', match: ['Obsidian'], caseSensitive: true,
    short: 'A free note-taking app that stores notes as plain Markdown files in a folder (a "vault") and shows how notes link together. Popular for AI "second brain" setups.',
  },
  {
    id: 'hyperframes', term: 'HyperFrames', category: 'tools', match: ['HyperFrames', 'Hyperframes'],
    short: 'An open-source tool for making videos and motion graphics by writing web pages. That means AI can build animated videos for you.',
  },
  {
    id: 'power-automate', term: 'Power Automate', category: 'tools', match: ['Power Automate'],
    short: 'Microsoft\'s tool for building automatic workflows between apps ("when an email arrives, save the attachment to OneDrive").',
  },
  {
    id: 'wispr-flow', term: 'Voice dictation', category: 'tools', match: ['Wispr Flow', 'voice typing', 'speech-to-text', 'dictation'],
    short: 'Talking instead of typing. Tools like Windows voice typing (Windows key + H) or Wispr Flow turn your speech into text, which makes long, detailed prompts much faster.',
  },
  {
    id: 'blender', term: 'Blender', category: 'tools', match: ['Blender'], caseSensitive: true,
    short: 'Free, professional 3D modeling and animation software. With an MCP connection, an AI can build 3D scenes in it for you.',
  },

  // ---------- Computer basics ----------
  {
    id: 'terminal', term: 'Terminal', category: 'computer', match: ['terminal', 'terminals', 'Terminal', 'command line', 'command prompt', 'Command Prompt'],
    short: 'A text-only window where you control your computer by typing commands instead of clicking. AI agents use it constantly. You mostly just watch and approve.',
    long: 'Before mice and icons, everyone used computers by typing commands. The terminal (also called the command line, command prompt, or shell) is still the fastest way to install software, run programs, and move files. The good news: you don\'t have to learn the commands. When an AI agent wants to run one, it shows you the command and asks permission.',
    analogy: 'Texting your computer instructions instead of pointing and clicking.',
  },
  {
    id: 'cli', term: 'CLI', full: 'Command Line Interface', category: 'computer', match: ['CLI', 'command line interface', 'command-line interface'],
    short: 'A program you use by typing commands in the terminal (instead of clicking buttons). Example: GitHub CLI lets you, or your AI, talk to GitHub by typing.',
  },
  {
    id: 'gui', term: 'GUI', full: 'Graphical User Interface', category: 'computer', match: ['GUI', 'graphical user interface'],
    short: 'The normal point-and-click way of using a computer, with windows, buttons, and icons. The opposite of a command line.',
  },
  {
    id: 'powershell', term: 'PowerShell', category: 'computer', match: ['PowerShell', 'Powershell'],
    short: 'The command-line program built into Windows. When an AI agent runs commands on a Windows computer, it\'s usually using PowerShell.',
  },
  {
    id: 'folder', term: 'Folder / directory', category: 'computer', match: ['directory', 'directories', 'project folder', 'workspace folder'],
    short: 'A container for files on your computer. "Directory" is just the techy word for folder. AI coding tools work inside one project folder at a time.',
  },
  {
    id: 'file-path', term: 'File path', category: 'computer', match: ['file path', 'file paths', 'path'],
    short: 'The "address" of a file on your computer, listing every folder you\'d open to reach it, like C:\\Users\\you\\Documents\\report.docx.',
  },
  {
    id: 'file-extension', term: 'File extension', category: 'computer', match: ['file extension', 'file extensions'],
    short: 'The letters after the dot in a file name (.docx, .pdf, .csv, .html, .md) that tell the computer what kind of file it is.',
  },
  {
    id: 'zip', term: 'Zip file', category: 'computer', match: ['zip file', 'zip files', 'ZIP file', 'zipped', '.zip'],
    short: 'A single compressed file that bundles many files and folders together, handy for sharing a whole project or app at once.',
  },
  {
    id: 'browser', term: 'Browser', category: 'computer', match: ['web browser', 'browsers'],
    short: 'The app you use to visit websites: Chrome, Edge, Safari, or Firefox.',
  },
  {
    id: 'url', term: 'URL', category: 'computer', match: ['URL', 'URLs'],
    short: 'A web address, like https://design.va.gov.',
  },
  {
    id: 'localhost', term: 'Localhost', category: 'computer', match: ['localhost', 'Localhost', 'local server', 'dev server'],
    short: 'A web address that points to your own computer. When AI builds a website, it often shows you a preview at "localhost" before anything is published online.',
    analogy: 'A dress rehearsal on your own stage before opening night.',
  },
  {
    id: 'vpn', term: 'VPN', full: 'Virtual Private Network', category: 'computer', match: ['VPN'],
    short: 'A secure connection that makes your computer act like it\'s on your organization\'s network, even from home. Some internal sites only work when you\'re on it.',
  },
  {
    id: 'sso', term: 'Single sign-on (SSO)', category: 'computer', match: ['single sign-on', 'SSO', 'Single sign-on'],
    short: 'Logging into many apps with one work identity (your work account or PIV card) instead of a separate password for each.',
  },
  {
    id: 'extension', term: 'Extension / plugin', category: 'computer', match: ['extension', 'extensions', 'plugin', 'plugins', 'plug-in'],
    short: 'An add-on that gives an app new abilities, like adding an app to your phone. VS Code and browsers both use extensions.',
  },
  {
    id: 'installer', term: 'Installer', category: 'computer', match: ['installer', 'installers'],
    short: 'The file you run to put a new program on your computer. At work, software is usually installed by IT, not by you.',
  },
  {
    id: 'script', term: 'Script', category: 'computer', match: ['script', 'scripts', 'Python script', 'Python scripts'],
    short: 'A small program, a list of instructions saved in a file, that does a specific task automatically, like renaming 500 files or pulling numbers from a report.',
  },

  // ---------- Building ----------
  {
    id: 'vibe-coding', term: 'Vibe coding', category: 'building', match: ['vibe coding', 'Vibe coding', 'Vibe Coding', 'vibe code', 'vibe-coding', 'vibe coded'],
    short: 'Building software by describing what you want in plain English and letting AI write the code. You focus on the "vibe" (what it should do and look like), not the programming.',
    long: 'The term was coined by AI researcher Andrej Karpathy in 2025. It\'s how this team got its start (the Teams team was originally called "VibeCoding"). You describe an app, the AI builds it, you try it, you tell the AI what to change, and you repeat until it\'s right. No programming background required.',
    analogy: 'Being the architect who describes the house, while a very fast builder lays every brick.',
  },
  {
    id: 'code', term: 'Code', category: 'building', match: ['source code'],
    short: 'Written instructions that tell a computer what to do, in a language like Python, JavaScript, or HTML.',
  },
  {
    id: 'html', term: 'HTML', category: 'building', match: ['HTML'],
    short: 'The basic language of web pages. It defines what\'s on the page: headings, paragraphs, images, buttons. An .html file opens in any web browser.',
    analogy: 'The skeleton of a web page.',
  },
  {
    id: 'css', term: 'CSS', category: 'building', match: ['CSS'],
    short: 'The language that controls how a web page looks: colors, fonts, spacing, and layout.',
    analogy: 'The clothes and paint on the skeleton.',
  },
  {
    id: 'javascript', term: 'JavaScript', category: 'building', match: ['JavaScript', 'Javascript'],
    short: 'The programming language that makes web pages interactive: buttons that do things, charts that update, forms that check your input.',
    analogy: 'The muscles that make the skeleton move.',
  },
  {
    id: 'python', term: 'Python', category: 'building', match: ['Python'], caseSensitive: true,
    short: 'A popular, readable programming language. AI often writes Python scripts to crunch data, rename files, or automate repetitive tasks.',
  },
  {
    id: 'nodejs', term: 'Node.js', category: 'building', match: ['Node.js', 'NodeJS', 'Node'], caseSensitive: true,
    short: 'Software that lets your computer run JavaScript outside a web browser. Many AI tools and website builders need it installed.',
  },
  {
    id: 'npm', term: 'npm', category: 'building', match: ['npm'], caseSensitive: true,
    short: 'The "app store" for JavaScript building blocks. Comes with Node.js. When AI runs "npm install," it\'s downloading the pieces a project needs.',
  },
  {
    id: 'react', term: 'React', category: 'building', match: ['React'], caseSensitive: true,
    short: 'A popular toolkit for building interactive websites out of reusable pieces. This site is built with React.',
  },
  {
    id: 'framework', term: 'Framework', category: 'building', match: ['framework', 'frameworks'],
    short: 'A ready-made starter kit of code and rules for building a certain kind of app, so you (or the AI) don\'t start from scratch.',
  },
  {
    id: 'web-app', term: 'Web app', category: 'building', match: ['web app', 'web apps', 'web application'],
    short: 'An app that runs in a web browser, like a website you can actually do things in (upload a spreadsheet, see a chart, download a report).',
  },
  {
    id: 'static-site', term: 'Static site', category: 'building', match: ['static site', 'static sites', 'static page', 'static pages', 'static website'],
    short: 'A simple website made of ready-to-go files (HTML, CSS, JavaScript) with no database or server doing work behind the scenes. Cheap or free to host and very safe.',
  },
  {
    id: 'dashboard', term: 'Dashboard', category: 'building', match: ['dashboard', 'dashboards', 'Dashboard'],
    short: 'A screen that shows key numbers and charts at a glance. One of the most common things the team built with AI: upload a spreadsheet, get a dashboard.',
  },
  {
    id: 'ide', term: 'IDE', full: 'Integrated Development Environment', category: 'building', match: ['IDE', 'IDEs', 'code editor'],
    short: 'A program for writing and running code, with files, an editor, and a terminal all in one window. VS Code is the IDE the team uses most.',
  },
  {
    id: 'git', term: 'Git', category: 'building', match: ['Git'], caseSensitive: true,
    short: 'Free software that tracks every change to the files in a project, so you can see what changed and go back to any earlier version.',
    long: 'Git is version control: it takes "snapshots" (commits) of your project whenever you save a milestone. Made a mess? Roll back to yesterday\'s snapshot. Git runs on your computer; GitHub is the website where you can store and share those snapshots online.',
    analogy: 'Save points in a video game. Mess up a level? Reload the last save.',
  },
  {
    id: 'github', term: 'GitHub', category: 'building', match: ['GitHub'], caseSensitive: true,
    short: 'A website for storing, sharing, and publishing projects that are tracked with Git. Think of it as an online home for your project\'s files and history.',
    analogy: 'Like OneDrive or Google Drive, but built for projects, with full version history.',
  },
  {
    id: 'github-pages', term: 'GitHub Pages', category: 'building', match: ['GitHub Pages'],
    short: 'A free GitHub feature that turns a project into a live website anyone can visit. This website is hosted on GitHub Pages.',
  },
  {
    id: 'repo', term: 'Repository (repo)', category: 'building', match: ['repository', 'repositories', 'repo', 'repos'],
    short: 'A project folder tracked by Git, including all its files and its full history of changes. Usually stored on GitHub.',
  },
  {
    id: 'commit', term: 'Commit', category: 'building', match: ['commit', 'commits', 'committed'],
    short: 'A saved snapshot of your project at a moment in time, with a short note describing what changed.',
  },
  {
    id: 'push', term: 'Push', category: 'building', match: ['push', 'pushed', 'pushing', 'git push'],
    short: 'Sending your saved snapshots (commits) from your computer up to GitHub.',
  },
  {
    id: 'clone', term: 'Clone', category: 'building', match: ['clone', 'cloned', 'cloning'],
    short: 'Downloading a full copy of a project (with its history) from GitHub to your computer.',
  },
  {
    id: 'branch', term: 'Branch', category: 'building', match: ['branch', 'branches'],
    short: 'A parallel copy of your project where you can try changes safely without affecting the main version.',
  },
  {
    id: 'version-control', term: 'Version control', category: 'building', match: ['version control', 'Version control'],
    short: 'Keeping a complete history of every change to your files so you can compare versions and undo mistakes. Git is the most common version control tool.',
  },
  {
    id: 'deploy', term: 'Deploy', category: 'building', match: ['deploy', 'deployed', 'deploying', 'deployment'],
    short: 'Publishing your app or website so other people can use it, moving it from "on my computer" to "live on the internet."',
  },
  {
    id: 'hosting', term: 'Hosting', category: 'building', match: ['hosting', 'hosted', 'web host'],
    short: 'The service that stores your website and serves it to visitors. GitHub Pages provides free hosting for static sites.',
  },
  {
    id: 'front-end', term: 'Front end / back end', category: 'building', match: ['front end', 'front-end', 'frontend', 'back end', 'back-end', 'backend'],
    short: 'The front end is the part of an app you see and click. The back end is the behind-the-scenes part (servers, databases) that stores and processes data.',
  },
  {
    id: 'database', term: 'Database', category: 'building', match: ['database', 'databases'],
    short: 'An organized place where an app stores lots of information so it can save, search, and update it.',
  },
  {
    id: 'api', term: 'API', full: 'Application Programming Interface', category: 'building', match: ['API', 'APIs', 'REST API'],
    short: 'A doorway that lets one piece of software ask another for information or to do something, in a structured way.',
    long: 'Example: Instead of you logging into a website and copying numbers by hand, a program can ask that website\'s API "give me last month\'s numbers" and get them back instantly. Many MCP connections are built on top of APIs.',
    analogy: 'A restaurant waiter. You don\'t walk into the kitchen; you give your order to the waiter, who brings back what you asked for.',
  },
  {
    id: 'api-key', term: 'API key', category: 'safety', match: ['API key', 'API keys', 'access token', 'access tokens'],
    short: 'A secret password that lets a program use an API. Treat it like a password: never paste it in a chat, share it, or publish it on GitHub.',
  },
  {
    id: 'env-file', term: '.env file', category: 'safety', match: ['.env file', '.env'],
    short: 'A private file where a project keeps secrets like API keys, so they stay out of the code and never get published.',
  },
  {
    id: 'open-source', term: 'Open source', category: 'building', match: ['open source', 'open-source', 'Open source'],
    short: 'Software whose code is public and free for anyone to use, study, and improve.',
  },
  {
    id: 'bug', term: 'Bug', category: 'building', match: ['bug', 'bugs'],
    short: 'A mistake in software that makes it behave wrong. With AI, you usually fix bugs by describing the problem, or pasting the error message, back to the AI.',
  },
  {
    id: 'prd', term: 'PRD', full: 'Product Requirements Document', category: 'building', match: ['PRD', 'PRDs', 'product requirements document'],
    short: 'A written plan describing what an app should do, who it\'s for, and what "done" looks like. Having AI help write one first makes the build go far better.',
  },
  {
    id: 'mvp', term: 'MVP', full: 'Minimum Viable Product', category: 'building', match: ['MVP'],
    short: 'The simplest working version of an idea, built quickly to test it before investing more time.',
  },
  {
    id: 'design-system', term: 'Design system', category: 'building', match: ['design system', 'design systems', 'VA Design System'],
    short: 'A shared set of colors, fonts, buttons, and layout rules that keeps everything an organization builds looking consistent. VA\'s is at design.va.gov, and this site uses it.',
  },
  {
    id: 'readme', term: 'README', category: 'building', match: ['README', 'readme'],
    short: 'A text file at the top of a project explaining what it is and how to use it. AI can write and keep it updated for you.',
  },
  {
    id: 'section-508', term: 'Section 508 / WCAG', category: 'safety', match: ['Section 508', '508 compliant', '508 compliance', 'WCAG'],
    short: 'Federal accessibility rules (and the WCAG standard behind them) that make sure websites and documents work for people with disabilities, including screen-reader users.',
  },

  // ---------- Agents ----------
  {
    id: 'agent', term: 'AI agent', category: 'agents', match: ['agent', 'agents', 'AI agent', 'AI agents', 'agentic', 'Agent', 'Agents'],
    short: 'An AI that doesn\'t just answer. It takes action: reads files, runs commands, opens websites, fixes its own mistakes, and keeps working until a goal is done.',
    long: 'A chatbot gives you instructions; an agent follows them itself. You might say "organize my Downloads folder" and the agent looks at the files, makes a plan, creates folders, moves files, and reports back, asking your permission for anything risky along the way.',
    analogy: 'The difference between a GPS that tells you directions and a driver who actually takes you there.',
  },
  {
    id: 'agent-mode', term: 'Ask / Plan / Agent mode', category: 'agents', match: ['Agent mode', 'agent mode', 'Ask mode', 'ask mode', 'Plan mode', 'plan mode'],
    short: 'Settings in the VS Code AI chat. Ask = just answers questions. Plan = thinks through and writes a plan first. Agent = actually makes the changes.',
  },
  {
    id: 'autopilot', term: 'Approvals / Autopilot', category: 'agents', match: ['autopilot', 'Autopilot', 'bypass approvals', 'default approvals'],
    short: 'Controls for how much an AI agent can do without asking you. Default = it asks before running commands. Autopilot / bypass = it just does it. Faster, but riskier.',
  },
  {
    id: 'human-in-the-loop', term: 'Human in the loop', category: 'agents', match: ['human in the loop', 'human-in-the-loop', 'Human in the loop'],
    short: 'Keeping a person involved to review and approve what AI does before it counts, such as checking a draft before it\'s sent or a form before it\'s submitted.',
  },
  {
    id: 'skill', term: 'Skill', category: 'agents', match: ['skill', 'skills', 'Skill', 'Skills', 'SKILL.md'],
    short: 'A saved set of instructions that teaches your AI how to do a specific task, so it does it the same way every time. Written in a simple text file called SKILL.md.',
    long: 'Instead of re-typing a long prompt every time, you write it once as a skill: what the task is, when to use it, the exact steps, and examples. Then you just say the trigger ("analyze this meeting" or "put in leave") and the AI follows the playbook. Skills work in VS Code with GitHub Copilot and in Claude. They were one of the most-discussed topics in the team.',
    analogy: 'A recipe card. Write it once, and anyone (or any AI) can cook the dish the same way every time.',
  },
  {
    id: 'slash-command', term: 'Slash command', category: 'agents', match: ['slash command', 'slash commands'],
    short: 'A shortcut you type in an AI chat starting with "/" (like /clear or a skill name) to trigger a specific action or skill.',
  },
  {
    id: 'instructions-file', term: 'Instruction file', category: 'agents', match: ['copilot-instructions.md', 'CLAUDE.md', 'AGENTS.md', 'instruction file', 'instructions file', 'custom instructions'],
    short: 'A text file (like copilot-instructions.md, CLAUDE.md, or AGENTS.md) with standing rules the AI reads automatically every time it works in that project.',
    analogy: 'A sticky note on the monitor: "Always use VA colors. Never publish without asking me."',
  },
  {
    id: 'markdown', term: 'Markdown', category: 'data', match: ['Markdown', 'markdown', '.md file', '.md files'],
    short: 'A simple way to format plain text using symbols, like # for a heading and * for bullets. AI reads and writes it naturally; skills and notes are written in it.',
  },
  {
    id: 'mcp', term: 'MCP', full: 'Model Context Protocol', category: 'agents', match: ['MCP', 'Model Context Protocol', 'MCPs'],
    short: 'A universal way to plug AI into other software (like Hootsuite, Google Analytics, Blender, or your files) so it can pull data and take actions there.',
    long: 'Without MCP, an AI is stuck inside its chat window. MCP is an open standard, created by Anthropic and now widely adopted, that lets any AI tool connect to any app that offers an "MCP server." Once connected, you can say "pull last month\'s social media numbers and make a dashboard," and the AI fetches the data itself.',
    analogy: 'A USB-C port for AI. One standard plug that connects to lots of different devices.',
  },
  {
    id: 'mcp-server', term: 'MCP server', category: 'agents', match: ['MCP server', 'MCP servers'],
    short: 'The connector on the app\'s side that lets AI tools talk to it through MCP. "Hootsuite has an MCP server" means AI can plug into Hootsuite.',
  },
  {
    id: 'connector', term: 'Connector', category: 'agents', match: ['connector', 'connectors', 'Connector', 'Connectors'],
    short: 'A ready-made link between an AI app and another service (Outlook, Google Drive, SharePoint, etc.) so the AI can read or act on data there.',
  },
  {
    id: 'browser-automation', term: 'Browser automation', category: 'agents', match: ['browser automation', 'Browser automation', 'browser control'],
    short: 'Letting a program (or AI) drive a web browser by itself: opening pages, clicking, typing, and collecting information, the way you would by hand.',
  },
  {
    id: 'scraping', term: 'Web scraping', category: 'agents', match: ['scraping', 'web scraping', 'scrape', 'scraper'],
    short: 'Automatically collecting information from websites instead of copying it by hand. Always respect sites\' terms of use.',
  },
  {
    id: 'harness', term: 'Harness', category: 'agents', match: ['harness'],
    short: 'The app or tool wrapped around an AI model (like VS Code, Claude Desktop, or Claude Code) that gives it the ability to read files, run commands, and use tools.',
    analogy: 'The model is the horse; the harness is what lets it pull the wagon.',
  },
  {
    id: 'subagent', term: 'Subagent', category: 'agents', match: ['subagent', 'subagents', 'sub-agent', 'sub-agents'],
    short: 'A helper AI that a main AI agent sends off to do one piece of a bigger job, often several running at the same time.',
  },
  {
    id: 'second-brain', term: 'Second brain', category: 'agents', match: ['second brain', 'Second brain', 'Second Brain', 'LLM wiki', 'LLM Wiki'],
    short: 'A personal knowledge base, a folder of organized notes, that an AI keeps updated for you, so you (and it) can recall what you worked on, decided, and learned.',
  },
  {
    id: 'handoff', term: 'Handoff document', category: 'agents', match: ['handoff document', 'handoff doc', 'HANDOFF.md'],
    short: 'A short summary file the AI writes at the end of a work session so a fresh chat can pick up exactly where you left off, without re-explaining everything.',
  },
  {
    id: 'workflow', term: 'Workflow', category: 'agents', match: ['workflow', 'workflows'],
    short: 'A repeatable series of steps for getting a task done. Automating workflows is where AI saves the most time.',
  },

  // ---------- Data ----------
  {
    id: 'csv', term: 'CSV', full: 'Comma-Separated Values', category: 'data', match: ['CSV', 'CSVs', 'CSV file', 'CSV files'],
    short: 'A simple spreadsheet file saved as plain text, with commas between columns. Almost every tool can export one, and AI reads them easily.',
  },
  {
    id: 'json', term: 'JSON', category: 'data', match: ['JSON'],
    short: 'A common text format for storing structured data that both people and programs can read. Looks like labeled lists inside curly braces { }.',
  },
  {
    id: 'pdf', term: 'PDF', category: 'data', match: ['PDF', 'PDFs'],
    short: 'A file format that looks the same on every device. AI can read PDFs, and can also turn data into polished PDF reports.',
  },
  {
    id: 'ocr', term: 'OCR', full: 'Optical Character Recognition', category: 'data', match: ['OCR'],
    short: 'Technology that reads the text in an image or scanned document and turns it into real, editable text.',
  },
  {
    id: 'vtt-srt', term: 'VTT / SRT files', category: 'data', match: ['VTT', 'SRT', '.vtt', '.srt', 'caption file', 'caption files'],
    short: 'Caption (subtitle) files with timestamps. Teams meeting transcripts download as .vtt files, which AI can summarize into notes and action items.',
  },
  {
    id: 'transcript', term: 'Transcript', category: 'data', match: ['transcript', 'transcripts'],
    short: 'A written, word-for-word record of what was said in a meeting or video. Feeding one to AI gets you a summary, action items, or a follow-up email.',
  },
  {
    id: 'google-analytics', term: 'Google Analytics', category: 'data', match: ['Google Analytics', 'GA4'],
    short: 'Google\'s tool for measuring website traffic: how many people visit, which pages they read, and where they came from.',
  },
  {
    id: 'utm', term: 'UTM code', category: 'data', match: ['UTM', 'UTM code', 'UTM codes'],
    short: 'Extra tags added to the end of a link so analytics tools can tell exactly where a visitor came from (a specific email, post, or campaign).',
  },
  {
    id: 'engagement-rate', term: 'Engagement rate', category: 'data', match: ['engagement rate', 'engagement rates'],
    short: 'A social media measure of how much people interact (likes, comments, shares, clicks) compared with how many saw the post.',
  },

  // ---------- Safety ----------
  {
    id: 'pii', term: 'PII', full: 'Personally Identifiable Information', category: 'safety', match: ['PII'],
    short: 'Information that identifies a specific person: names with SSNs, birth dates, addresses, and so on. Only use it in AI tools specifically approved for it.',
  },
  {
    id: 'phi', term: 'PHI', full: 'Protected Health Information', category: 'safety', match: ['PHI'],
    short: 'Health information tied to a specific person, such as medical records or diagnoses. Strictly protected by law. Never put it in an AI tool unless that tool is specifically approved for it.',
  },
  {
    id: 'trm', term: 'TRM', full: 'VA Technical Reference Model', category: 'safety', match: ['TRM', 'Technical Reference Model'],
    short: 'VA\'s official list of approved software and which versions are allowed. Check it before requesting a program. The wrong version can get removed from your computer.',
  },
  {
    id: 'fedramp', term: 'FedRAMP', category: 'safety', match: ['FedRAMP'],
    short: 'The federal government\'s security approval program for cloud services. A FedRAMP-authorized tool has passed a government security review.',
  },
  {
    id: 'approved-tool', term: 'Approved tool', category: 'safety', match: ['approved tool', 'approved tools', 'approved AI tools'],
    short: 'Software your organization has officially cleared for work use, and for which kinds of data. Always use approved tools and follow their data rules.',
  },
  {
    id: 'premium-requests', term: 'Premium requests / credits', category: 'safety', match: ['premium requests', 'premium request', 'credits'],
    short: 'The usage allowance for advanced AI models in tools like GitHub Copilot. Bigger models use up more per request, so match the model to the job.',
  },
  {
    id: 'usage-limit', term: 'Usage limit', category: 'safety', match: ['usage limit', 'usage limits', 'rate limit'],
    short: 'A cap on how much you can use an AI tool in a period of time. Long chats and huge files hit the limit fastest.',
  },
  {
    id: 'federal-record', term: 'Federal record', category: 'safety', match: ['federal record', 'federal records', 'FOIA'],
    short: 'Government work products, which can include AI chats and outputs used for official business, may be federal records subject to retention rules and FOIA requests.',
  },
]

export const glossaryById = Object.fromEntries(glossary.map((g) => [g.id, g]))
