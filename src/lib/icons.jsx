import {
  Sparkles, MessageSquareText, Coins, ShieldCheck, SearchCheck, LayoutGrid, Monitor, Wrench, Brain, Hammer,
  BarChart3, GitBranch, Palette, Bot, BookMarked, Plug, MousePointerClick, Users, Mail, BookOpen,
} from 'lucide-react'

export const icons = {
  Sparkles, MessageSquareText, Coins, ShieldCheck, SearchCheck, LayoutGrid, Monitor, Wrench, Brain, Hammer,
  BarChart3, GitBranch, Palette, Bot, BookMarked, Plug, MousePointerClick, Users, Mail, BookOpen,
}
export const Icon = ({ name, ...props }) => {
  const C = icons[name] || BookOpen
  return <C aria-hidden="true" {...props} />
}
