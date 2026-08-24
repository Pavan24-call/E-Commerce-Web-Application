import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card flex flex-col overflow-hidden">
      <Link to={`/products/${product._id}`} className="block aspect-[4/3] bg-sand">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-ink/30 font-display text-lg">
            {product.name.slice(0, 1)}
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs uppercase tracking-wide text-moss">{product.category}</span>
        <Link to={`/products/${product._id}`} className="font-display text-lg leading-snug hover:text-moss">
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm text-ink/60">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          <button
            className="btn-primary"
            disabled={product.stock === 0}
            onClick={() => onAddToCart(product._id)}
          >
            {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
