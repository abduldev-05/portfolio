import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/projects', '/projects/*'],
        disallow: [
          '/admin',
          '/admin/*',
          '/admin-login',
          '/api/*',
        ],
      },
    ],
    sitemap: 'https://abdulrehman.dev/sitemap.xml',
    host: 'https://abdulrehman.dev',
  };
}