import { useState, type FormEvent } from 'react'

import { FadeIn } from '@/components/fade-in'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { profile } from '@/data/portfolio'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT

export function ContactSection() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')

    const form = event.currentTarget
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const submitting = status === 'submitting'

  return (
    <section id="contact" className="scroll-mt-14 py-20">
      <FadeIn>
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight">
          Contact Me
        </h2>
        <Card className="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle>Get in touch</CardTitle>
            <p className="text-sm text-muted-foreground">
              Prefer email? Reach me directly at{' '}
              <a
                href={`mailto:${profile.email}`}
                className="underline underline-offset-2 hover:text-foreground"
              >
                {profile.email}
              </a>
              .
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  required
                  disabled={submitting}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={submitting}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  disabled={submitting}
                />
              </div>
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Sending…' : 'Send Message'}
              </Button>
              {status === 'success' && (
                <p className="text-sm text-muted-foreground">
                  Thanks — your message has been sent.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-destructive">
                  Something went wrong. Please try again or email me
                  directly.
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </FadeIn>
    </section>
  )
}
