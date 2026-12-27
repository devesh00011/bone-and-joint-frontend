// Reads the public treatment, doctor and about lists on the server, so their text is in the page source.
import { smallImages } from './smallImages'

const API = (process.env.NEXT_PUBLIC_API_BASE || 'https://api.boneandjointhospital.co.in/web').replace(/\/+$/, '')

// Returns null when the API cannot be reached, so an outage is never mistaken for "page not found".
async function read(path) {
  try {
    const res = await fetch(`${API}/${path}`, { next: { revalidate: 600 }, signal: AbortSignal.timeout(10000) })
    return res.ok ? smallImages(await res.json()) : null
  } catch {
    return null
  }
}

const list = (json) => (Array.isArray(json?.response) && json.response.length ? json.response : null)

export const getServices = async () => list(await read('service/view'))
export const getDoctors = async () => list(await read('doctor/view'))
export const getAbout = async () => (await read('about-us/view'))?.data || null
export const getBlogs = async () => {
  const blogs = (await read('blog/view-blog-active'))?.blogs
  return Array.isArray(blogs) ? blogs.filter((b) => b.is_active !== false) : null
}
export const getBlogCategories = async () => (await read('blog/view-category'))?.result || null
