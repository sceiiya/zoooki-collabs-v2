import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaReceipt } from 'react-icons/fa';
import { useCartContext } from '../context/CartContext';
import type { Order } from '../types';
import Footer from '../components/Footer';

export default function Success() {
  const [searchParams] = useSearchParams();
  const { getOrder, updateOrderStatus } = useCartContext();
  const [order, setOrder] = useState<Order | null>(null);

  const orderId = searchParams.get('order_id');
  const isDemo = searchParams.get('demo') === 'true';
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (orderId) {
      const foundOrder = getOrder(orderId);
      if (foundOrder) {
        setOrder(foundOrder);
        if (foundOrder.status === 'pending') {
          updateOrderStatus(orderId, 'paid');
        }
      }
    }
  }, [orderId, getOrder, updateOrderStatus]);

  return (
    <>
      <title>Order Successful! | Zoooki Collabs</title>
      <meta
        name="description"
        content="Successful payment and order now processing."
      />

      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-green-50 to-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <FaCheckCircle className="w-24 h-24 mx-auto text-green-500 animate-bounce" />
          </div>

          <h1 className="font-grotesk text-4xl sm:text-5xl font-black text-main-text mb-4">
            Order Successful!
          </h1>

          <p className="font-nunito text-xl text-main-text/80 mb-8">
            Thank you for your purchase! Your order is being processed.
          </p>

          {isDemo && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
              <p className="text-yellow-800 font-medium">
                🎮 Demo Mode: This was a simulated checkout. No actual payment was processed.
              </p>
            </div>
          )}

          {order && (
            <div className="bg-white rounded-xl p-6 shadow-lg mb-8 text-left">
              <div className="flex items-center gap-2 mb-4">
                <FaReceipt className="text-moco" />
                <h2 className="font-grotesk text-xl font-bold text-main-text">
                  Order Details
                </h2>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-main-text/70">Order ID:</span>
                  <span className="font-mono text-sm">{order.id}</span>
                </div>
                {order.customerName && (
                  <div className="flex justify-between">
                    <span className="text-main-text/70">Name:</span>
                    <span>{order.customerName}</span>
                  </div>
                )}
                {order.customerEmail && (
                  <div className="flex justify-between">
                    <span className="text-main-text/70">Email:</span>
                    <span>{order.customerEmail}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-main-text/70">Status:</span>
                  <span className="text-green-600 font-semibold capitalize">
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-3">
                  <span>Total:</span>
                  <span className="text-moco">¥ {order.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6 border-t pt-4">
                <h3 className="font-semibold text-main-text mb-3">Items:</h3>
                <div className="space-y-2">
                  {order.products.map((product) => {
                    const item = order.items.find((i) => i.productId === product.id);
                    return (
                      <div key={product.id} className="flex justify-between text-sm">
                        <span>
                          {product.title} × {item?.quantity || 1}
                        </span>
                        <span>
                          ¥ {(product.price * (item?.quantity || 1)).toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {sessionId && !order && (
            <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
              <p className="text-main-text/70">
                Session ID: <span className="font-mono text-sm">{sessionId}</span>
              </p>
              <p className="mt-2 text-green-600 font-semibold">
                Your payment was successful!
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-moco text-white font-semibold rounded-lg hover:bg-fuwa transition-colors shadow-lg"
            >
              <FaHome />
              Continue Shopping
            </Link>
          </div>

          <div className="mt-12 bg-main-blue/20 rounded-xl p-6">
            <h3 className="font-grotesk text-xl font-bold text-main-text mb-2">
              What's Next?
            </h3>
            <p className="font-nunito text-main-text/80">
              You'll receive a confirmation email shortly with your order details
              and tracking information once your order ships.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
