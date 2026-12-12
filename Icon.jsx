import {
  BookOpen, Calendar, CheckSquare, ClipboardList, Compass, FileText, Flag, FolderOpen, GraduationCap,
  HelpCircle, Link2, Megaphone, Route, Scale, Send, ShieldCheck, Sparkles, Users,
} from 'lucide-react'

// Icon names used in src/content/site.js. Add more from https://lucide.dev/icons if needed.
const icons = {
  book: BookOpen, calendar: Calendar, check: CheckSquare, clipboard: ClipboardList, compass: Compass,
  file: FileText, flag: Flag, folder: FolderOpen, cap: GraduationCap, help: HelpCircle, link: Link2,
  megaphone: Megaphone, route: Route, scale: Scale, send: Send, shield: ShieldCheck, sparkles: Sparkles,
  users: Users,
}

export default function Icon({ name, size = 22, className = '' }) {
  const Cmp = icons[name] || FileText
  return <Cmp size={size} className={className} aria-hidden="true" />
}

export const typeIcon = { guide: 'book', link: 'link', form: 'send', calendar: 'calendar' }
export const typeLabel = { guide: 'Guide', link: 'Link', form: 'Form', calendar: 'Calendar' }
