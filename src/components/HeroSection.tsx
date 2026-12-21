export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] bg-main-blue overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-white/30 pointer-events-none" />
      
      {/* Background image */}
      <div
        className="absolute inset-0 bg-no-repeat bg-right-top"
        style={{
          backgroundImage: "url('/images/products/fuwamocoQ12.jpg')",
          backgroundSize: '55%',
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-black text-main-text leading-tight">
            Elevate Your Style with{' '}
            <br className="hidden sm:block" />
            HoloAdvent Mystique Merch
          </h1>
          
          <h2 className="mt-4 font-nunito text-2xl sm:text-3xl lg:text-4xl font-semibold text-main-text leading-tight">
            Discover Unique Fashion Designs Inspired{' '}
            <br className="hidden sm:block" />
            by Hololive's New Generation––Advent!
          </h2>
          
          <p className="mt-8 font-nunito text-lg sm:text-xl text-main-text leading-relaxed">
            Dive into the Magical World of Holo Advent with a Fusion of
            Brilliance, Knowledge, Melodies, and Whimsy Collectibles for
            Passionate Fans.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center px-6 py-3 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>

      {/* Responsive background adjustments */}
      <style>{`
        @media (max-width: 768px) {
          section > div:nth-child(2) {
            background-size: 72% !important;
            background-position: right 1.8rem !important;
          }
        }
        @media (max-width: 390px) {
          section > div:nth-child(2) {
            background-size: 72% !important;
            background-position: right 1.8rem !important;
          }
        }
      `}</style>
    </section>
  );
}
