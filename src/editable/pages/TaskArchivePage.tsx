import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Download, FileText, Globe, MapPin, Phone, Search, Sparkles, UserRound } from 'lucide-react'
import { buildTaskMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchPaginatedTaskPosts, buildPostUrl } from '@/lib/task-data'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SiteFeedPagination, SitePost } from '@/lib/site-connector'
import { taskPageMetadata } from '@/config/site.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { getTaskTheme, taskThemeStyle } from '@/editable/theme/task-themes'

export const revalidate = 3

export const taskMetadata = (task: TaskKey, path: string) =>
  buildTaskMetadata(task, {
    path,
    title: taskPageMetadata[task]?.title,
    description: taskPageMetadata[task]?.description,
  })

const getContent = (post: SitePost) => (post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {})
const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const isUrl = (value: string) => value.startsWith('/') || /^https?:\/\//i.test(value)

const getImages = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media)
    ? post.media.map((item) => item?.url).filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const images = Array.isArray(content.images)
    ? content.images.filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const image = asText(content.image) || asText(content.featuredImage) || asText(content.thumbnail)
  const logo = asText(content.logo)
  return [...media, ...images, ...(isUrl(image) ? [image] : []), ...(isUrl(logo) ? [logo] : [])].filter(Boolean).slice(0, 8)
}

const placeholder = '/placeholder.svg?height=900&width=1200'
const getImage = (post: SitePost) => getImages(post)[0] || placeholder
const getCategory = (post: SitePost, fallback: string) => asText(getContent(post).category) || post.tags?.[0] || fallback
const stripHtml = (value: string) =>
  value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
const getSummary = (post: SitePost) =>
  stripHtml(post.summary || asText(getContent(post).description) || asText(getContent(post).excerpt) || asText(getContent(post).body))
const getField = (post: SitePost, keys: string[]) => {
  const content = getContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}
