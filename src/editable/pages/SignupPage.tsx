import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { SITE_CONFIG } from '@/lib/site-config'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
        <section className="flex items-center justify-center bg-[var(--slot4-page-bg)] px-6 py-24 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            <Link href="/" className="editable-display text-2xl font-black tracking-tight text-[var(--slot4-accent)] lg:hidden">{SITE_CONFIG.name}</Link>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)] lg:mt-0">
              {pagesContent.auth.signup.badge}
            </p>
            <h2 className="editable-display mt-4 text-4xl font-black tracking-tight text-[var(--slot4-accent)] sm:text-5xl">
              {pagesContent.auth.signup.formTitle}
            </h2>
            <div className="mt-10 border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-8 shadow-[0_20px_60px_rgba(15,48,64,0.08)]">
              <EditableLocalSignupForm />
              <p className="mt-6 border-t border-[var(--editable-hairline)] pt-6 text-sm text-[var(--slot4-muted-text)]">
                Already have an account?{' '}
                <Link href="/login" className="font-bold uppercase tracking-[0.14em] text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]">
                  {pagesContent.auth.signup.loginCta}
                </Link>
              </p>
            </div>
          </div>
        </section>
        <section className="relative hidden overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)] lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[var(--slot4-warm-accent)]/12 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[var(--slot4-sand)]/10 blur-3xl" aria-hidden />
          <div className="relative px-14 pt-32">
            <Link href="/" className="editable-display text-3xl font-black tracking-tight text-[var(--slot4-sand)]">{SITE_CONFIG.name}</Link>
          </div>
          <div className="relative px-14 pb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">Join the desk</p>
            <h1 className="editable-display mt-6 text-balance text-[3.5rem] font-black leading-[0.94] tracking-[-0.045em]">
              Start <span className="text-[var(--slot4-sand)]">publishing</span>.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-white/75">{pagesContent.auth.signup.description}</p>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
