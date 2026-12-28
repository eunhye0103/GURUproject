import { ArrowRight, Mail } from 'lucide-react'
import { CopyEmailButton } from '@/components/copy-email-button'
import { Reveal } from '@/components/reveal'
import { EMAIL } from '@/lib/profile-data'
import { btnGhost, cardBase, cardHover, container, eyebrow, lead, sectionTitle } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-18 md:py-28">
      <div className={cn(container, 'grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]')}>
        <Reveal className="min-w-0">
          <p className={eyebrow}>Contact</p>
          <h2 id="contact-title" className={sectionTitle}>
            커피챗, 프로젝트 이야기 언제든 환영합니다
          </h2>
          <p className={lead}>동아리 선배님의 조언이나 실무자분들의 피드백을 기다리고 있습니다.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CopyEmailButton email={EMAIL} />
            <a href="#hero" className={cn(btnGhost, 'flex-auto md:flex-none')}>
              맨 위로
            </a>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">※ 개인정보 보호를 위해 실제 전화번호와 개인 이메일은 공개하지 않습니다.</p>
        </Reveal>

        <Reveal delay={80} className="flex min-w-0 flex-col gap-3.5">
          <p role="note" className="flex items-start gap-3 rounded-md bg-accent px-5 py-4.5 text-sm text-accent-foreground">
            <strong className="shrink-0">실습용</strong>
            <span>아래 이메일은 실습용 예시 주소입니다. 메일 앱은 열리지만 실제로 전달되지는 않습니다.</span>
          </p>
          <a href={`mailto:${EMAIL}`} className={cn(cardBase, cardHover, 'group flex items-center gap-4 px-5.5 py-5 md:px-5.5 md:py-5')}>
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-accent text-primary">
              <Mail className="size-6" />
            </span>
            <span className="min-w-0">
              <strong className="block">이메일 보내기 (실습용)</strong>
              <small className="block text-sm break-all text-muted-foreground">{EMAIL}</small>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="ml-auto size-4 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-1 group-hover:text-primary"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
