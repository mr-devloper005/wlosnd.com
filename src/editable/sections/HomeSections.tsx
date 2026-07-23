import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Award, Compass, Search, ShieldCheck, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import {
  CompactPostCard, EditorialFeatureCard, EditorialListCard, HorizontalPostCard,
  ImageFirstCard, getEditablePostImage, postHref,
} from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14'

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function firstImageOf(posts: SitePost[]) {
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (img && !img.includes('placeholder')) return img
  }
  return ''
}

/* ============================== HERO BANNER ============================== */
export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroImage = firstImageOf(pool)
  const heroWord = (pagesContent.home.hero.title?.[1] || 'Live Boldly').toString()
  const heroLine1 = (pagesContent.home.hero.title?.[0] || 'A curated home').toString()
  const badge = pagesContent.home.hero.badge || 'Latest curation'
  const description = pagesContent.home.hero.description || 'Your boutique directory of stories, offers, and profiles worth discovering.'

  return (
    <section className="relative overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]">
      <div className="absolute inset-0">
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover opacity-70"
            fetchPriority="high"
          />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(140deg,#0F3040_0%,#0B2532_60%,#1a3d51_100%)]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,37,50,0.55)_0%,rgba(11,37,50,0.35)_45%,rgba(11,37,50,0.92)_100%)]" />
      </div>

      <div className={`relative flex min-h-[92vh] flex-col justify-end pb-16 pt-32 sm:pb-24 sm:pt-40 ${container}`}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 border border-white/40 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--slot4-sand)] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> {badge}
          </span>
          <span className="h-px w-16 bg-[var(--slot4-sand)]/60" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/60">
            Boutique · Independent · {SITE_CONFIG.name}
          </span>
        </div>

        <h1 className="editable-display mt-8 text-balance text-[3.5rem] font-black leading-[0.86] tracking-[-0.045em] sm:text-[6rem] lg:text-[8.5rem]">
          <span className="block text-white/95">{heroLine1}</span>
          <span className="mt-2 block text-[var(--slot4-sand)]">{heroWord}.</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="max-w-xl text-lg leading-8 text-white/85">{description}</p>
            <form action="/search" className="mt-8 flex w-full max-w-xl overflow-hidden border border-white/25 bg-white/5 backdrop-blur-sm">
              <div className="flex flex-1 items-center gap-3 px-5">
                <Search className="h-5 w-5 shrink-0 text-[var(--slot4-sand)]" />
                <input
                  name="q"
                  placeholder="Search posts, offers, profiles…"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/50"
                />
              </div>
              <button className="shrink-0 bg-[var(--slot4-sand)] px-8 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)] transition hover:bg-white">
                Search
              </button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={primaryRoute}
                className="inline-flex items-center gap-2 bg-[var(--slot4-sand)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)] transition hover:bg-white"
              >
                Browse {taskLabel(primaryTask).toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition hover:bg-white/10"
              >
                Our story
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-white sm:gap-6">
            <StatBlock label="Posts" value={String(pool.length || 12) + '+'} />
            <StatBlock label="Sections" value={String(SITE_CONFIG.tasks.filter((t) => t.enabled).length || 2)} />
            <StatBlock label="Curation" value="Daily" />
          </div>
        </div>
      </div>

      {/* Marquee band */}
      <div className="relative overflow-hidden border-y border-white/10 bg-black/30 py-4">
        <div className="editable-marquee-track flex w-max items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 2 }).flatMap((_, dup) =>
            ['Curated Weekly', 'Boutique Directory', 'Independent Editorial', 'Handpicked Offers', 'Verified Profiles', 'Made for Discovery'].map((word, i) => (
              <span key={`${dup}-${i}`} className="flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.42em] text-white/70">
                <span>{word}</span>
                <span className="text-[var(--slot4-sand)]">◆</span>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-white/15 bg-white/[0.04] px-4 py-5 backdrop-blur-sm">
      <p className="editable-display text-2xl font-black leading-none tracking-tight text-[var(--slot4-sand)] sm:text-3xl">{value}</p>
      <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.32em] text-white/70">{label}</p>
    </div>
  )
}

