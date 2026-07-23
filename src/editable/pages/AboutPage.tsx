import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Compass, Feather, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const valueIcons = [Compass, Feather, Sparkles]

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="min-h-screen">
        <section className="relative overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]">
          <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[var(--slot4-sand)]/12 blur-3xl" aria-hidden />
          <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pt-40">
            <nav className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
              <Link href="/" className="text-white/60 transition hover:text-white">Home</Link>
              <span className="opacity-40">/</span>
              <span>About</span>
            </nav>
            <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
              {pagesContent.about.badge}
            </p>
            <h1 className="editable-display mt-6 max-w-4xl text-balance text-[3rem] font-black leading-[0.92] tracking-[-0.045em] sm:text-6xl lg:text-[6.5rem]">
              {pagesContent.about.title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80">{pagesContent.about.description}</p>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-14">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Our story</p>
              <h2 className="editable-display mt-5 text-balance text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                A calmer way <span className="text-[var(--slot4-warm-accent)]">to explore</span>.
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-[var(--slot4-muted-text)]">
                {pagesContent.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]">
                  Talk to us <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/" className="inline-flex items-center gap-2 border-b border-[var(--slot4-accent)] pb-0.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]">
                  Back to home <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              {pagesContent.about.values.map((value, i) => {
                const Icon = valueIcons[i % valueIcons.length]
                return (
                  <div
                    key={value.title}
                    className="group relative overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-8 transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-warm-accent)] hover:shadow-[0_24px_60px_rgba(15,48,64,0.12)]"
                  >
                    <div className="pointer-events-none absolute -right-6 -top-6 text-[9rem] font-black leading-none tracking-tighter text-[var(--slot4-accent)]/[0.04] editable-display">
                      0{i + 1}
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-warm-accent)] transition group-hover:bg-[var(--slot4-warm-accent)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="editable-display mt-6 text-2xl font-black tracking-tight text-[var(--slot4-accent)]">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)]">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-10 px-5 py-20 text-center sm:px-8 lg:flex-row lg:px-14 lg:text-left">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Ready to explore</p>
              <h2 className="editable-display mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Dive into what {SITE_CONFIG.name} has to offer.
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]">
                Explore posts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border border-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] transition hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-on-accent)]">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
