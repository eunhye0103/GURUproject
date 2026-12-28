'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { navItems } from '@/lib/profile-data'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>(navItems[0].id)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.35
      let current: string = navItems[0].id
      for (const item of navItems) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= probe) current = item.id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navItems[navItems.length - 1].id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 h-17 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-270 items-center justify-between gap-4 px-5">
        <a
          href="#hero"
          aria-label="김하늘 홈으로 이동"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 rounded-sm text-lg font-extrabold tracking-tight"
        >
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          김하늘
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.25 rounded-sm border bg-background md:hidden"
        >
          <i className={cn('block h-0.5 w-4.5 rounded-full bg-foreground transition-transform', open && 'translate-y-1.75 rotate-45')} />
          <i className={cn('block h-0.5 w-4.5 rounded-full bg-foreground transition-opacity', open && 'opacity-0')} />
          <i className={cn('block h-0.5 w-4.5 rounded-full bg-foreground transition-transform', open && '-translate-y-1.75 -rotate-45')} />
        </button>

        <nav
          id="site-nav"
          aria-label="주요 메뉴"
          className={cn(
            'absolute inset-x-0 top-17 border-b bg-background px-5 pt-3 pb-5 md:static md:block md:border-0 md:bg-transparent md:p-0',
            open ? 'block' : 'hidden',
          )}
        >
          <ul className="flex flex-col gap-1 md:flex-row">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm px-4 py-3.5 text-base font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=true]:bg-accent aria-[current=true]:text-primary md:rounded-full md:px-3.5 md:py-2 md:text-[15px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
