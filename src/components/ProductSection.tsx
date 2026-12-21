import { products } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductSection() {
  return (
    <div>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
