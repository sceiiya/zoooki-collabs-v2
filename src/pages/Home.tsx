import HeroSection from '../components/HeroSection';
import ProductSection from '../components/ProductSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <title>Zoooki Collabs</title>
      <meta
        name="description"
        content="Zooki collabs we sell anime merchandises and clothes partnered to our brand."
      />
      <HeroSection />
      <ProductSection />
      <Footer />
    </>
  );
}
