import { Reveal } from '@/components/reveal'
import { profileFacts } from '@/lib/profile-data'
import { btnGhost, btnPrimary, cardBase, container } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-14 pb-18 md:pt-24 md:pb-28">
      <div className={cn(container, 'grid gap-8 lg:grid-cols-[1.4fr_1fr]')}>
        <Reveal className="flex min-w-0 flex-col justify-center gap-6">
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-3.5 py-2 text-sm font-bold text-accent-foreground">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
            데이터사이언스학과 3학년
          </span>
          <h1 id="hero-title" className="text-[clamp(30px,5.2vw,54px)] leading-tight font-extrabold tracking-tighter text-balance">
            데이터에서 가치를 발견하고 <span className="text-primary">AI로 새로운 가능성을 만드는</span> 최은혜입니다.
          </h1>
          <p className="max-w-130 text-[17px] text-pretty break-keep text-muted-foreground md:text-lg">
            서울여자대학교 데이터사이언스학과 3학년으로, 데이터 분석과 인공지능, 웹 서비스 개발에 관심을 가지고 공부하고 있습니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className={cn(btnPrimary, 'flex-auto md:flex-none')}>
              프로젝트 보기
            </a>
            <a href="#contact" className={cn(btnGhost, 'flex-auto md:flex-none')}>
              연락하기
            </a>
          </div>
        </Reveal>

        <Reveal
          as="aside"
          delay={80}
          aria-label="기본 프로필"
          className={cn(cardBase, 'flex min-w-0 flex-col gap-5 border-transparent bg-muted')}
        >
          <div
            aria-hidden="true"
            className="grid size-18 place-items-center rounded-[22px] bg-primary text-[28px] font-extrabold text-primary-foreground"
          >
            은
          </div>
          <dl className="flex flex-col">
            {profileFacts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 border-b py-3.5 first:pt-0 last:border-b-0 last:pb-0">
                <dt className="shrink-0 text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="text-right text-[15px] font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
