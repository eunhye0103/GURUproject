import { ArrowDown } from 'lucide-react'
import { ProjectDetail } from '@/components/project-detail'
import { Reveal } from '@/components/reveal'
import { projects } from '@/lib/profile-data'
import { cardBase, cardHover, container, eyebrow, lead, pill, sectionTitle } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-muted py-18 md:py-28">
      <div className={container}>
        <Reveal className="mb-12">
          <p className={eyebrow}>Projects</p>
          <h2 id="projects-title" className={sectionTitle}>
            데이터로 질문하고 답을 찾은 프로젝트
          </h2>
          <p className={lead}>카드를 누르면 각 프로젝트의 상세 설명으로 이동합니다.</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              as="a"
              key={project.id}
              href={`#${project.id}`}
              delay={i * 80}
              aria-describedby={`${project.id}-summary`}
              className={cn(cardBase, cardHover, 'group flex min-w-0 flex-col gap-4 md:p-9')}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm text-muted-foreground">
                <span className={pill}>{project.pill}</span>
                <span>{project.meta}</span>
              </div>
              <h3 className="text-[21px] font-bold tracking-tight text-balance md:text-2xl">{project.title}</h3>
              <div id={`${project.id}-summary`} className="flex flex-col gap-1.5 text-[15px] leading-relaxed text-muted-foreground">
                <p>{project.summary[0]}</p>
                <p>{project.summary[1]}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-bold text-primary">
                상세 설명 보기
                <ArrowDown aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5" />
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 md:mt-18">
          {projects.map((project, i) => (
            <ProjectDetail key={project.id} project={project} next={projects[i + 1]} />
          ))}
        </div>
      </div>
    </section>
  )
}
