import BlogsClient from './BlogsClient'
import { getBlogs, getBlogCategories } from '../_seo/liveData'
import { buildMetadata } from '../_seo/site'

export const revalidate = 600

export const metadata = buildMetadata({
    title: 'Bone and Joint Health Articles | Bone & Joint Hospital',
    description: 'Articles on bone, joint and spine health from Bone & Joint Hospital, Jodhpur, including ACL injury symptoms, treatment and recovery after surgery.',
    path: '/blogs',
})

export default async function Page() {
    const [blogs, categories] = await Promise.all([getBlogs(), getBlogCategories()])
    // During an API outage this keeps the last good copy of the page online.
    if (!blogs) throw new Error('The hospital API did not respond')
    return <BlogsClient blogs={blogs} categories={categories || []} />
}
