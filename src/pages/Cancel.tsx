import { Link } from 'react-router-dom';
import { FaTimesCircle, FaShoppingBag, FaHome } from 'react-icons/fa';
import Footer from '../components/Footer';

export default function Cancel() {
  return (
    <>
      <title>Order Cancelled | Zoooki Collabs</title>
      <meta name="description" content="Your order has been cancelled." />

      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-red-50 to-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <FaTimesCircle className="w-24 h-24 mx-auto text-red-400" />
          </div>

          <h1 className="font-grotesk text-4xl sm:text-5xl font-black text-main-text mb-4">
            Order Cancelled
          </h1>

          <p className="font-nunito text-xl text-main-text/80 mb-8">
            Your order has been cancelled. No payment has been processed.
          </p>

          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <h2 className="font-grotesk text-xl font-bold text-main-text mb-4">
              Need Help?
            </h2>
            <p className="text-main-text/70">
              If you experienced any issues during checkout, please don't hesitate
              to contact our support team. We're here to help!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/cart"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg"
            >
              <FaShoppingBag />
              Return to Cart
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-main-text text-main-text font-semibold rounded-lg hover:bg-main-blue/20 transition-colors"
            >
              <FaHome />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
