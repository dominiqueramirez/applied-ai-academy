const gh = (repo) => ({ live: `https://dominiqueramirez.github.io/${repo}/`, code: `https://github.com/dominiqueramirez/${repo}`, image: `/media/projects/${repo}.jpg` })

export const projectGroups = [
  {
    id: 'guides',
    title: 'Guides & training',
    intro: 'Free how-to sites Dominique built (with AI) to help colleagues get started.',
    items: [
      { title: 'How to get GitHub Copilot in VS Code at VA', ...gh('va-copilot-guide-v2'), description: 'The step-by-step setup guide the community uses: joining VA\'s GitHub, requesting Copilot, the approved software, and signing in. Updated November 2026.', lesson: 'getting-set-up' },
      { title: 'AI Teams', ...gh('ai-teams'), description: 'A 24-lesson training on moving from one-on-one chatbots to managing teams of AI agents.', lesson: 'ai-teams' },
      { title: 'Claude Skills guide', ...gh('va-claude-skills-guide'), description: 'How to create custom AI "skills" (SKILL.md files) with GitHub Copilot in VS Code.', lesson: 'skills' },
      { title: 'MCP + Hootsuite guide', ...gh('mcp-hootsuite'), description: 'Connect AI to your tools: using MCP in VS Code to pull live social media data into AI-built dashboards.', lesson: 'mcp-connectors' },
      { title: 'Claude FedStart 101', ...gh('claude-fedstart-101'), description: 'A beginner\'s training site for the government version of Claude used in VA\'s pilot.', lesson: 'which-ai-tool' },
    ],
  },
  {
    id: 'experiences',
    title: 'Experiences & games',
    intro: 'Proof that AI can help build things that are meaningful, not just useful.',
    items: [
      { title: 'Legacy Trail', ...gh('legacy-trail-mvp'), description: 'A quiet 3D walk of remembrance featuring ten Veterans whose stories appear in VA News and the Veterans Legacy Memorial. Move with your keyboard or touch, visit headstones, and leave a tribute.', featured: true, session: '2026-11-19-setup-guide-accessibility-3d' },
      { title: 'Benefit Match', ...gh('benefit-match'), description: 'A memory game that pairs real-life situations with the VA benefits that can help. Built in about an hour. (Not an official VA site.)', session: '2026-12-03-policy-skills-and-artifacts' },
    ],
  },
  {
    id: 'dashboards',
    title: 'Dashboards & reports',
    intro: 'Turning exported spreadsheets into interactive charts, without a database or server.',
    items: [
      { title: 'VA New Clinics dashboard', ...gh('clinic-map'), description: 'An interactive map of new VA clinic locations, built start to finish with AI in a recorded session.', session: '2026-02-19-building-an-interactive-map-app' },
      { title: 'FY Facebook Metrics', ...gh('fy-facebook-metrics'), description: 'Drop in a social media export and get fiscal-year charts. Built live with a colleague, and it saved them about an hour and a half right away.', session: '2026-03-06-fiscal-year-facebook-dashboard' },
      { title: 'Facebook comparison dashboard', ...gh('wisconsin-fb-dashboard'), description: 'Built live during an office hours session by having AI pull data through an MCP connection.', session: '2026-07-02-what-mcp-is' },
      { title: 'Social Media Analytics', ...gh('SECVA-Analytics'), description: 'Turns exported social media CSV files into interactive 3-, 6-, or 12-month charts for leadership reports.' },
      { title: 'Digital Media Engagement dashboard', ...gh('dme-metrics-dashboard'), description: 'One of the first AI-built dashboards shared in the community.' },
      { title: 'Weekly report generator', ...gh('weekly-social-media-report-generator'), description: 'Converts a weekly social media export into a ready-to-send narrative email report.' },
      { title: 'Facility News Hub', ...gh('va-facility-news-hub'), description: 'Gathers stories from VA medical center websites into one place.' },
    ],
  },
  {
    id: 'tools',
    title: 'Handy converters & tools',
    intro: 'Small, single-purpose tools: the best kind of first project. Each replaced a sketchy free website or a tedious manual task.',
    items: [
      { title: 'App Store of AI-built tools', ...gh('DME-App-Store'), description: 'One page that links to all of the tools, so colleagues don\'t need a dozen separate links.' },
      { title: 'VTT to SRT converter', ...gh('vtt-to-srt-converter'), description: 'Converts Teams/Web caption files (.vtt) into the .srt format video tools expect.' },
      { title: 'Timecode to SRT converter', ...gh('timecode-to-srt-converter'), description: 'The first app moved from a Claude artifact into VS Code and published on GitHub Pages (recorded).', session: '2025-12-16-moving-an-app-from-claude-to-vs-code' },
      { title: 'SBV to SRT converter', ...gh('sbv-to-srt'), description: 'Converts YouTube-style .sbv caption files into .srt.' },
      { title: 'SRT file renamer', ...gh('srt-file-renamer'), description: 'Renames caption files into the format a social media tool expects.' },
      { title: 'Transcript cleaner', ...gh('Transcript-Cleaner'), description: 'Tidies up messy transcripts so they are easier to read and reuse.' },
      { title: 'CSV text extractor', ...gh('csv-text-extractor'), description: 'Turns a CSV file into plain text.' },
      { title: 'QR code generator', ...gh('qr-code-generator'), description: 'Make custom QR codes without trusting a random website. Rebuilt as a web page so it works on the VA network.' },
      { title: 'Federal retirement countdown', ...gh('countdown-timer'), description: 'A FERS retirement countdown and planning calculator.' },
    ],
  },
]

