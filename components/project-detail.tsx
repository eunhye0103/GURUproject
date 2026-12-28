import { ArrowRight, ArrowUp } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import type { Project } from '@/lib/profile-data'
import { btnGhost, btnPrimary, cardBase, pill } from '@/lib/styles'
import { cn } from '@/lib/utils'

const blockClass = 'min-w-0 rounded-md bg-muted p-5.5'
const blockTitle = 'mb-2 text-[15px] font-bold text-primary'
const blockText = 'text-[15px] leading-relaxed text-muted-foreground'

export function ProjectDetail({ project, next }: { project: Project; next?: Project }) {
  const titleId = `${project.id}-title`
  return (
    <Reveal
      as="article"
      id={project.id}
      aria-labelledby={titleId}
      className={cn(cardBase, 'min-w-0 md:p-10 target:border-primary target:ring-4 target:ring-accent')}
    >
      <div className="mb-7 flex flex-col gap-2.5">
        <span className={cn(pill, 'self-start')}>프로젝트 상세 · {project.pill}</span>
        <h3 id={titleId} className="text-[clamp(22px,3vw,28px)] font-bold tracking-tight text-balance">
          {project.title}
        </h3>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className={blockClass}>
          <h4 className={blockTitle}>프로젝트 개요</h4>
          <p className={blockText}>{project.overview}</p>
        </div>
        <div className={blockClass}>
          <h4 className={blockTitle}>분석 내용</h4>
          <ul className="flex flex-col gap-1.5">
            {project.analysis.map((m) => (
              <li key={m} className={cn(blockText, 'flex gap-2.5')}>
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {m}
              </li>
            ))}
          </ul>
        </div>
        <div className={blockClass}>
          <h4 className={blockTitle}>주요 기술</h4>
          <ul aria-label={`${project.title} 주요 기술`} className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border bg-background px-3 py-1.5 text-sm font-semibold break-keep text-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#projects" className={cn(btnGhost, 'min-h-11 px-4.5 text-sm')}>
          <ArrowUp aria-hidden="true" className="size-4" />
          프로젝트 목록으로
        </a>
        {next ? (
          <a href={`#${next.id}`} className={cn(btnGhost, 'min-h-11 px-4.5 text-sm')}>
            다음 프로젝트
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        ) : (
          <a href="#contact" className={cn(btnPrimary, 'min-h-11 px-4.5 text-sm')}>
            연락하기
          </a>
        )}
      </div>
    </Reveal>
  )
}
