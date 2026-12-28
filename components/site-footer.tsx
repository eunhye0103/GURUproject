import { ArrowUp } from 'lucide-react'
import { container } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  return (
    <footer className="border-t py-8 text-sm text-muted-foreground">
      <div className={cn(container, 'flex flex-wrap items-center justify-between gap-4')}>
        <span>© 2026 김하늘 (가상 인물)</span>
        <a href="#hero" className="inline-flex items-center gap-1 rounded-sm font-semibold hover:text-primary">
          <ArrowUp aria-hidden="true" className="size-4" />맨 위로
        </a>
      </div>
    </footer>
  )
}
