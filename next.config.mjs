/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com'], // Cloudinary images allow karne ke liye
  },
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true })
    return [
      to('/contact', '/contact-us'),
      to('/treatments/arthroscopy-sports-injury', '/treatments/arthroscopic-knee-shoulder-surgery-jodhpur'),
      to('/treatments/spine-surgery', '/treatments/microscopic-spine-surgery-jodhpur'),
      to('/treatments/fracture-trauma-care', '/treatments/complex-fracture-surgery-jodhpur'),
      to('/treatments/pediatric-orthopedics', '/treatments/pediatric-orthopedic-surgery-jodhpur'),
    ]
  },
}


export default nextConfig;
