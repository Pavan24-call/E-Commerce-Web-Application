import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data.product));
  }, [id]);

  if (!product) return <p className="mx-auto max-w-4xl px-6 py-10 text-ink/50">Loading…</p>;

  const handleAdd = async () => {
    if (!user) return navigate('/login');
    await addToCart(product._id, qty);
  };

  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 px-6 py-10 md:grid-cols-2">
      <div className="aspect-square rounded-lg bg-sand">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full rounded-lg object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-3xl text-ink/30">
            {product.name.slice(0, 1)}
          </div>
        )}
      </div>
      <div>
        <span className="text-xs uppercase tracking-wide text-moss">{product.category}</span>
        <h1 className="mt-1 font-display text-3xl font-semibold">{product.name}</h1>
        <p className="mt-3 text-ink/70">{product.description}</p>
        <p className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</p>
        <p className="mt-1 text-sm text-ink/50">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="input w-20"
          />
          <button className="btn-primary" disabled={product.stock === 0} onClick={handleAdd}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
