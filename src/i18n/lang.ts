// 언어는 URL로만 결정한다 (/en/... = 영어). 기기·브라우저 언어로 자동 전환하지 않는다
// — 앱(Capacitor)은 '/'를 열기 때문에 한국어가 그대로 유지된다.
import { useLocation } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';

export type Lang = 'ko' | 'en';

export const SITE_URL = 'https://vetapp-b1i.pages.dev';

/** 영어 버전이 있는 한국어 경로 — 언어 전환 링크·hreflang·사이트맵의 기준 */
export const EN_PATHS = [
  '/', '/fluid-therapy', '/cri', '/obesity-dosing', '/privacy', '/terms',
  '/hypothyroidism', '/parasites', '/food-amount', '/neurological', '/echocardiography', '/heart-size-xray', '/poisoning', '/cushing', '/atopy', '/cat-obesity', '/pre-anesthetic',
] as const;

export const langFromPath = (pathname: string): Lang => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko');

/** '/en/cri' → '/cri' */
export const basePath = (pathname: string) => {
  if (langFromPath(pathname) === 'ko') return pathname;
  const rest = pathname.slice(3);
  return rest === '' ? '/' : rest;
};

/** 기본 경로를 해당 언어 경로로: ('/cri','en') → '/en/cri' */
export const toLangPath = (path: string, lang: Lang) => (lang === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path);

export const hasEnglish = (pathname: string) => (EN_PATHS as readonly string[]).includes(basePath(pathname));

export const useLang = (): Lang => langFromPath(useLocation().pathname);

/** 현재 언어 기준 링크 경로 */
export const useLangPath = () => {
  const lang = useLang();
  return (path: string) => toLangPath(path, lang);
};

/** 앱(Capacitor) 안에서는 언어 전환 링크를 숨긴다 */
export const isNativeApp = () => Capacitor.isNativePlatform();

/** 언어별 텍스트 사전에서 현재 언어 값 선택 */
export const useText = <T,>(dict: Record<Lang, T>): T => dict[useLang()];
