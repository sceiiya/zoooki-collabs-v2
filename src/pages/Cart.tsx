import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCartContext } from '../context/CartContext';
import Footer from '../components/Footer';

export default function Cart() {
  const { getCartProducts, updateQuantity, removeFromCart, getTotal, itemCount } =
    useCartContext();

  const cartProducts = getCartProducts();
  const total = getTotal();

  if (itemCount === 0) {
    return (
      <>
        <title>Your Bag | Zoooki Collabs</title>
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-blue/20 to-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-grotesk text-3xl font-bold text-main-text mb-4">
              Your bag is empty
            </h1>
            <p className="font-nunito text-main-text/80 mb-8">
              Looks like you haven't added any items yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <title>Your Bag | Zoooki Collabs</title>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-blue/20 to-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-grotesk text-3xl sm:text-4xl font-black text-main-text mb-8">
            Your Bag
          </h1>

          <div className="space-y-4">
            {cartProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-4 sm:p-6 shadow-lg flex flex-col sm:flex-row gap-4"
              >
                <div className="w-full sm:w-32 h-32 flex-shrink-0">
                  <img
                    src={`/images/products/${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                <div className="flex-grow">
                  <h3 className="font-grotesk text-xl font-bold text-main-text">
                    {item.title}
                  </h3>
                  <p className="text-main-text/70 text-sm">{item.type}</p>
                  <p className="font-bold text-main-text mt-2">
                    ¥ {item.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center bg-main-blue/50 rounded-full hover:bg-main-blue transition-colors"
                    >
                      <FaMinus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-main-blue/50 rounded-full hover:bg-main-blue transition-colors"
                    >
                      <FaPlus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <FaTrash className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <span className="font-nunito text-lg">Subtotal</span>
              <span className="font-grotesk text-2xl font-bold text-main-text">
                ¥ {total.toLocaleString()}
              </span>
            </div>

            <Link
              to="/checkout"
              className="w-full block text-center py-4 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg text-lg"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/"
              className="w-full block text-center mt-4 py-3 border-2 border-main-text text-main-text font-semibold rounded-lg hover:bg-main-blue/20 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
