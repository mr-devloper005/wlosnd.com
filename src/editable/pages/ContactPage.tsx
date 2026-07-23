'use client'

import Link from 'next/link'
import { Building2, FileText, Image as ImageIcon, Mail, MapPin, Phone, Sparkles, Bookmark, ArrowUpRight } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { getFactoryState } from '@/design/factory/get-factory-state'
import { getProductKind } from '@/design/factory/get-product-kind'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

function getLanes(kind: ReturnType<typeof getProductKind>) {
  if (kind === 'directory') {
    return [
      { icon: Building2, title: 'Business onboarding', body: 'Add listings, verify operational details, and bring your business surface live quickly.' },
      { icon: Phone, title: 'Partnership support', body: 'Talk through bulk publishing, local growth, and operational setup questions.' },
      { icon: MapPin, title: 'Coverage requests', body: 'Need a new geography or category lane? We can shape the directory around it.' },
    ]
  }
  if (kind === 'editorial') {
    return [
      { icon: FileText, title: 'Editorial submissions', body: 'Pitch essays, columns, and long-form ideas that fit the publication.' },
      { icon: Mail, title: 'Newsletter partnerships', body: 'Coordinate sponsorships, collaborations, and issue-level campaigns.' },
      { icon: Sparkles, title: 'Contributor support', body: 'Get help with voice, formatting, and publication workflow questions.' },
    ]
  }
  if (kind === 'visual') {
    return [
      { icon: ImageIcon, title: 'Creator collaborations', body: 'Discuss gallery launches, creator features, and visual campaigns.' },
      { icon: Sparkles, title: 'Licensing and use', body: 'Reach out about usage rights, commercial requests, and visual partnerships.' },
      { icon: Mail, title: 'Media kits', body: 'Request creator decks, editorial support, or visual feature placement.' },
    ]
  }
  return [
    { icon: Bookmark, title: 'Collection submissions', body: 'Suggest resources, boards, and links that deserve a place in the library.' },
    { icon: Mail, title: 'Resource partnerships', body: 'Coordinate curation projects, reference pages, and link programs.' },
    { icon: Sparkles, title: 'Curator support', body: 'Need help organizing shelves, collections, or profile-connected boards?' },
  ]
}

export default function ContactPage() {
  const { recipe } = getFactoryState()
  const productKind = getProductKind(recipe)
  const lanes = getLanes(productKind)

  return (
    <EditableSiteShell>
      <main className="min-h-screen">
        <section className="relative overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]">
          <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[var(--slot4-warm-accent)]/12 blur-3xl" aria-hidden />
          <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pt-40">
            <nav className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
              <Link href="/" className="text-white/60 transition hover:text-white">Home</Link>
              <span className="opacity-40">/</span>
              <span>Contact</span>
            </nav>
            <div className="mt-8 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
                  {pagesContent.contact.eyebrow}
                </p>
                <h1 className="editable-display mt-6 text-balance text-[3rem] font-black leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-[5.5rem]">
                  Let&apos;s talk. <span className="text-[var(--slot4-sand)]">Really.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                  {pagesContent.contact.description}
                </p>
              </div>
              <div className="grid gap-3 text-sm">
                <div className="border border-white/15 bg-white/[0.04] p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">Reach us</p>
                  <p className="mt-3 flex items-center gap-2 text-white/90"><Mail className="h-4 w-4 text-[var(--slot4-sand)]" /> hello@example.com</p>
                  <p className="mt-2 flex items-center gap-2 text-white/90"><Phone className="h-4 w-4 text-[var(--slot4-sand)]" /> Available every weekday</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-14">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Ways in</p>
              <h2 className="editable-display mt-4 text-4xl font-black tracking-tight sm:text-5xl">Pick a lane.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[var(--slot4-muted-text)]">
                Every request lands with the right person on the desk. Tell us what you&apos;re trying to do — we&apos;ll route it.
              </p>
              <div className="mt-10 divide-y divide-[var(--editable-hairline)] border-y border-[var(--editable-hairline)]">
                {lanes.map((lane) => (
                  <div key={lane.title} className="group flex items-start gap-5 py-6 transition hover:pl-2">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-warm-accent)] transition group-hover:bg-[var(--slot4-warm-accent)] group-hover:text-white">
                      <lane.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="editable-display text-xl font-black leading-tight tracking-tight">{lane.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                    </div>
                    <ArrowUpRight className="ml-auto mt-1 h-5 w-5 shrink-0 text-[var(--slot4-warm-accent)] opacity-0 transition group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-8 shadow-[0_20px_60px_rgba(15,48,64,0.08)] sm:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">Send a message</p>
              <h2 className="editable-display mt-4 text-3xl font-black tracking-tight">{pagesContent.contact.formTitle}</h2>
              <div className="mt-8">
                <EditableContactLeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
