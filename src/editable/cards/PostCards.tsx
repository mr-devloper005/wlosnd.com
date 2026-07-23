import Link from 'next/link'
import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const images = Array.isArray(content.images) ? content.images : []
  const contentImage = images.find((url): url is string => typeof url === 'string' && Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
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
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Featured'
}

function getField(post: SitePost | undefined | null, keys: string[]) {
  if (!post) return ''
  const content = post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  for (const key of keys) {
    const value = content[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

/* ============ 1. Editorial Feature (large image + heavy display) ============ */
export function EditorialFeatureCard({ post, href, label = 'Featured' }: { post: SitePost; href: string; label?: string }) {
  const price = getField(post, ['price', 'amount', 'budget'])
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden bg-[var(--slot4-deep-bg)] text-[var(--slot4-page-text)]"
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/8]">
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-[900ms] group-hover:scale-[1.04] group-hover:opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,37,50,0.2)_0%,rgba(11,37,50,0.4)_45%,rgba(11,37,50,0.92)_100%)]" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <span className="border border-white/40 bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] backdrop-blur-sm">
              {label}
            </span>
            {price ? (
              <span className="editable-display bg-[var(--slot4-sand)] px-3 py-1.5 text-sm font-black text-[var(--slot4-deep-bg)]">
                {price}
              </span>
            ) : null}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[var(--slot4-sand)]">
              {getEditableCategory(post)}
            </p>
            <h3 className="editable-display mt-4 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              {post.title}
            </h3>
            <p className="mt-4 hidden max-w-xl text-sm leading-7 text-white/80 sm:block">
              {getEditableExcerpt(post, 170)}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 border-b border-white/60 pb-1 text-[11px] font-bold uppercase tracking-[0.28em] transition group-hover:border-[var(--slot4-sand)] group-hover:text-[var(--slot4-sand)]">
              View listing <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

/* ============ 2. Compact Card (portrait tile, warm accent) ============ */
export function CompactPostCard({ post, href }: { post: SitePost; href: string }) {
  const price = getField(post, ['price', 'amount', 'budget'])
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-warm-accent)] hover:shadow-[0_20px_40px_rgba(15,48,64,0.15)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--slot4-media-bg)]">
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 bg-[var(--slot4-deep-bg)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-sand)]">
          {getEditableCategory(post)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="editable-display line-clamp-2 text-lg font-black leading-tight tracking-tight text-[var(--slot4-accent)] group-hover:text-[var(--slot4-warm-accent)]">
          {post.title}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">
          {getEditableExcerpt(post, 120)}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-[var(--editable-hairline)] pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--slot4-warm-accent)]">
            {price || 'View details'}
          </span>
          <ArrowUpRight className="h-4 w-4 text-[var(--slot4-accent)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  )
}

/* ============ 3. Horizontal Card (image left, content right) ============ */
export function HorizontalPostCard({ post, href, index }: { post: SitePost; href: string; index?: number }) {
  const location = getField(post, ['location', 'address', 'city'])
  return (
    <Link
      href={href}
      className="group grid gap-0 overflow-hidden border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-accent)] hover:shadow-[0_20px_50px_rgba(15,48,64,0.14)] sm:grid-cols-[240px_minmax(0,1fr)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--slot4-media-bg)] sm:aspect-auto">
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          loading="lazy"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-3 p-6 sm:p-7">
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--slot4-warm-accent)]">
          {typeof index === 'number' ? <span>No. {String(index + 1).padStart(2, '0')}</span> : null}
          {typeof index === 'number' ? <span className="h-1 w-1 rounded-full bg-[var(--slot4-warm-accent)] opacity-60" /> : null}
          <span>{getEditableCategory(post)}</span>
        </div>
        <h3 className="editable-display line-clamp-2 text-2xl font-black leading-tight tracking-tight text-[var(--slot4-accent)] group-hover:text-[var(--slot4-warm-accent)]">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-7 text-[var(--slot4-muted-text)]">
          {getEditableExcerpt(post, 165)}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--slot4-muted-text)]">
          {location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--slot4-warm-accent)]" />
              {location}
            </span>
          ) : null}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">
            Explore <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* ============ 4. Editorial List (numbered, no image, quiet) ============ */
export function EditorialListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-6 border-b border-[var(--editable-hairline)] py-6 transition hover:bg-[var(--slot4-surface-bg)]/40 hover:pl-2"
    >
      <span className="editable-display shrink-0 text-3xl font-black leading-none text-[var(--slot4-warm-accent)] sm:text-5xl">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--slot4-warm-accent)]">
          {getEditableCategory(post)}
        </p>
        <h3 className="editable-display mt-2 line-clamp-2 text-xl font-black leading-tight tracking-tight text-[var(--slot4-accent)] transition group-hover:text-[var(--slot4-warm-accent)] sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-7 text-[var(--slot4-muted-text)]">
          {getEditableExcerpt(post, 145)}
        </p>
      </div>
      <ArrowUpRight className="mt-3 hidden h-6 w-6 shrink-0 text-[var(--slot4-accent)] transition group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" />
    </Link>
  )
}

/* ============ 5. Image-First Card (full bleed image with overlay title) ============ */
export function ImageFirstCard({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[3/4] overflow-hidden bg-[var(--slot4-deep-bg)]"
    >
      <img
        src={getEditablePostImage(post)}
        alt={post.title}
        className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] group-hover:scale-[1.06]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,37,50,0.85)_100%)]" />
      <div className="absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-7">
        <span className="self-start bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-deep-bg)]">
          {getEditableCategory(post)}
        </span>
        <div>
          <h3 className="editable-display line-clamp-3 text-2xl font-black leading-tight tracking-tight sm:text-3xl">
            {post.title}
          </h3>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-sand)] transition group-hover:text-white">
            <Clock3 className="h-3.5 w-3.5" /> Discover
          </span>
        </div>
      </div>
    </Link>
  )
}

// Backwards-compatible exports used by existing sections
export function RailPostCard({ post, href, index: _index }: { post: SitePost; href: string; index: number }) {
  return <CompactPostCard post={post} href={href} />
}

export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return <EditorialListCard post={post} href={href} index={index} />
}

export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return <HorizontalPostCard post={post} href={href} index={index} />
}
