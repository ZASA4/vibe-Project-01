import { profile } from '@/data/portfolio'

const sections = [
  { label: 'Profile', href: '#profile' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <a href="#profile" className="text-sm font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav className="flex items-center gap-6">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
