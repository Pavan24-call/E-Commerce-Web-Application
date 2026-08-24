import { useEffect, useState } from 'react';
import api from '../api/axios';

const statusColor = {
  pending: 'bg-sand text-ink',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="mx-auto max-w-3xl px-6 py-10 text-ink/50">Loading…</p>;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">My orders</h1>
      {orders.length === 0 ? (
        <p className="mt-6 text-ink/50">You haven't placed any orders yet.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink/50">
                  {new Date(order.createdAt).toLocaleDateString()} · #{order._id.slice(-6)}
                </span>
                <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColor[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-ink/70">
                {order.items.map((item) => (
                  <li key={item.product}>
                    {item.quantity} × {item.name} — ${(item.price * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-right font-semibold">Total: ${order.totalAmount.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
