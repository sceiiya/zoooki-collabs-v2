import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaCreditCard, FaLock, FaArrowLeft } from 'react-icons/fa';
import { useCartContext } from '../context/CartContext';
import PageMeta from '../components/PageMeta';
import { PAGE_SEO } from '../seo/pages';

export default function Checkout() {
  const navigate = useNavigate();
  const { getCartProducts, getTotal, cart, createOrder, clearCart, itemCount } =
    useCartContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Japan',
  });

  const cartProducts = getCartProducts();
  const total = getTotal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bag: cart.map((item) => item.productId),
          domain: window.location.origin,
          email: formData.email,
          name: formData.name,
        }),
      });

      const data = await response.json();

      if (data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }

      if (data.demo_mode) {
        const order = createOrder(cart, formData.email, formData.name);
        clearCart();
        navigate(`/success?order_id=${order.id}&demo=true`);
      }
    } catch {
      const order = createOrder(cart, formData.email, formData.name);
      clearCart();
      navigate(`/success?order_id=${order.id}&demo=true`);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (itemCount === 0) {
    return (
      <>
        <PageMeta {...PAGE_SEO.checkout} />
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-pink/20 to-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-grotesk text-3xl font-bold text-main-text mb-4">
              Your bag is empty
            </h1>
            <p className="font-nunito text-main-text/80 mb-8">
              Add some items before checking out.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageMeta {...PAGE_SEO.checkout} />
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-main-pink/20 to-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="sr-only">Checkout</h1>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-main-text hover:text-fuwa transition-colors mb-6"
          >
            <FaArrowLeft />
            Back to Cart
          </Link>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h2 className="font-grotesk text-2xl font-bold text-main-text mb-6 flex items-center gap-2">
                  <FaCreditCard className="text-moco" />
                  Payment Details
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="font-semibold text-main-text mb-4">
                      Card Information
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                        placeholder="4242 4242 4242 4242"
                        maxLength={19}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="expiry"
                          required
                          value={formData.expiry}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                        <input
                          type="text"
                          name="cvc"
                          required
                          value={formData.cvc}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                          placeholder="CVC"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="font-semibold text-main-text mb-4">
                      Shipping Address
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                        placeholder="Street Address"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                          placeholder="City"
                        />
                        <input
                          type="text"
                          name="postalCode"
                          required
                          value={formData.postalCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                          placeholder="Postal Code"
                        />
                      </div>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-moco focus:border-transparent"
                      >
                        <option value="Japan">Japan</option>
                        <option value="Philippines">Philippines</option>
                        <option value="United States">United States</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full py-4 mt-6 bg-gradient-to-r from-moco to-fuwa text-white font-bold text-lg rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
                      isProcessing
                        ? 'opacity-70 cursor-not-allowed'
                        : 'hover:shadow-xl hover:scale-[1.02]'
                    }`}
                  >
                    <FaLock />
                    {isProcessing ? 'Processing...' : `Pay ¥${total.toLocaleString()}`}
                  </button>

                  <p className="text-center text-sm text-main-text/60 mt-4">
                    <FaLock className="inline mr-1" />
                    Your payment information is secure and encrypted
                  </p>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-1 lg:order-2">
              <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                <h2 className="font-grotesk text-2xl font-bold text-main-text mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {cartProducts.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 flex-shrink-0">
                        <img
                          src={`/images/products/${item.image}`}
                          alt={item.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-semibold text-main-text">
                          {item.title}
                        </h4>
                        <p className="text-sm text-main-text/70">
                          Qty: {item.quantity}
                        </p>
                        <p className="font-bold text-main-text">
                          ¥ {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t mt-6 pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-main-text/70">Subtotal</span>
                    <span className="font-semibold">¥ {total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-main-text/70">Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-moco">¥ {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
