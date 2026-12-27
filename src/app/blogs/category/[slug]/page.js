import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/app/_seo/components/JsonLd'
import { CtaBand, InlineLink } from '@/app/_seo/components/Blocks'
import { getBlogs } from '@/app/_seo/liveData'
import { articleSchema, breadcrumbSchema, buildMetadata } from '@/app/_seo/site'

export const revalidate = 600

const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim()

export async function generateStaticParams() {
    return ((await getBlogs()) || []).map((b) => ({ slug: b.blog_slug }))
}

export async function generateMetadata({ params }) {
    const { slug } = await params
    const blog = (await getBlogs())?.find((b) => b.blog_slug === slug)
    if (!blog) return {}
    return buildMetadata({
        title: clean(blog.meta_title) || blog.blog_title,
        description: clean(blog.meta_description) || clean(blog.blog_full_description).slice(0, 155),
        path: `/blogs/category/${slug}`,
        image: blog.blog_image || undefined,
        imageAlt: blog.blog_title,
        type: 'article',
    })
}

export default async function BlogPage({ params }) {
    const { slug } = await params
    const blogs = await getBlogs()
    // During an API outage this keeps the last good copy of the page online.
    if (!blogs) throw new Error('The hospital API did not respond')
    const blog = blogs.find((b) => b.blog_slug === slug)
    if (!blog) notFound()

    const path = `/blogs/category/${slug}`
    const title = clean(blog.blog_title)
    const date = new Date(blog.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })

    return (
        <article>
            <JsonLd
                data={[
                    breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Blogs', href: '/blogs' }, { name: title, href: path }]),
                    articleSchema({ title, description: clean(blog.meta_description), path, published: blog.created_at, modified: blog.updated_at, image: blog.blog_image }),
                ]}
            />
            <div className='max-w-330 mx-auto lg:px-6 px-3 bg-white'>
                {blog.blog_image && (
                    <div className='w-full lg:h-[400] md:h-[250] sm:h-[200] h-[150] relative lg:mt-8 mt-4'>
                        <Image alt={title} src={blog.blog_image} fill priority sizes='100vw' className='object-cover rounded-xl' />
                    </div>
                )}
                <div className='my-5 shadow-md p-5 rounded-xl'>
                    <nav aria-label='Breadcrumb' className='text-sm text-gray-600 mb-3'>
                        <Link href='/' className='hover:underline'>Home</Link> › <Link href='/blogs' className='hover:underline'>Blogs</Link>
                    </nav>
                    <h1 className='lg:text-3xl text-2xl my-2 font-semibold text-[#0077C8]'>{title}</h1>
                    <p className='text-sm text-gray-600'>By {clean(blog.blog_author_name)} · {date} · {blog.blog_read_time} min read</p>
                    <p className='mt-4 text-gray-700 leading-relaxed whitespace-pre-line'>{blog.blog_full_description?.trim()}</p>
                </div>

                {(blog.sections || []).map((s) => {
                    const lists = (s.sub_content || [])
                        .map((x) => ({ title: clean(x.section_sub_heading), points: (x.section_sub_points || []).map(clean).filter(Boolean) }))
                        .filter((x) => x.points.length)
                    return (
                        <section key={s.id} className='my-5 md:p-7 p-5 border border-gray-100 rounded-xl shadow-md'>
                            <h2 className='lg:text-3xl text-xl text-gray-900 my-2 font-semibold'>{clean(s.section_title)}</h2>
                            <p className='text-lg text-gray-800 my-2'>{clean(s.section_short_description)}</p>
                            <div className={s.section_image ? 'grid md:grid-cols-[auto_38%] gap-10 lg:items-center' : ''}>
                                <div>
                                    <p className='mt-2 whitespace-pre-line leading-relaxed text-gray-700'>{s.section_full_description?.trim()}</p>
                                    {lists.map((x, i) => (
                                        <div key={i}>
                                            {x.title && <h3 className='my-3 text-lg font-semibold text-[#0077C8]'>{x.title}</h3>}
                                            <ul className='list-disc pl-5 space-y-1 text-gray-800'>
                                                {x.points.map((p, j) => <li key={j}>{p}</li>)}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                                {s.section_image && (
                                    <div className='relative w-full lg:h-[350] h-[250]'>
                                        <Image fill src={s.section_image} sizes='(min-width: 768px) 38vw, 100vw' className='object-cover rounded-xl' alt={clean(s.section_title)} />
                                    </div>
                                )}
                            </div>
                        </section>
                    )
                })}

                <p className='my-8 text-gray-600'>
                    Related: <InlineLink href='/treatments/arthroscopic-knee-shoulder-surgery-jodhpur'>arthroscopic knee and shoulder surgery</InlineLink>,{' '}
                    <InlineLink href='/guides/knee-pain-when-to-see-a-doctor'>when to see a doctor for knee pain</InlineLink> and{' '}
                    <InlineLink href='/doctors'>our doctors</InlineLink>. This article is general information and does not replace a doctor’s advice.
                </p>
            </div>
            <CtaBand />
        </article>
    )
}
