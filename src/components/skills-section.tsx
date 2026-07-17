import { FadeIn } from '@/components/fade-in'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { skills } from '@/data/portfolio'

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-14 py-20">
      <FadeIn>
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight">
          Skills
        </h2>
      </FadeIn>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((skill, i) => (
          <FadeIn key={skill.name} delay={(i % 4) * 0.08}>
            <Card>
              <CardHeader>
                <skill.icon className="mb-2 size-6 text-foreground" />
                <CardTitle>{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{skill.description}</CardDescription>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
