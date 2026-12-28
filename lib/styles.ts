export const btnBase =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent px-5.5 text-[15px] font-bold transition-[background-color,border-color,scale] active:scale-97'

export const btnPrimary = `${btnBase} bg-primary text-primary-foreground hover:bg-primary-hover`

export const btnGhost = `${btnBase} border-border bg-background text-foreground hover:border-foreground`

export const cardBase =
  'rounded-lg border bg-card p-6 text-card-foreground transition-[translate,box-shadow,border-color] duration-250 md:p-8'

export const cardHover =
  'hover:-translate-y-1 hover:border-primary-border hover:shadow-[0_18px_40px_-24px_rgba(242,107,29,0.45)]'

export const pill = 'rounded-full bg-accent px-3 py-1 text-[13px] font-bold text-primary'

export const eyebrow = 'mb-3 text-sm font-bold tracking-widest text-primary uppercase'

export const sectionTitle = 'text-[clamp(26px,4vw,38px)] leading-tight font-extrabold tracking-tight text-balance'

export const lead = 'mt-3.5 max-w-140 text-pretty text-muted-foreground'

export const container = 'mx-auto w-full max-w-270 px-5'
