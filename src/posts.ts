// The blog's posts: one Markdown file each in src/posts/, named after the post's address.
// vite.config.ts turns them into HTML while building, and leaves drafts out.
import { pages } from './content'

export interface PostMeta {
  title: string
  description: string
  date: string // 2027-01-31
  category: string // empty if it has none
  draft: boolean
}

export interface Post extends PostMeta {
  slug: string
  path: string
}

const slugOf = (file: string) => file.slice('./posts/'.length, -'.md'.length)

// The list is part of the site's main script; each text loads only when its post is opened.
const metas = import.meta.glob<PostMeta | null>('./posts/*.md', {
  eager: true,
  query: '?meta',
  import: 'default',
})
const texts = import.meta.glob<string>('./posts/*.md', { import: 'default' })

/** Newest first. */
export const posts: Post[] = Object.entries(metas)
  .flatMap(([file, meta]) => {
    const slug = slugOf(file)
    return meta ? [{ ...meta, slug, path: `${pages.blog.path}${slug}/` }] : []
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

/** Every category in use. The choices offered in the editor are in .pages.yml. */
export const categories = [...new Set(posts.map((post) => post.category))].filter(Boolean).sort()

/** The blog list showing one category, or all posts. */
export const blogLink = (category?: string) => ({ name: 'blog', query: category ? { category } : {} })

export const findPost = (slug: unknown) => posts.find((post) => post.slug === slug)

/** Texts loaded so far, as HTML. The router loads a post's text before opening its page. */
export const postHtml: Record<string, string> = {}

export async function loadPost(slug: string) {
  postHtml[slug] ??= await texts[`./posts/${slug}.md`]!()
}

export const postTitle = (post: Post) => `${post.title} | Viacheslav Khromiak`

const format = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })
export const readableDate = (date: string) => format.format(new Date(date))