export const videos = [
  { id: 'uss-arizona-85th', title: 'USS Arizona Memorial, 85th anniversary', description: 'An animated tribute made with Claude Opus writing web code, December 2026.', date: '2026-12-10' },
  { id: 'intro-constellation', title: 'Animated intro: Constellation', description: 'One of six animated video intros created by asking Claude to write the animation as code (no video editor).', date: '2026-10-08' },
  { id: 'intro-challenge-coin', title: 'Animated intro: Challenge Coin', description: 'From the same set of six AI-coded intros.', date: '2026-10-08' },
  { id: 'intro-old-glory', title: 'Animated intro: Old Glory', description: 'From the same set of six AI-coded intros.', date: '2026-10-08' },
  { id: 'intro-engraved', title: 'Animated intro: Engraved', description: 'From the same set of six AI-coded intros.', date: '2026-10-08' },
  { id: 'intro-assembly', title: 'Animated intro: Assembly', description: 'From the same set of six AI-coded intros.', date: '2026-10-08' },
  { id: 'intro-premiere', title: 'Animated intro: Premiere', description: 'From the same set of six AI-coded intros.', date: '2026-10-08' },
  { id: 'cms-quality-ratings', title: 'News video: VA hospitals earn record-high quality ratings', description: 'A news-story video produced with AI coding tools, May 2026.', date: '2026-05-21' },
  { id: 'press-release-explainer', title: 'Press release explainer', description: 'A short motion-graphics explainer built from a press release, May 2026.', date: '2026-05-14' },
  { id: 'va-news-reel', title: 'VA News reel (vertical)', description: 'The first "vibe coded" video: made 100% with AI writing code for a free video tool called Remotion, March 2026.', date: '2026-03-30', vertical: true },
  { id: 'veteran-fire-corps', title: 'Veteran Fire Corps story (vertical)', description: 'A vertical social video made with AI tools, June 2026.', date: '2026-06-24', vertical: true },
  { id: 'smokeout-16x9', title: 'Great American Smokeout (widescreen)', description: 'Made with Claude Design after it arrived in VA\'s Claude desktop app, November 2026.', date: '2026-11-23' },
  { id: 'smokeout-9x16', title: 'Great American Smokeout (vertical)', description: 'The same design, re-flowed for vertical social video.', date: '2026-11-23', vertical: true },
]

export const carousel = [1, 2, 3, 4, 5, 6, 7].map((n) => `/media/carousel/slide-0${n}.jpg`)
