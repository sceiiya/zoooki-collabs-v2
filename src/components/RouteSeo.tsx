import { useLocation } from 'react-router-dom';
import PageMeta from './PageMeta';
import { getSeoForLocation } from '../seo/pages';

export default function RouteSeo() {
  const { pathname, search } = useLocation();
  const seo = getSeoForLocation(pathname, search);

  return <PageMeta {...seo} />;
}
