import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Filter, Search, SearchX } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed } from '@/lib/site-connector'
import { fetchHomeTaskFeed, getPostTaskKey } from '@/lib/task-data'
import { getMockPostsForTask } from '@/lib/mock-posts'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { toPlainText } from '@/editable/cards/PostCards'
import { pagesContent } from '@/editable/content/pages.content'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')
const compactText = (value: unknown) =>
  typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim().toLowerCase() : ''
const getContent = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const getImage = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media) ? post.media.find((item) => typeof item?.url === 'string')?.url : ''
  const images = Array.isArray(content.images)
    ? (content.images.find((item) => typeof item === 'string') as string | undefined)
    : ''
  return media || compactRaw(content.featuredImage) || compactRaw(content.image) || compactRaw(content.thumbnail) || images || ''
}
const compactRaw = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const summaryOf = (post: SitePost) => {
  const content = getContent(post)
  return toPlainText(
    (typeof post.summary === 'string' && post.summary) ||
      compactRaw(content.description) ||
      compactRaw(content.excerpt) ||
      compactRaw(content.body) ||
      '',
  )
}

const matches = (post: SitePost, query: string, category: string, task: string) => {
  const content = getContent(post)
  const typeText = compactText(content.type)
  if (typeText === 'comment') return false
  const derivedTask = getPostTaskKey(post) || typeText
  if (task && derivedTask !== task) return false
  const categoryText = compactText(content.category)
  const tagsText = compactText(Array.isArray(post.tags) ? post.tags.join(' ') : '')
  if (category && !(categoryText || tagsText).includes(category)) return false
  if (!query) return true
  return [post.title, post.summary, content.description, content.body, content.excerpt, content.category, Array.isArray(post.tags) ? post.tags.join(' ') : '']
    .some((value) => compactText(value).includes(query))
}

