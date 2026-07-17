import { FadeIn } from '@/components/fade-in'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { projects, type Project } from '@/data/portfolio'

const statusLabel: Record<Project['status'], string> = {
  live: 'Live',
  'coming-soon': 'Coming Soon',
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <project.icon className="mb-2 size-6 text-foreground" />
        <CardTitle className="flex items-center justify-between gap-2">
          {project.name}
          <Badge variant={project.status === 'live' ? 'default' : 'outline'}>
            {statusLabel[project.status]}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <p className="text-sm text-muted-foreground">{project.description}</p>
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline" size="sm" />}
            className="mt-4 self-start"
          >
            Details
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {project.name}
                <Badge
                  variant={project.status === 'live' ? 'default' : 'outline'}
                >
                  {statusLabel[project.status]}
                </Badge>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {project.details.map((paragraph) => (
                <p key={paragraph} className="text-sm text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

export function FeaturedProjectsSection() {
  const [flagship, ...rest] = projects

  return (
    <section id="projects" className="scroll-mt-14 py-20">
      <FadeIn>
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight">
          Featured Projects
        </h2>
      </FadeIn>
      <div className="grid gap-4 sm:grid-cols-3 sm:grid-rows-2">
        <FadeIn className="sm:row-span-2">
          <ProjectCard project={flagship} />
        </FadeIn>
        {rest.map((project, i) => (
          <FadeIn key={project.id} delay={(i + 1) * 0.08}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
