import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { InterestsSection } from '@/components/interests-section'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-4 z-100 rounded-sm bg-foreground px-4 py-2.5 text-background focus:top-3"
      >
        본문으로 건너뛰기
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <InterestsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
