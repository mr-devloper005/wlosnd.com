import Link from 'next/link'
import { ArrowUpRight, Compass, SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'

type EmptyStateProps = {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

export function EmptyState({
  title = 'Nothing published here yet',
  description = 'Fresh posts land here as soon as they are ready. Check back shortly, or explore another lane in the meantime.',
  actionLabel = 'Back to home',
  actionHref = '/',
  className,
}: EmptyStateProps) {
  return (
    <section className={cn('relative overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-10 text-center sm:p-16', className)}>
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--slot4-warm-accent)]/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-16 -bottom-20 h-56 w-56 rounded-full bg-[var(--slot4-accent)]/8 blur-3xl" aria-hidden />
      <div className="relative">
        <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-warm-accent)]">
          <SearchX className="h-7 w-7" />
        </div>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Quiet moment</p>
        <h2 className="editable-display mt-3 text-3xl font-black tracking-tight text-[var(--slot4-accent)] sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--slot4-muted-text)]">{description}</p>
        <Link href={actionHref} className="mt-8 inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]">
          {actionLabel}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

export function TaskEmptyState({ taskLabel = 'posts', className }: { taskLabel?: string; className?: string }) {
  return (
    <EmptyState
      className={className}
      title={`No ${taskLabel} available yet`}
      description={`New ${taskLabel} will appear here as soon as they are published. The layout stays ready while the desk curates.`}
      actionLabel="Explore the site"
      actionHref="/"
    />
  )
}

export function ContactSuccessState({ className }: { className?: string }) {
  return (
    <section className={cn('relative overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-10 text-center sm:p-16', className)}>
      <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[var(--slot4-warm-accent)] text-[var(--slot4-warm-accent)]">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Received</p>
      <h2 className="editable-display mt-3 text-3xl font-black tracking-tight text-[var(--slot4-accent)] sm:text-4xl">Message received</h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--slot4-muted-text)]">
        Thanks for reaching out. Your message is with the right desk and someone will follow up shortly.
      </p>
      <Link href="/" className="mt-8 inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]">
        Return home
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </section>
  )
}
