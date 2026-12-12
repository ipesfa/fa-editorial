/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimizaciones de rendimiento
  experimental: {
    optimizePackageImports: ['@phosphor-icons/react'],
  },
  // Optimización de imágenes
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Compresión
  compress: true,
  // Headers de seguridad básicos para todas las rutas.
  // (HSTS ya lo agrega Vercel. No se usa CSP para no arriesgar romper imágenes o scripts.)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Evita que el navegador "adivine" el tipo de archivo
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Solo el propio sitio puede mostrar estas páginas dentro de un iframe
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Al seguir un enlace externo se envía solo el dominio, no la URL completa
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // El sitio no usa cámara, micrófono ni ubicación
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  // Compatibilidad: las rutas vivían antes bajo /fa-editorial/*
  async redirects() {
    return [
      {
        source: '/fa-editorial',
        destination: '/',
        permanent: true,
      },
      {
        source: '/fa-editorial/:path*',
        destination: '/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
