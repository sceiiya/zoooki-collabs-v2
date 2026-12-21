import HeroSection from '../components/HeroSection';
import ProductSection from '../components/ProductSection';
import PageMeta from '../components/PageMeta';
import { PAGE_SEO } from '../seo/pages';

export default function Home() {
  return (
    <>
      <PageMeta {...PAGE_SEO.home} />
      <HeroSection />
      <ProductSection />
    </>
  );
}
