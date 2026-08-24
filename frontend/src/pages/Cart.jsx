import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, total, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="text-ink/60">Your cart is empty.</p>
        <Link to="/" className="btn-primary mt-4 inline-flex">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Your cart</h1>
      <div className="mt-6 divide-y divide-ink/10">
        {cart.map((item) => (
          <div key={item.product._id} className="flex items-center gap-4 py-4">
            <div className="h-16 w-16 flex-shrink-0 rounded-md bg-sand" />
            <div className="flex-1">
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-ink/50">${item.product.price.toFixed(2)}</p>
            </div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.product._id, Number(e.target.value))}
              className="input w-16"
            />
            <button
              onClick={() => removeFromCart(item.product._id)}
              className="text-sm text-clay hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-6">
        <span className="text-lg font-semibold">Total: ${total.toFixed(2)}</span>
        <button className="btn-primary" onClick={() => navigate('/checkout')}>
          Checkout
        </button>
      </div>
    </div>
  );
}
