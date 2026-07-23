'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X, PlusCircle, LogIn, UserPlus, ChevronRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()

  const navItems = useMemo(
    () =>
      SITE_CONFIG.tasks
        .filter((task) => task.enabled && task.key !== 'profile')
        .map((task) => ({ label: task.label, href: task.route })),
    []
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="pointer-events-none sticky top-0 z-50">
      <div className={`pointer-events-auto px-4 pt-4 sm:px-8 sm:pt-6 transition-all duration-500 ${scrolled ? 'sm:pt-3' : ''}`}>
        <nav
          className={`mx-auto flex w-full max-w-[1400px] items-center gap-3 rounded-none border border-[var(--editable-hairline)] bg-[var(--editable-nav-bg)]/95 px-4 py-3 backdrop-blur-lg transition-all duration-500 sm:gap-6 sm:px-6 sm:py-4 ${
            scrolled ? 'shadow-[0_20px_60px_rgba(15,48,64,0.14)]' : 'shadow-[0_8px_28px_rgba(15,48,64,0.08)]'
          }`}
        >
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] transition-transform duration-500 group-hover:rotate-3 group-hover:border-[var(--slot4-warm-accent)]">
              <img
                src="/favicon.png?v=20260413"
                alt={SITE_CONFIG.name}
                className="h-9 w-9 object-contain"
              />
            </span>
            <span className="hidden leading-none md:flex md:items-center">
              <span className="editable-display text-xl font-black tracking-tight text-[var(--slot4-accent)]">
                {SITE_CONFIG.name}
              </span>
            </span>
          </Link>

          <div className="mx-auto hidden items-center gap-1 lg:flex">
            {navItems.slice(0, 5).map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition ${
                    active
                      ? 'text-[var(--slot4-accent)]'
                      : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-accent)]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-[2px] bg-[var(--slot4-warm-accent)] transition-transform duration-500 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    style={{ transformOrigin: 'left' }}
                  />
                </Link>
              )
            })}
            <Link
              href="/about"
              className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition ${
                pathname.startsWith('/about')
                  ? 'text-[var(--slot4-accent)]'
                  : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-accent)]'
              }`}
            >
              About
            </Link>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/search"
              className="hidden h-11 w-11 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-accent)] transition hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-on-accent)] md:inline-flex"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </Link>
            {session ? (
              <>
                <Link
                  href="/create"
                  className="hidden h-11 items-center gap-2 bg-[var(--slot4-accent)] px-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)] sm:inline-flex"
                >
                  <PlusCircle className="h-4 w-4" /> Publish
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="hidden h-11 items-center px-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-accent)] sm:inline-flex"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/contact"
                className="hidden h-11 items-center gap-2 bg-[var(--slot4-accent)] px-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)] sm:inline-flex"
              >
                Enquire <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-accent)] transition hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-on-accent)]"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {open ? (
        <div className="pointer-events-auto fixed inset-0 top-0 z-40 flex flex-col bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]">
          <div className="flex items-center justify-between px-6 py-6 sm:px-10">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 transition group-hover:border-[var(--slot4-sand)]">
                <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain" />
              </span>
              <span className="editable-display text-2xl font-black tracking-tight text-[var(--slot4-sand)]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-[var(--slot4-on-accent)] transition hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8 px-6 pb-16 sm:px-10">
            <form action="/search" className="flex items-center gap-3 border-b border-white/20 pb-3">
              <Search className="h-5 w-5 text-[var(--slot4-sand)]" />
              <input
                name="q"
                type="search"
                placeholder="Search the collection…"
                className="min-w-0 flex-1 bg-transparent text-lg font-medium text-[var(--slot4-on-accent)] outline-none placeholder:text-white/50"
              />
            </form>

            <nav className="grid gap-1">
              {[{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }].map((item, idx) => {
                const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center justify-between border-b border-white/10 py-5 transition ${
                      active ? 'text-[var(--slot4-sand)]' : 'text-[var(--slot4-on-accent)] hover:text-[var(--slot4-sand)]'
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.34em] text-white/40">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="editable-display text-3xl font-black tracking-tight sm:text-5xl">{item.label}</span>
                    </span>
                    <ChevronRight className="h-6 w-6 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </Link>
                )
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {session ? (
                <>
                  <Link href="/create" className="inline-flex items-center gap-2 bg-[var(--slot4-sand)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)] transition hover:bg-[var(--slot4-on-accent)]">
                    <PlusCircle className="h-4 w-4" /> Publish
                  </Link>
                  <button type="button" onClick={logout} className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.24em] transition hover:bg-white/10">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.24em] transition hover:bg-white/10">
                    <LogIn className="h-4 w-4" /> Login
                  </Link>
                  <Link href="/signup" className="inline-flex items-center gap-2 bg-[var(--slot4-sand)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)] transition hover:bg-[var(--slot4-on-accent)]">
                    <UserPlus className="h-4 w-4" /> Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
