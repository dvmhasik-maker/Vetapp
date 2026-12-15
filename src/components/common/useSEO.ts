import { useEffect } from 'react';
import { SITE_URL, basePath, hasEnglish, langFromPath, toLangPath } from '../../i18n/lang';

const setMetaByName = (name: string, content: string) => {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setMetaByProperty = (property: string, content: string) => {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLink = (rel: string, href: string, hreflang?: string) => {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/** 페이지 제목·설명·canonical, 그리고 영어 버전이 있으면 html lang·hreflang 설정 */
export const useSEO = (title: string, description: string) => {
  useEffect(() => {
    const pathname = window.location.pathname;
    const lang = langFromPath(pathname);
    const fullTitle = `VETAPP | ${title}`;
    document.title = fullTitle;
    document.documentElement.lang = lang;

    setMetaByName('description', description);
    setMetaByProperty('og:title', fullTitle);
    setMetaByProperty('og:description', description);
    setMetaByProperty('og:locale', lang === 'en' ? 'en_US' : 'ko_KR');
    setMetaByProperty('twitter:title', fullTitle);
    setMetaByProperty('twitter:description', description);

    const canonicalUrl = `${SITE_URL}${pathname}`;
    setMetaByProperty('og:url', canonicalUrl);
    setLink('canonical', canonicalUrl);

    // 번역본이 있는 페이지만 hreflang 연결, 없으면 제거
    const base = basePath(pathname);
    if (hasEnglish(pathname)) {
      setLink('alternate', `${SITE_URL}${toLangPath(base, 'ko')}`, 'ko');
      setLink('alternate', `${SITE_URL}${toLangPath(base, 'en')}`, 'en');
      setLink('alternate', `${SITE_URL}${toLangPath(base, 'ko')}`, 'x-default');
    } else {
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
    }
  }, [title, description]);
};
