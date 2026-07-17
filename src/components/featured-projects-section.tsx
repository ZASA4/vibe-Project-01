import { FadeIn } from '@/components/fade-in'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { projects, type Project } from '@/data/portfolio'

const statusLabel: Record<Project['status'], string> = {
  'in-progress': 'In Progress',
  planned: 'Planned',
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <project.icon className="mb-2 size-6 text-foreground" />
        <CardTitle className="flex items-center justify-between gap-2">
          {project.name}
          <Badge
            variant={project.status === 'in-progress' ? 'default' : 'outline'}
          >
            {statusLabel[project.status]}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{project.description}</p>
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
