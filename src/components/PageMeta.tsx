import { usePageSeo } from '../hooks/usePageSeo';
import type { PageSeoInput } from '../seo/site';

export default function PageMeta(props: PageSeoInput) {
  usePageSeo(props);
  return null;
}