/* ==================== STORY RAIL — "At [Site]" intro + why ================== */
export function EditableStoryRail({ primaryTask: _primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  return (
    <>
      {/* Intro block modeled on "At Brown's, yachting isn't just what we do..." */}
      <section className="bg-[var(--slot4-page-bg)]">
        <div className={`${container} grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-start`}>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
              About {SITE_CONFIG.name}
            </p>
            <h2 className="editable-display mt-6 text-balance text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              At <span className="text-[var(--slot4-warm-accent)]">{SITE_CONFIG.name}</span>, discovery isn&apos;t just what we do, it&apos;s who we are.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--slot4-muted-text)]">
              With a passion for careful curation, we help visitors find more than a listing — we help them find what they&apos;re actually looking for. Whether you&apos;re browsing, publishing, or reaching out, we make every moment worth staying for.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href={primaryRoute} className="inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]">
                Explore posts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]">
                <span className="border-b border-[var(--slot4-accent)] pb-0.5">Reach the desk</span> <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <StaggeredCollage posts={dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* Why section — 3 pillars, deep teal background */}
      <section className="relative overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]">
        <div className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 opacity-[0.06] sm:block">
          <div className="editable-rotate-badge editable-display text-[16rem] font-black leading-none tracking-tighter">
            ◆
          </div>
        </div>
        <div className={`${container} relative py-24 sm:py-32`}>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">Why {SITE_CONFIG.name}</p>
              <h2 className="editable-display mt-6 text-balance text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                Why {SITE_CONFIG.name} <span className="text-[var(--slot4-sand)]">stands apart</span>.
              </h2>
            </div>
            <div className="grid gap-0 divide-y divide-white/10 border-y border-white/10">
              <Pillar
                icon={Award}
                title="Expert Guidance, Every Step"
                body="With a small but focused team, we bring careful judgment, editorial care, and a hands-on approach to every post you find here."
              />
              <Pillar
                icon={Compass}
                title="Small Team, Big Energy"
                body="One goal drives everything: making your discovery experience feel personal, purposeful, and worth the visit."
              />
              <Pillar
                icon={ShieldCheck}
                title="Seamless, Transparent Flow"
                body="From first click to final action, we prioritize clarity, integrity, and a browsing rhythm that respects your time."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Pillar({ icon: Icon, title, body }: { icon: typeof Award; title: string; body: string }) {
  return (
    <div className="group flex gap-6 py-8 transition hover:bg-white/[0.03]">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/20 text-[var(--slot4-sand)] transition group-hover:border-[var(--slot4-sand)] group-hover:bg-[var(--slot4-sand)] group-hover:text-[var(--slot4-deep-bg)]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="editable-display text-2xl font-black leading-tight tracking-tight text-white">
          <span className="mr-3 inline-block h-2 w-2 translate-y-[-4px] bg-[var(--slot4-sand)]" aria-hidden />
          {title}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-white/70">{body}</p>
      </div>
    </div>
  )
}

function StaggeredCollage({ posts }: { posts: SitePost[] }) {
  const [a, b, c] = posts
  return (
    <div className="relative mx-auto grid h-[560px] w-full max-w-md grid-cols-6 grid-rows-6 gap-3">
      {a ? (
        <div className="col-span-4 col-start-3 row-span-3 row-start-1 overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-media-bg)]">
          <img src={getEditablePostImage(a)} alt="" className="h-full w-full object-cover" />
        </div>
      ) : null}
      {b ? (
        <div className="col-span-3 col-start-1 row-span-3 row-start-3 overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-media-bg)]">
          <img src={getEditablePostImage(b)} alt="" className="h-full w-full object-cover" />
        </div>
      ) : null}
      {c ? (
        <div className="col-span-3 col-start-4 row-span-3 row-start-4 overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-media-bg)]">
          <img src={getEditablePostImage(c)} alt="" className="h-full w-full object-cover" />
        </div>
      ) : null}
      {!a && !b && !c ? (
        <div className="col-span-6 row-span-6 flex items-center justify-center border border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] text-sm text-[var(--slot4-muted-text)]">
          Fresh imagery arrives soon
        </div>
      ) : null}
    </div>
  )
}

/* ==================== MAGAZINE SPLIT — Featured + Grid ==================== */
export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)])
  if (!pool.length) return null

  const feature = pool[0]
  const compactGrid = pool.slice(1, 5)
  const railItems = pool.slice(5, 11)

  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-24 sm:py-28`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
              {taskLabel(primaryTask)} for you
            </p>
            <h2 className="editable-display mt-4 text-balance text-4xl font-black leading-tight tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Fresh in the collection.
            </h2>
          </div>
          <Link
            href={primaryRoute}
            className="inline-flex items-center gap-2 self-start bg-[var(--slot4-accent)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)] sm:self-end"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <EditorialFeatureCard post={feature} href={postHref(primaryTask, feature, primaryRoute)} label="Featured pick" />
          <div className="grid gap-6 sm:grid-cols-2">
            {compactGrid.map((post) => (
              <CompactPostCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
            ))}
          </div>
        </div>

        {railItems.length ? (
          <div className="mt-16">
            <div className="mb-6 flex items-end justify-between">
              <h3 className="editable-display text-2xl font-black tracking-tight sm:text-3xl">
                More to browse
              </h3>
              <Link href={primaryRoute} className="text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-warm-accent)] hover:text-[var(--slot4-accent)]">
                Full collection →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {railItems.slice(0, 6).map((post) => (
                <HorizontalPostCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

/* ==================== TIME COLLECTIONS — editorial rows ==================== */
export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 6), href: primaryRoute },
          { key: 'browse', posts: posts.slice(6, 12), href: primaryRoute },
          { key: 'index', posts: posts.slice(12, 18), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, index) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More from the desk' }
        const isDark = index % 2 === 1

        // Alternate layouts per row for visual variety
        if (index % 3 === 0) return <EditorialListRow key={section.key} section={section} copy={copy} primaryTask={primaryTask} primaryRoute={primaryRoute} />
        if (index % 3 === 1) return <ImageMosaicRow key={section.key} section={section} copy={copy} primaryTask={primaryTask} primaryRoute={primaryRoute} isDark={isDark} />
        return <HorizontalStripRow key={section.key} section={section} copy={copy} primaryTask={primaryTask} primaryRoute={primaryRoute} />
      })}
    </>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'This week', title: 'Freshly landed' },
  browse: { eyebrow: 'Trending', title: 'Warming up this month' },
  index: { eyebrow: 'Evergreen', title: 'From the archive' },
}

type RowProps = {
  section: Pick<HomeTimeSection, 'key' | 'posts' | 'href'>
  copy: { eyebrow: string; title: string }
  primaryTask: TaskKey
  primaryRoute: string
  isDark?: boolean
}

function EditorialListRow({ section, copy, primaryTask, primaryRoute }: RowProps) {
  const items = section.posts.slice(0, 5)
  return (
    <section className="bg-[var(--slot4-panel-bg)]">
      <div className={`${container} grid gap-14 py-24 lg:grid-cols-[0.5fr_1fr] lg:items-start`}>
        <div className="lg:sticky lg:top-32">
          <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
            {copy.eyebrow}
          </p>
          <h2 className="editable-display mt-5 text-balance text-4xl font-black leading-tight tracking-[-0.03em] sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--slot4-muted-text)]">
            A hand-picked reading list from the desk. Slower to publish, longer to keep.
          </p>
          <Link href={section.href || primaryRoute} className="mt-7 inline-flex items-center gap-2 border-b border-[var(--slot4-accent)] pb-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] transition hover:border-[var(--slot4-warm-accent)] hover:text-[var(--slot4-warm-accent)]">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="border-t border-[var(--editable-hairline)]">
          {items.map((post, i) => (
            <EditorialListCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ImageMosaicRow({ section, copy, primaryTask, primaryRoute, isDark }: RowProps) {
  const items = section.posts.slice(0, 4)
  return (
    <section className={isDark ? 'bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]' : 'bg-[var(--slot4-page-bg)]'}>
      <div className={`${container} py-24`}>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`text-[11px] font-bold uppercase tracking-[0.34em] ${isDark ? 'text-[var(--slot4-sand)]' : 'text-[var(--slot4-warm-accent)]'}`}>
              {copy.eyebrow}
            </p>
            <h2 className="editable-display mt-4 text-balance text-4xl font-black leading-tight tracking-[-0.03em] sm:text-5xl">
              {copy.title}
            </h2>
          </div>
          <Link href={section.href || primaryRoute} className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] ${isDark ? 'text-[var(--slot4-sand)] hover:text-white' : 'text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]'}`}>
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((post) => (
            <ImageFirstCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function HorizontalStripRow({ section, copy, primaryTask, primaryRoute }: RowProps) {
  const items = section.posts.slice(0, 6)
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-24`}>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
              {copy.eyebrow}
            </p>
            <h2 className="editable-display mt-4 text-balance text-4xl font-black leading-tight tracking-[-0.03em] sm:text-5xl">
              {copy.title}
            </h2>
          </div>
          <Link href={section.href || primaryRoute} className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]">
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((post, i) => (
            <HorizontalPostCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==================== SELL / PUBLISH CTA — "Sell your yacht" style ==================== */
export function EditableHomeCta() {
  return (
    <section className="bg-[var(--slot4-panel-bg)]">
      <div className={`${container} grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:items-center`}>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
            Publish with us
          </p>
          <h2 className="editable-display mt-6 text-balance text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Share your listing faster &amp; smarter with{' '}
            <span className="text-[var(--slot4-warm-accent)]">{SITE_CONFIG.name}</span>.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--slot4-muted-text)]">
            Getting seen takes more than being online. It takes exposure, standout presentation, and a rhythm that gets results.
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-[var(--slot4-muted-text)]">
            We blend editorial attention, quiet promotion, and a curated audience to connect your post with the readers who actually want to see it.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)]"
            >
              Publish now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] hover:text-[var(--slot4-warm-accent)]">
              <span className="border-b border-[var(--slot4-accent)] pb-0.5">Talk to the desk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="relative order-first lg:order-last">
          <div className="absolute -right-3 -top-3 h-full w-full border border-[var(--slot4-warm-accent)]" aria-hidden />
          <div
            className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--slot4-deep-bg)]"
            style={{
              backgroundImage:
                'radial-gradient(60% 40% at 30% 20%, rgba(217,155,127,0.28), transparent 60%), radial-gradient(60% 60% at 80% 90%, rgba(165,111,99,0.35), transparent 65%), linear-gradient(140deg, #0F3040 0%, #071822 100%)',
            }}
          >
            <div className="absolute inset-0 opacity-40" style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(217,155,127,0.06) 0px, rgba(217,155,127,0.06) 1px, transparent 1px, transparent 14px)',
            }} aria-hidden />
            <div className="editable-rotate-badge absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[var(--slot4-warm-accent)]/40" aria-hidden>
              <span className="absolute inset-0 flex items-center justify-center text-[24rem] leading-none text-[var(--slot4-sand)]/10 editable-display">◆</span>
            </div>
            <div className="absolute inset-x-8 top-8 text-[var(--slot4-sand)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.34em]">Chapter 01</p>
              <p className="mt-3 editable-display text-xl font-black leading-none tracking-tight text-[var(--slot4-page-text)]">
                Publishing rhythm
              </p>
            </div>
            <div className="absolute bottom-8 left-8 right-8 text-[var(--slot4-page-text)]">
              <span className="inline-flex h-1 w-16 bg-[var(--slot4-sand)]" aria-hidden />
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
                The {SITE_CONFIG.name} way
              </p>
              <p className="editable-display mt-3 text-3xl font-black leading-tight tracking-tight">
                Careful curation, quiet reach.
              </p>
              <p className="mt-4 text-sm leading-6 text-[var(--slot4-muted-text)]">
                No noise, no bloat — just readers who came here to find something.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
