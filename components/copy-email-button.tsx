'use client'

import { useEffect, useRef, useState } from 'react'
import { btnPrimary } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const show = (text: string) => {
    setMessage(text)
    setVisible(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setVisible(false), 2200)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      show('이메일 주소를 복사했어요')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = email
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      show(ok ? '이메일 주소를 복사했어요' : '복사가 지원되지 않아요')
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className={cn(btnPrimary, 'flex-auto md:flex-none')}>
        이메일 주소 복사
      </button>
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'pointer-events-none fixed bottom-7 left-1/2 z-80 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-2xl bg-foreground px-5 py-3 text-center text-sm font-semibold break-keep text-background transition-[opacity,translate] duration-250',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        )}
      >
        {message && (
          <>
            <span>{message}</span>
            <span className="whitespace-nowrap text-primary-foreground/80">{email}</span>
          </>
        )}
      </div>
    </>
  )
}
