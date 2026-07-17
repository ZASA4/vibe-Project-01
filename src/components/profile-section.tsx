import { MapPin } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { buttonVariants } from '@/components/ui/button'
import { FadeIn } from '@/components/fade-in'
import { profile } from '@/data/portfolio'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function ProfileSection() {
  return (
    <section id="profile" className="scroll-mt-14 py-20">
      <FadeIn className="flex flex-col items-center gap-6 text-center">
        <Avatar size="lg" className="size-20">
          <AvatarFallback className="text-xl">
            {initials(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            {profile.name}
          </h1>
          <p className="text-lg text-muted-foreground">{profile.title}</p>
          <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            {profile.location}
          </p>
        </div>
        <p className="max-w-xl text-balance text-muted-foreground">
          {profile.bio}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className={buttonVariants()}>
            Contact
          </a>
          {profile.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              {link.label}
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
