import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <title>About | Zoooki Collabs</title>
      <meta
        name="description"
        content="Zooki collabs is a merchant with product that are anime merchandises and clothes partnered to our brand."
      />
      
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-blue to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-grotesk text-4xl sm:text-5xl font-black text-main-text mb-8">
            About Zoooki Collabs
          </h1>
          
          <div className="space-y-6 font-nunito text-lg text-main-text/90">
            <p>
              Welcome to Zoooki Collabs, your premier destination for unique anime
              merchandise and collectibles inspired by Hololive's exciting new
              generation––Advent!
            </p>
            
            <p>
              We collaborate with talented artists from around the world to bring
              you exclusive designs featuring your favorite VTubers. Each piece is
              crafted with love and attention to detail, ensuring you get
              high-quality merchandise that showcases your passion.
            </p>
            
            <div className="bg-white/50 rounded-xl p-6 shadow-lg">
              <h2 className="font-grotesk text-2xl font-bold text-main-text mb-4">
                Our Mission
              </h2>
              <p>
                To connect fans with beautiful, artist-designed merchandise that
                celebrates the vibrant world of VTuber content creation. We believe
                in supporting artists and creating products that fans truly love.
              </p>
            </div>
            
            <div className="bg-white/50 rounded-xl p-6 shadow-lg">
              <h2 className="font-grotesk text-2xl font-bold text-main-text mb-4">
                Featured Artists
              </h2>
              <ul className="space-y-2">
                <li>
                  <strong>E G G (@zero0ix)</strong> - Emotion Elegance Series
                </li>
                <li>
                  <strong>saiha (@318_Saiha)</strong> - Chronicles of Novella
                </li>
                <li>
                  <strong>Q12 (@q12_flamingo)</strong> - Abyssgard Chaos Charms
                </li>
                <li>
                  <strong>Decrilus (@decrilus)</strong> - Radiant Emotion Keychain
                </li>
                <li>
                  <strong>魚 (@sakanaillusts)</strong> - Menhara Embrace Collection
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}