function SearchResultCard({ post, index }: { post: SitePost; index: number }) {
  const task = getPostTaskKey(post) as TaskKey | null
  const taskRoute = SITE_CONFIG.tasks.find((item) => item.key === task)?.route
  const href = `${taskRoute || `/${task || 'article'}`}/${post.slug}`
  const image = getImage(post)
  const summary = summaryOf(post)
  const taskLabel = SITE_CONFIG.tasks.find((item) => item.key === task)?.label || 'Post'
  const strong = index % 5 === 0

  return (
    <Link
      href={href}
      className={`group block overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-warm-accent)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${strong ? 'md:col-span-2' : ''}`}
    >
      {image ? (
        <div className={`relative overflow-hidden bg-[var(--slot4-deep-bg)] ${strong ? 'aspect-[16/7]' : 'aspect-[16/10]'}`}>
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,37,50,0.75))]" />
          <span className="absolute left-4 top-4 bg-[var(--slot4-sand)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)]">
            {taskLabel}
          </span>
        </div>
      ) : null}
      <div className="p-6 sm:p-7">
        {!image ? (
          <span className="inline-block bg-[var(--slot4-sand)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)]">
            {taskLabel}
          </span>
        ) : null}
        <h2 className="editable-display mt-4 line-clamp-3 text-2xl font-black leading-tight tracking-tight text-[var(--slot4-accent)] group-hover:text-[var(--slot4-warm-accent)]">
          {post.title}
        </h2>
        {summary ? (
          <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{summary}</p>
        ) : null}
        <span className="mt-6 inline-flex items-center gap-2 border-t border-[var(--editable-hairline)] pt-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">
          Open result <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string; category?: string; task?: string; master?: string }>
}) {
  const resolved = (await searchParams) || {}
  const query = (resolved.q || '').trim()
  const normalized = query.toLowerCase()
  const category = (resolved.category || '').trim().toLowerCase()
  const task = (resolved.task || '').trim().toLowerCase()
  const useMaster = resolved.master !== '0'

  // Use the same source the home page consumes so search always mirrors what
  // visitors already see rendered. Fall back to a broader feed pull if the
  // grouped fetch comes back empty, then to mock posts only when master is off.
  const seen = new Set<string>()
  const collected: SitePost[] = []
  const pushUnique = (posts: SitePost[]) => {
    for (const post of posts) {
      const key = post.slug || post.id || post.title
      if (!key || seen.has(key)) continue
      seen.add(key)
      collected.push(post)
    }
  }

  try {
    const grouped = await fetchHomeTaskFeed(24, { fresh: false, timeoutMs: 4000 })
    pushUnique(grouped.flatMap(({ posts }) => posts))
  } catch {}

  if (collected.length < 12) {
    try {
      const wide = await fetchSiteFeed(120, { timeoutMs: 4000 })
      pushUnique(wide?.posts || [])
    } catch {}
  }

  if (!collected.length && !useMaster) {
    pushUnique(SITE_CONFIG.tasks.filter((item) => item.enabled).flatMap((item) => getMockPostsForTask(item.key)))
  }

  const results = collected.filter((post) => matches(post, normalized, category, task)).slice(0, normalized ? 80 : 48)
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled && item.key !== 'profile')

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        {/* Dark hero + search form */}
        <section className="relative overflow-hidden bg-[var(--slot4-deep-bg)]">
          <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[var(--slot4-warm-accent)]/12 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[var(--slot4-sand)]/10 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 sm:px-8 lg:px-14 lg:pt-40">
            <nav className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
              <Link href="/" className="text-white/60 transition hover:text-white">
                Home
              </Link>
              <span className="opacity-40">/</span>
              <span>Search</span>
            </nav>
            <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
                  {pagesContent.search.hero.badge}
                </p>
                <h1 className="editable-display mt-6 text-balance text-[2.75rem] font-black leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-[5rem]">
                  {pagesContent.search.hero.title}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                  {pagesContent.search.hero.description}
                </p>
              </div>

              <form
                action="/search"
                className="border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6"
              >
                <input type="hidden" name="master" value="1" />
                <label className="flex items-center gap-3 border border-white/20 bg-white/[0.04] px-4 py-3.5 transition focus-within:border-[var(--slot4-sand)]">
                  <Search className="h-5 w-5 shrink-0 text-[var(--slot4-sand)]" />
                  <input
                    name="q"
                    defaultValue={query}
                    placeholder={pagesContent.search.hero.placeholder}
                    className="min-w-0 flex-1 bg-transparent text-base font-medium text-white outline-none placeholder:text-white/40"
                  />
                </label>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className="flex items-center gap-2 border border-white/20 bg-white/[0.04] px-4 py-3 transition focus-within:border-[var(--slot4-sand)]">
                    <Filter className="h-4 w-4 shrink-0 text-[var(--slot4-sand)]" />
                    <input
                      name="category"
                      defaultValue={category}
                      placeholder="Category"
                      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-white outline-none placeholder:text-white/40"
                    />
                  </label>
                  <select
                    name="task"
                    defaultValue={task}
                    className="border border-white/20 bg-[var(--slot4-panel-bg)] px-4 py-3 text-sm font-medium text-white outline-none transition focus:border-[var(--slot4-sand)]"
                  >
                    <option value="">All content types</option>
                    {enabledTasks.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 bg-[var(--slot4-sand)] px-6 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-white"
                  type="submit"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--editable-hairline)] pb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]">
                {results.length} {results.length === 1 ? 'result' : 'results'}
              </p>
              <h2 className="editable-display mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {query ? `Results for "${query}"` : pagesContent.search.resultsTitle}
              </h2>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-[var(--slot4-accent)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] transition hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-on-accent)]"
            >
              Browse latest <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {results.length ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {results.map((post, index) => (
                <SearchResultCard key={post.id || post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-dashed border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] p-12 text-center sm:p-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[var(--editable-hairline)] text-[var(--slot4-warm-accent)]">
                <SearchX className="h-7 w-7" />
              </div>
              <p className="editable-display mt-6 text-3xl font-black tracking-tight text-[var(--slot4-accent)]">
                No matching posts.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--slot4-muted-text)]">
                Try a different keyword, task type, or category — or reset the filters and browse the archive.
              </p>
              <Link
                href="/search"
                className="mt-8 inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition hover:bg-[var(--slot4-warm-accent)] hover:text-[var(--slot4-page-text)]"
              >
                Reset search <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
