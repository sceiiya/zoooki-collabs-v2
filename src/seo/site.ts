export const SITE_URL = 'https://zoooki-collabs-v2.vercel.app';
export const SITE_NAME = 'Zoooki Collabs';
export const DEFAULT_TITLE = 'Zoooki Collabs';
export const DEFAULT_DESCRIPTION =
  'Zoooki Collabs - Premium anime merchandise and collectibles inspired by Hololive\'s Advent generation. Shop exclusive designs from talented artists.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/products/bibooHero.png`;
export const THEME_COLOR = '#a3c0f9';

export type OgType = 'website' | 'article' | 'product';

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  type?: OgType;
  image?: string;
  noIndex?: boolean;
}

export function absoluteUrl(path: string): string {
  if (!path || path === '/') {
    return `${SITE_URL}/`;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function resolvePageSeo(input: PageSeoInput): Required<PageSeoInput> {
  return {
    title: input.title,
    description: input.description,
    path: input.path,
    type: input.type ?? 'website',
    image: input.image ?? DEFAULT_OG_IMAGE,
    noIndex: input.noIndex ?? false,
  };
}
