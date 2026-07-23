'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="relative overflow-hidden bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[var(--slot4-warm-accent)]/8 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[var(--slot4-sand)]/6 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 lg:px-14">
        <div className="grid gap-14 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center border border-white/20 bg-white/5 transition group-hover:border-[var(--slot4-sand)]">
                <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-9 w-9 object-contain" />
              </span>
              <span className="editable-display text-2xl font-black tracking-tight">{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              {globalContent.footer?.description || SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.36em] text-[var(--slot4-sand)]">Discover</h3>
            <ul className="mt-6 grid gap-3">
              {taskLinks.map((task) => (
                <li key={task.key}>
                  <Link
                    href={task.route}
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]"
                  >
                    {task.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/search" className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                  Search <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.36em] text-[var(--slot4-sand)]">Company</h3>
            <ul className="mt-6 grid gap-3">
              {[['About', '/about'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              {session ? (
                <>
                  <li>
                    <Link href="/create" className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                      Publish <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                  <li>
                    <button type="button" onClick={logout} className="text-left text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/login" className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                      Login <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup" className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition hover:text-[var(--slot4-sand)]">
                      Sign up <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.36em] text-[var(--slot4-sand)]">Stay in the loop</h3>
            <p className="mt-6 text-sm leading-7 text-white/70">
              Fresh curated posts and quiet essentials — delivered as they land.
            </p>
            <form action="/contact" className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                name="email"
                placeholder="Your email"
                className="w-full border border-white/25 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[var(--slot4-sand)]"
              />
              <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[var(--slot4-sand)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)] transition hover:bg-white">
                Subscribe <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="editable-display select-none overflow-hidden py-8 text-[clamp(4rem,14vw,14rem)] font-black leading-none tracking-[-0.06em] text-white/[0.05]">
          <span aria-hidden>{SITE_CONFIG.name.toUpperCase()}</span>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs uppercase tracking-[0.28em] text-white/50 sm:flex-row">
          <span>© {year} {SITE_CONFIG.name}. All rights reserved.</span>
          <span>Boutique · Editorial · Independent</span>
        </div>
      </div>
    </footer>
  )
}
