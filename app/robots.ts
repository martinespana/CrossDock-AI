import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/', disallow: ['/privacy/', '/es/privacy/', '/brand/', '/directions/', '/es/directions/'] }, sitemap: `${siteConfig.origin}/sitemap.xml` }; }
