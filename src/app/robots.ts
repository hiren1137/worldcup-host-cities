import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/admin/'],
    },
    sitemap: 'https://worldcuphostcities.com/sitemap.xml',
    host: 'https://worldcuphostcities.com',
  };
}