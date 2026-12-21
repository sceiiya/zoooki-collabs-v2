import { FaTwitter } from 'react-icons/fa';
import type { Product } from '../types';
import { useCartContext } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart, isInCart } = useCartContext();
  const isEven = index % 2 === 0;

  const handleAddToCart = () => {
    addToCart(product.id);
  };

  const handleQuickBuy = () => {
    addToCart(product.id);
    window.location.href = '/checkout';
  };

  return (
    <section
      id="products"
      className={`min-h-[85vh] py-8 ${isEven ? 'bg-white' : 'bg-main-blue'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col ${
            isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
          } gap-8 items-center`}
        >
          {/* Product Image */}
          <div className="w-full lg:w-2/5 flex justify-center">
            <div className="max-h-[650px] overflow-hidden rounded-lg shadow-xl">
              <img
                src={`/images/products/${product.image}`}
                alt={product.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-3/5 space-y-4">
            <h2 className="font-grotesk text-3xl sm:text-4xl font-bold text-main-text">
              {product.title}
            </h2>
            
            <h3 className="font-nunito text-xl sm:text-2xl text-main-text/80">
              {product.collection}
            </h3>

            <div className="flex flex-wrap gap-4 text-main-text">
              <p className="flex items-center gap-2">
                Artist:
                <a
                  href={product.artistlink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-fuwa hover:text-bij transition-colors font-semibold italic"
                >
                  <FaTwitter className="w-4 h-4" />
                  {product.artist}
                </a>
              </p>
              <p>Stocks: {product.stocks}</p>
            </div>

            <div className="flex flex-wrap gap-4 text-main-text">
              <p>Type: {product.type}</p>
              <p>Sold: {product.sold}</p>
            </div>

            <p className="text-2xl font-bold text-main-text">
              ¥ {product.price.toLocaleString()}
            </p>

            <p className="font-nunito text-main-text/90 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isInCart(product.id)}
                className={`px-6 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${
                  isEven
                    ? 'bg-moco hover:bg-fuwawa'
                    : 'bg-main-pink hover:bg-fuwawa'
                } ${
                  isInCart(product.id)
                    ? 'opacity-50 cursor-not-allowed'
                    : 'shadow-lg hover:shadow-xl'
                }`}
              >
                {isInCart(product.id) ? 'Added to Bag' : 'Add to Bag'}
              </button>
              
              <button
                onClick={handleQuickBuy}
                className={`px-6 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 shadow-lg hover:shadow-xl ${
                  isEven
                    ? 'bg-moco hover:bg-fuwa'
                    : 'bg-main-pink hover:bg-fuwa'
                }`}
              >
                Quick Buy!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
