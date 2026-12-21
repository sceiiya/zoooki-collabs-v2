import { FaTwitter, FaGithub, FaEnvelope } from 'react-icons/fa';
import Footer from '../components/Footer';

export default function Contacts() {
  return (
    <>
      <title>Contacts | Zoooki Collabs</title>
      <meta
        name="description"
        content="For customer concerns and partnership proposal, please contact Zooki collabs with the information on this page."
      />
      
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-pink/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-grotesk text-4xl sm:text-5xl font-black text-main-text mb-8">
            Contact Us
          </h1>
          
          <div className="space-y-6 font-nunito text-lg text-main-text/90">
            <p>
              Have questions about your order? Want to collaborate with us?
              We'd love to hear from you!
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h2 className="font-grotesk text-2xl font-bold text-main-text mb-4">
                  Customer Support
                </h2>
                <p className="mb-4">
                  For order inquiries, shipping questions, or product support,
                  please reach out to us through any of the following channels:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <FaEnvelope className="text-moco w-5 h-5" />
                    <span>support@zoooki-collabs.com</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaTwitter className="text-fuwa w-5 h-5" />
                    <a
                      href="https://twitter.com/sceiiya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fuwa hover:text-bij transition-colors"
                    >
                      @sceiiya
                    </a>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h2 className="font-grotesk text-2xl font-bold text-main-text mb-4">
                  Business Inquiries
                </h2>
                <p className="mb-4">
                  Interested in partnering with us or featuring your artwork
                  in our store? Let's create something amazing together!
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <FaEnvelope className="text-moco w-5 h-5" />
                    <span>partnerships@zoooki-collabs.com</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaGithub className="text-main-dark w-5 h-5" />
                    <a
                      href="https://github.com/sceiiya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-main-dark hover:text-fuwa transition-colors"
                    >
                      github.com/sceiiya
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-main-blue/30 rounded-xl p-6 mt-8">
              <h2 className="font-grotesk text-2xl font-bold text-main-text mb-4">
                Response Times
              </h2>
              <p>
                We typically respond to all inquiries within 24-48 hours during
                business days. For urgent matters, please reach out via Twitter
                for the fastest response.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}
