import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteData';

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
}

export function usePageSeo({ title, description, path = '/' }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: 'content' | 'href', value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', `${SITE_CONFIG.siteUrl}${path}`);
  }, [title, description, path]);
}

