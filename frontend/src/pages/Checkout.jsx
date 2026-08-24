import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, total, refreshCart } = useCart();
  const [address, setAddress] = useState({ street: '', city: '', state: '', zip: '', country: '' });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setError('');
    try {
      await api.post('/orders', { shippingAddress: address });
      await refreshCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Checkout</h1>
      <form onSubmit={placeOrder} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input name="street" placeholder="Street address" className="input sm:col-span-2" value={address.street} onChange={handleChange} required />
        <input name="city" placeholder="City" className="input" value={address.city} onChange={handleChange} required />
        <input name="state" placeholder="State" className="input" value={address.state} onChange={handleChange} required />
        <input name="zip" placeholder="ZIP code" className="input" value={address.zip} onChange={handleChange} required />
        <input name="country" placeholder="Country" className="input" value={address.country} onChange={handleChange} required />

        {error && <p className="sm:col-span-2 text-sm text-clay">{error}</p>}

        <div className="sm:col-span-2 mt-2 flex items-center justify-between border-t border-ink/10 pt-4">
          <span className="text-lg font-semibold">Total: ${total.toFixed(2)}</span>
          <button className="btn-primary" disabled={placing || cart.length === 0}>
            {placing ? 'Placing order…' : 'Place order'}
          </button>
        </div>
      </form>
    </div>
  );
}
