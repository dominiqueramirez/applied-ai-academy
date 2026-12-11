import { Link } from 'react-router-dom'
import { PageHeader, Callout } from '../components/ui.jsx'
import sessions from '../data/sessions-index.json'
import usePageTitle from '../hooks/usePageTitle.js'
import JoinTeamCard from '../components/JoinTeamCard.jsx'

export default function About() {
  usePageTitle('About this site')
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} eyebrow="About" title="About Applied AI Academy" intro="Why this site exists, where the content came from, and how it was made." />
      <div className="container-va max-w-3xl py-14">
        <div className="prose-va">
          <h2 className="text-2xl">Why this exists</h2>
          <p>On December 10, 2026, a member of the Applied AI community asked whether someone could use AI to build a website from all the meetings and information shared so far, “Barney style,” so new people could learn it all without watching hours of recordings. This site is the answer.</p>
          <p>The Applied AI community (originally called “VibeCoding”) was started in December 2025 by <strong>Dominique Ramirez</strong>, who hosts the weekly, beginner-friendly Applied AI Office Hours and records live build sessions to help colleagues use AI in their everyday work.</p>
          <h2 className="mt-10 text-2xl">Where the content came from</h2>
          <ul>
            <li>Transcripts of {sessions.length} recorded sessions: weekly office hours, live build sessions, tutorials, and demo videos (December 2025 to December 2026).</li>
            <li>More than 3,500 posts, replies, and in-meeting chat messages from the team's channel.</li>
            <li>Files shared in the team, including slide decks, example skills, charts, and AI-made videos.</li>
            <li>Dominique's public projects on GitHub.</li>
          </ul>
          <h2 className="mt-10 text-2xl">How it was made</h2>
          <p>Fittingly, this site was built with AI. An AI coding agent (GitHub Copilot in VS Code) read the transcripts and posts, summarized each session, drafted the lessons, glossary, and interactive demos, and built the site with React and Tailwind CSS, styled with the <a href="https://design.va.gov" target="_blank" rel="noreferrer">VA Design System</a>. It is published for free on GitHub Pages.</p>
          <p>Like everything AI produces, it can contain mistakes. If something looks wrong, trust the original recording and current VA guidance over this site.</p>
          <h2 className="mt-10 text-2xl">Privacy</h2>
          <p>This is a public website, so it was written carefully:</p>
          <ul>
            <li>The only person named is the community's host, Dominique. Everyone else is described as “a team member” or “a colleague.”</li>
            <li>No full transcripts or raw meeting recordings are published here. Session pages link to the original recordings on the team's SharePoint site, which only VA staff can open.</li>
            <li>No Veteran information, internal data, or internal system details are included.</li>
            <li>Your lesson progress is stored only in your own browser. This site has no tracking, accounts, or forms.</li>
          </ul>
        </div>
        <Callout type="va" title="Not an official VA website">
          <p className="mt-1">Applied AI Academy is an unofficial, community-made learning resource. It does not represent official VA policy or endorse any product. AI tools, approvals, and rules change quickly. Always follow current VA guidance, use only approved tools for VA data, and complete any required training.</p>
        </Callout>
        <JoinTeamCard className="mt-8" />
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/start" className="btn btn-primary">Start learning</Link><Link to="/timeline" className="btn btn-secondary">Read the story so far</Link></div>
      </div>
    </>
  )
}
