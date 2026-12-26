import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { PROJECTS } from '../data/projects';

export type PreloadableComponent<T extends ComponentType<any>> = LazyExoticComponent<T> & {
  preload: () => Promise<{ default: T }>;
};

export function lazyWithPreload<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
): PreloadableComponent<T> {
  let cachedPromise: Promise<{ default: T }> | null = null;
  const loadOnce = () => {
    if (!cachedPromise) {
      cachedPromise = loader();
    }
    return cachedPromise;
  };
  const Component = lazy(loadOnce) as PreloadableComponent<T>;
  Component.preload = loadOnce;
  return Component;
}

export const HomePage = lazyWithPreload(() => import('../pages/HomePage'));
export const ServicesPage = lazyWithPreload(() => import('../pages/ServicesPage'));
export const WorkPage = lazyWithPreload(() => import('../pages/WorkPage'));
export const ProjectDetailPage = lazyWithPreload(() => import('../pages/ProjectDetailPage'));
export const AboutPage = lazyWithPreload(() => import('../pages/AboutPage'));
export const ContactPage = lazyWithPreload(() => import('../pages/ContactPage'));
export const NotFoundPage = lazyWithPreload(() => import('../pages/NotFoundPage'));

export async function preloadRouteForPath(pathname: string): Promise<void> {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

  switch (normalized) {
    case '/':
      await HomePage.preload();
      return;
    case '/services':
      await ServicesPage.preload();
      return;
    case '/work':
      await WorkPage.preload();
      return;
    case '/about':
      await AboutPage.preload();
      return;
    case '/contact':
      await ContactPage.preload();
      return;
    default:
      break;
  }

  if (/^\/work\/[^/]+$/.test(normalized)) {
    const slug = normalized.slice('/work/'.length);
    const hasProject = PROJECTS.some((p) => p.slug === slug);
    if (hasProject) {
      await ProjectDetailPage.preload();
    } else {
      await Promise.all([ProjectDetailPage.preload(), NotFoundPage.preload()]);
    }
    return;
  }

  await NotFoundPage.preload();
}
