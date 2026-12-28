'use client'

import { useEffect, useRef, useState, type ElementType, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type RevealProps<T extends ElementType> = {
  as?: T
  delay?: number
} & ComponentPropsWithoutRef<T>

export function Reveal<T extends ElementType = 'div'>({
  as,
  delay = 0,
  className,
  style,
  ...props
}: RevealProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    // Anchor jumps can skip past an element before the observer fires.
    const onHash = () => setVisible(true)
    window.addEventListener('hashchange', onHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-[opacity,translate] duration-600 ease-out',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        className,
      )}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    />
  )
}
