import BlogsClient from './BlogsClient'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
    title: 'Blogs | Bone & Joint Hospital, Jodhpur',
    description: 'Articles on bone, joint and spine health from Bone & Joint Hospital, Jodhpur.',
    path: '/blogs',
})

export default function Page() {
    return <BlogsClient />
}
