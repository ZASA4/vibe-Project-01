import { useState } from 'react'
import { Award } from 'lucide-react'

import { FadeIn } from '@/components/fade-in'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { certificates, type Certificate } from '@/data/portfolio'

function CertificatePreview({ certificate }: { certificate: Certificate }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (certificate.imageUrl && !imageFailed) {
    return (
      <AspectRatio ratio={4 / 3} className="rounded-lg bg-muted">
        <img
          src={certificate.imageUrl}
          alt={certificate.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="size-full rounded-lg object-cover"
        />
      </AspectRatio>
    )
  }
  return (
    <AspectRatio
      ratio={4 / 3}
      className="flex items-center justify-center rounded-lg bg-muted"
    >
      <Award className="size-8 text-muted-foreground" />
    </AspectRatio>
  )
}

export function CertificatesSection() {
  return (
    <section id="certificates" className="scroll-mt-14 py-20">
      <FadeIn>
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight">
          Certificates
        </h2>
      </FadeIn>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate, i) => (
          <FadeIn key={certificate.id} delay={(i % 3) * 0.08}>
            <Dialog>
              <DialogTrigger
                render={
                  <Card className="h-full cursor-pointer text-left transition-shadow hover:shadow-md" />
                }
                nativeButton={false}
              >
                <CardHeader>
                  <CertificatePreview certificate={certificate} />
                  <CardTitle className="mt-2">{certificate.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {certificate.issuer}
                  </p>
                  <Badge variant="outline" className="mt-2">
                    {certificate.date}
                  </Badge>
                </CardContent>
              </DialogTrigger>
              <DialogContent>
                <CertificatePreview certificate={certificate} />
                <DialogHeader>
                  <DialogTitle>{certificate.title}</DialogTitle>
                  <DialogDescription>
                    {certificate.issuer} &middot; {certificate.date}
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                  {certificate.description}
                </p>
              </DialogContent>
            </Dialog>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