const cleanDomain = (value: string) => value.replace(/^https?:\/\//, '').replace(/\/$/, '')

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category && category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

const taskGrid: Record<TaskKey, string> = {
  article: 'grid gap-8 md:grid-cols-2 xl:grid-cols-3',
  listing: 'grid gap-6 xl:grid-cols-2',
  classified: 'grid gap-6 sm:grid-cols-2 xl:grid-cols-3',
  image: 'columns-1 gap-5 [column-fill:_balance] sm:columns-2 xl:columns-3',
  sbm: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  pdf: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  profile: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}

const cardBase =
  'group block border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-500 hover:-translate-y-1 hover:border-[var(--tk-warm)] hover:shadow-[0_28px_60px_rgba(15,48,64,0.14)]'

export async function EditableTaskArchiveRoute({
  task,
  searchParams,
  basePath,
}: {
  task: TaskKey
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  const resolved = (await searchParams) || {}
  const page = Math.max(1, Math.floor(Number(resolved.page) || 1))
  const category = resolved.category ? normalizeCategory(resolved.category) : 'all'
  const taskConfig = getTaskConfig(task)
  const { posts, pagination } = await fetchPaginatedTaskPosts(task, { page, limit: 24, category })
  return (
    <TaskArchiveView
      task={task}
      posts={posts}
      pagination={pagination}
      category={category}
      basePath={basePath || taskConfig?.route || `/${task}`}
    />
  )
}

export function TaskArchiveView({
  task,
  posts,
  pagination,
  category,
  basePath,
}: {
  task: TaskKey
  posts: SitePost[]
  pagination: SiteFeedPagination
  category: string
  basePath: string
}) {
  const taskConfig = getTaskConfig(task)
  const voice = taskPageVoices[task]
  const theme = getTaskTheme(task)
  const page = pagination.page || 1
  const label = taskConfig?.label || task
  const categoryLabel =
    category === 'all' ? 'All categories' : CATEGORY_OPTIONS.find((item) => item.slug === category)?.name || category

  return (
    <EditableSiteShell>
      <main style={taskThemeStyle(task)} className="min-h-screen bg-[var(--tk-bg)] text-[var(--tk-text)]">
        {/* Hero header — boutique magazine style */}
        <header className="relative overflow-hidden border-b border-[var(--tk-line)]">
          <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[var(--tk-glow)] blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[var(--tk-accent)]/8 blur-3xl" aria-hidden />

          <div className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-8 lg:px-14 lg:pt-32">
            <nav className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">
              <Link href="/" className="text-[var(--tk-muted)] transition hover:text-[var(--tk-accent)]">Home</Link>
              <span className="opacity-40">/</span>
              <span>{theme.kicker}</span>
            </nav>

            <div className="mt-8 grid gap-14 pb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--tk-warm)]">
                  {voice?.eyebrow || theme.kicker} — {label}
                </p>
                <h1 className="editable-display mt-6 text-balance text-[2.75rem] font-black leading-[0.94] tracking-[-0.045em] sm:text-6xl lg:text-[5.5rem]">
                  {voice?.headline || `Browse ${label}`}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--tk-muted)]">
                  {voice?.description || theme.note}
                </p>
                {voice?.chips?.length ? (
                  <div className="mt-8 flex flex-wrap gap-2">
                    {voice.chips.map((chip) => (
                      <span key={chip} className="border border-[var(--tk-line)] bg-[var(--tk-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--tk-muted)]">
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <aside className="grid gap-4">
                <div className="border border-[var(--tk-line)] bg-[var(--tk-surface)] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--tk-warm)]">Currently showing</p>
                  <p className="editable-display mt-3 text-4xl font-black tracking-tight text-[var(--tk-accent)]">
                    {posts.length}
                  </p>
                  <p className="mt-2 text-sm text-[var(--tk-muted)]">
                    {posts.length === 1 ? 'result' : 'results'} · {categoryLabel}
                  </p>
                </div>
                <form action={basePath} className="border border-[var(--tk-line)] bg-[var(--tk-surface)] p-6">
                  <label className="text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--tk-warm)]">
                    {voice?.filterLabel || 'Filter category'}
                  </label>
                  <div className="mt-3 flex gap-2">
                    <div className="relative flex-1">
                      <select
                        name="category"
                        defaultValue={category}
                        className="h-12 w-full appearance-none border border-[var(--tk-line)] bg-[var(--tk-bg)] pl-4 pr-10 text-sm font-medium text-[var(--tk-text)] outline-none transition focus:border-[var(--tk-accent)]"
                      >
                        <option value="all">All categories</option>
                        {CATEGORY_OPTIONS.map((item) => (
                          <option key={item.slug} value={item.slug}>{item.name}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--tk-muted)]" />
                    </div>
                    <button className="inline-flex h-12 items-center bg-[var(--tk-accent)] px-5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-on-accent)] transition hover:bg-[var(--tk-warm)]">
                      Apply
                    </button>
                  </div>
                </form>
              </aside>
            </div>
          </div>
        </header>

        {/* Grid */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14">
          {posts.length ? (
            <div className={taskGrid[task]}>
              {posts.map((post, index) => (
                <ArchivePostCard key={post.id || post.slug} post={post} task={task} basePath={basePath} index={index} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl border border-dashed border-[var(--tk-line)] bg-[var(--tk-surface)] px-8 py-20 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center border border-[var(--tk-line)] text-[var(--tk-warm)]">
                <Search className="h-6 w-6" />
              </span>
              <h2 className="editable-display mt-6 text-3xl font-black tracking-tight">Quiet in here</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--tk-muted)]">
                Try another category, or check back after new {label.toLowerCase()} are published.
              </p>
              <Link href={basePath} className="mt-6 inline-flex items-center gap-2 border-b border-[var(--tk-accent)] pb-0.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-accent)] hover:text-[var(--tk-warm)]">
                Reset filters <Sparkles className="h-4 w-4" />
              </Link>
            </div>
          )}

          {posts.length ? (
            <nav className="mt-20 flex items-center justify-center gap-3 text-sm">
              {pagination.hasPrevPage ? (
                <Link href={pageHref(basePath, category, page - 1)} className="inline-flex items-center gap-2 border border-[var(--tk-line)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-text)] transition hover:border-[var(--tk-accent)] hover:bg-[var(--tk-accent)] hover:text-[var(--tk-on-accent)]">
                  Previous
                </Link>
              ) : null}
              <span className="border border-[var(--tk-line)] bg-[var(--tk-surface)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-muted)]">
                Page {page} of {pagination.totalPages || 1}
              </span>
              {pagination.hasNextPage ? (
                <Link href={pageHref(basePath, category, page + 1)} className="inline-flex items-center gap-2 border border-[var(--tk-accent)] bg-[var(--tk-accent)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-on-accent)] transition hover:bg-[var(--tk-warm)] hover:border-[var(--tk-warm)]">
                  Next
                </Link>
              ) : null}
            </nav>
          ) : null}
        </section>
      </main>
    </EditableSiteShell>
  )
}

function ArchivePostCard({ post, task, basePath, index }: { post: SitePost; task: TaskKey; basePath: string; index: number }) {
  const href = `${basePath}/${post.slug}` || buildPostUrl(task, post.slug)
  if (task === 'listing') return <ListingArchiveCard post={post} href={href} />
  if (task === 'classified') return <ClassifiedArchiveCard post={post} href={href} index={index} />
  if (task === 'image') return <ImageArchiveCard post={post} href={href} index={index} />
  if (task === 'sbm') return <BookmarkArchiveCard post={post} href={href} index={index} />
  if (task === 'pdf') return <PdfArchiveCard post={post} href={href} />
  if (task === 'profile') return <ProfileArchiveCard post={post} href={href} index={index} />
  return <ArticleArchiveCard post={post} href={href} index={index} />
}

function CardArrow({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-accent)]">
      {label}
      <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  )
}

function ArticleArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`${cardBase} overflow-hidden`}>
      <div className="aspect-[16/10] overflow-hidden bg-[var(--tk-raised)]">
        <img src={getImage(post)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" loading="lazy" />
      </div>
      <div className="p-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">
          {getCategory(post, 'Article')} · No. {String(index + 1).padStart(2, '0')}
        </p>
        <h2 className="editable-display mt-4 line-clamp-2 text-2xl font-black leading-tight tracking-tight">{post.title}</h2>
        <p className="mt-3 line-clamp-2 text-sm leading-7 text-[var(--tk-muted)]">{getSummary(post)}</p>
        <div className="mt-6 border-t border-[var(--tk-line)] pt-4">
          <CardArrow label="Read article" />
        </div>
      </div>
    </Link>
  )
}

function ListingArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const logo = getImages(post)[0]
  const location = getField(post, ['location', 'address', 'city'])
  const phone = getField(post, ['phone', 'telephone', 'mobile'])
  const website = getField(post, ['website', 'url'])
  return (
    <Link href={href} className={`${cardBase} flex items-center gap-6 p-6`}>
      <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden border border-[var(--tk-line)] bg-[var(--tk-raised)]">
        {logo ? <img src={logo} alt="" className="h-full w-full object-cover" /> : <BriefcaseBusiness className="h-9 w-9 text-[var(--tk-muted)]" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">Directory</p>
        <h2 className="editable-display mt-2 truncate text-xl font-black tracking-tight">{post.title}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium text-[var(--tk-muted)]">
          {location ? <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-[var(--tk-warm)]" /> {location}</span> : null}
          {phone ? <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-[var(--tk-warm)]" /> {phone}</span> : null}
          {website ? <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5 text-[var(--tk-warm)]" /> Website</span> : null}
        </div>
      </div>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--tk-muted)] transition group-hover:text-[var(--tk-accent)]" />
    </Link>
  )
}

function ClassifiedArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const price = getField(post, ['price', 'amount', 'budget'])
  const location = getField(post, ['location', 'address', 'city'])
  const condition = getField(post, ['condition', 'type', 'availability'])
  const image = getImage(post)

  // Alternate two card styles for visual variety
  if (index % 3 === 1) {
    return (
      <Link href={href} className={`${cardBase} flex flex-col overflow-hidden`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--tk-raised)]">
          <img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" loading="lazy" />
          {price ? (
            <span className="editable-display absolute bottom-4 left-4 bg-[var(--tk-accent)] px-3 py-1.5 text-lg font-black text-[var(--tk-on-accent)]">
              {price}
            </span>
          ) : null}
          {condition ? (
            <span className="absolute right-4 top-4 border border-white/40 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
              {condition}
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">
            {getCategory(post, 'Offer')}
          </p>
          <h2 className="editable-display line-clamp-2 text-xl font-black leading-tight tracking-tight">{post.title}</h2>
          <p className="line-clamp-2 flex-1 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
          <div className="mt-2 flex items-center justify-between border-t border-[var(--tk-line)] pt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[var(--tk-muted)]">
              {location ? <><MapPin className="h-3.5 w-3.5 text-[var(--tk-warm)]" /> {location}</> : 'View offer'}
            </span>
            <CardArrow label="View" />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={href} className={`${cardBase} flex flex-col p-7`}>
      <div className="flex items-start justify-between gap-4">
        <span className="editable-display text-4xl font-black tracking-[-0.03em] text-[var(--tk-warm)]">
          {price || 'Open'}
        </span>
        {condition ? (
          <span className="border border-[var(--tk-line)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--tk-muted)]">
            {condition}
          </span>
        ) : null}
      </div>
      <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">
        {getCategory(post, 'Offer')} · No. {String(index + 1).padStart(2, '0')}
      </p>
      <h2 className="editable-display mt-3 text-2xl font-black leading-tight tracking-tight">{post.title}</h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
      <div className="mt-6 flex items-center justify-between border-t border-[var(--tk-line)] pt-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tk-muted)]">
          {location ? <><MapPin className="h-3.5 w-3.5 text-[var(--tk-warm)]" /> {location}</> : 'Details inside'}
        </span>
        <CardArrow label="View" />
      </div>
    </Link>
  )
}

function ImageArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const image = getImage(post)
  return (
    <Link href={href} className="group mb-5 block break-inside-avoid overflow-hidden border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-500 hover:-translate-y-1 hover:border-[var(--tk-warm)]">
      <div className={`relative overflow-hidden ${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" loading="lazy" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,37,50,0.9))] opacity-90 transition group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h2 className="editable-display line-clamp-2 text-xl font-black leading-tight tracking-tight text-white">{post.title}</h2>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--tk-sand)]">View image <ArrowUpRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </Link>
  )
}

function BookmarkArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const website = getField(post, ['website', 'url', 'link'])
  return (
    <Link href={href} className={`${cardBase} flex gap-4 p-6`}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[var(--tk-accent-soft)] text-[var(--tk-warm)]">
        <Globe className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--tk-warm)]">
          Saved · {String(index + 1).padStart(2, '0')}
        </span>
        <h2 className="editable-display mt-2 text-lg font-black leading-tight tracking-tight">{post.title}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
        {website ? <p className="mt-3 truncate text-xs font-semibold text-[var(--tk-warm)]">{cleanDomain(website)}</p> : null}
      </div>
    </Link>
  )
}

function PdfArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const category = getCategory(post, 'Document')
  return (
    <Link href={href} className={`${cardBase} flex flex-col p-7`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]">
          <FileText className="h-6 w-6" />
        </div>
        <span className="border border-[var(--tk-line)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--tk-muted)]">
          {category}
        </span>
      </div>
      <h2 className="editable-display mt-6 text-xl font-black leading-tight tracking-tight">{post.title}</h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-accent)]">
        Open document <Download className="h-4 w-4" />
      </span>
    </Link>
  )
}

function ProfileArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const avatar = getImages(post)[0]
  const role = getField(post, ['role', 'designation', 'company', 'location'])

  // Alternate two profile styles
  if (index % 2 === 1) {
    return (
      <Link href={href} className={`${cardBase} flex flex-col overflow-hidden`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--tk-raised)]">
          {avatar ? (
            <img src={avatar} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" loading="lazy" />
          ) : (
            <div className="flex h-full items-center justify-center"><UserRound className="h-16 w-16 text-[var(--tk-muted)]" /></div>
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,37,50,0.75))]" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--tk-sand)]">{role || 'Profile'}</p>
            <h2 className="editable-display mt-2 line-clamp-2 text-xl font-black leading-tight tracking-tight">{post.title}</h2>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={href} className={`${cardBase} flex flex-col items-center p-7 text-center`}>
      <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--tk-line)] bg-[var(--tk-raised)]">
        {avatar ? <img src={avatar} alt="" className="h-full w-full object-cover" /> : <UserRound className="h-12 w-12 text-[var(--tk-muted)]" />}
      </div>
      <h2 className="editable-display mt-6 text-lg font-black tracking-tight">{post.title}</h2>
      {role ? <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--tk-warm)]">{role}</p> : null}
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tk-accent)]">
        View profile <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  )
}
