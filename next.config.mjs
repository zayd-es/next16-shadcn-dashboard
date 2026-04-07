/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: true,
  experimental: {
    reactCompiler: {
      compilationMode: "annotation", 
    },
  },  images:{
    remotePatterns:[
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        
  }]
}};

export default nextConfig;
