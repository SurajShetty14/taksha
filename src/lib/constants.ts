export const COLORS = {
  orange: '#FF6B00',
  orangeDark: '#CC3D00',
  purple: '#7B5EFF',
  purpleDark: '#4A2FCC',
  bg: '#0A0A0A',
  bgCard: '#111111',
  bgElevated: '#1A1A1A',
  textPrimary: '#FFFFFF',
  textSecondary: '#888888',
  textMuted: '#444444',
  border: 'rgba(255,255,255,0.08)',
}

export const SERVICES = [
  { id: 1, title: 'AI & Automation', icon: 'Bot', color: 'orange', description: 'Custom AI SaaS, LLM integration, WhatsApp bots, workflow automation', items: ['Custom AI SaaS development', 'LLM integration', 'WhatsApp automation', 'Workflow automation', 'AI-powered internal tools'] },
  { id: 2, title: 'Software & Web', icon: 'Code2', color: 'purple', description: 'Full-stack apps, SaaS products, APIs, websites, e-commerce', items: ['Full-stack development', 'SaaS products', 'REST APIs', 'Webflow & Next.js', 'E-commerce'] },
  { id: 3, title: 'Data & BI', icon: 'BarChart3', color: 'orange', description: 'Power BI dashboards, ETL pipelines, Snowflake, analytics', items: ['Power BI dashboards', 'ETL pipelines', 'Snowflake setup', 'Database design', 'Analytics consulting'] },
  { id: 4, title: 'Cloud & DevOps', icon: 'Cloud', color: 'purple', description: 'AWS, Azure, GCP, Docker, Kubernetes, CI/CD pipelines', items: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'CI/CD pipelines', 'DevOps consulting'] },
  { id: 5, title: 'Business Tools', icon: 'Building2', color: 'orange', description: 'CRM setup, ERP implementation, staff augmentation', items: ['CRM setup', 'ERP implementation', 'Staff augmentation', 'Process automation'] },
  { id: 6, title: 'Design & Branding', icon: 'Palette', color: 'purple', description: 'Brand identity, UI/UX, graphic design, pitch decks', items: ['Brand identity', 'UI/UX design', 'Graphic design', 'Pitch decks'] },
  { id: 7, title: 'Social & Content', icon: 'Video', color: 'orange', description: 'Social media management, reels, video editing, copywriting', items: ['Social media management', 'Reels & video', 'Content calendar', 'Copywriting'] },
  { id: 8, title: 'Marketing & SEO', icon: 'TrendingUp', color: 'purple', description: 'SEO, Google Ads, Meta Ads, email marketing, analytics', items: ['SEO', 'Google & Meta Ads', 'Email marketing', 'Analytics reporting'] },
]

export const STATS = [
  { number: 8, suffix: '+', label: 'Services' },
  { number: 50, suffix: '+', label: 'Projects' },
  { number: 3, suffix: '', label: 'Countries' },
  { number: 100, suffix: '%', label: 'Client Satisfaction' },
]

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]
