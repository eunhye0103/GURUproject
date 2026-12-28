import { BrainCircuit, ChartLine, MonitorSmartphone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { interests, type InterestIcon } from '@/lib/profile-data'
import { cardBase, cardHover, container, eyebrow, lead, sectionTitle } from '@/lib/styles'
import { cn } from '@/lib/utils'

const icons: Record<InterestIcon, typeof ChartLine> = {
  chart: ChartLine,
  ai: BrainCircuit,
  web: MonitorSmartphone,
}

export function InterestsSection() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="py-18 md:py-28">
      <div className={container}>
        <Reveal className="mb-12">
          <p className={eyebrow}>Interests</p>
          <h2 id="interests-title" className={sectionTitle}>
            요즘 가장 몰입하고 있는 세 가지
          </h2>
          <p className={lead}>문제를 발견하고, 해결하고, 사람들에게 전달하는 흐름으로 이어지는 관심 분야입니다.</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {interests.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <Reveal as="article" key={item.title} delay={i * 80} className={cn(cardBase, cardHover, 'min-w-0')}>
                <div aria-hidden="true" className="mb-6 grid size-12 place-items-center rounded-[14px] bg-accent text-primary">
                  <Icon className="size-6" />
                </div>
                <h3 className="mb-2.5 text-xl font-bold tracking-tight text-balance">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
