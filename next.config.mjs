/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "mockapi.io",
      "ucarecdn.com",
      "loremflickr.com",
      "picsum.photos",
      "placekitten.com",
      "cloudinary.com",
      "res.cloudinary.com",
      "images.unsplash.com",
      "6918bfa421a963594871144f.mockapi.io",
      "cristiano.ukrdevs.com",
      "i.pinimg.com"  // 🔥 BUNU ƏLAVƏ ETMİŞ OLDUM
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cristiano.ukrdevs.com",
        pathname: "/restaurant/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",  // 🔥 remotePatterns üçün də əlavə et
        pathname: "/**",
      }
    ]
  },

  reactCompiler: true,
};

export default nextConfig;
