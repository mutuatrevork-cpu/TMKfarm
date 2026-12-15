import type { MetadataRoute } from 'next';
import { products } from '../lib/data';
export default function sitemap(): MetadataRoute.Sitemap {
 const base='https://www.tmkfarm.co.ke';
 return [{url:base,lastModified:new Date(),changeFrequency:'monthly',priority:1},{url:`${base}/farm`,lastModified:new Date(),changeFrequency:'monthly',priority:.8},{url:`${base}/products`,lastModified:new Date(),changeFrequency:'monthly',priority:.9},{url:`${base}/blog`,lastModified:new Date(),changeFrequency:'weekly',priority:.8},{url:`${base}/contact`,lastModified:new Date(),changeFrequency:'yearly',priority:.7},...products.map(p=>({url:`${base}/blog/${p.slug}`,lastModified:new Date(),changeFrequency:'monthly' as const,priority:.7}))];
}
