import { useEffect, useState } from 'react';
import api from '../api/axios';

const emptyForm = { name: '', description: '', price: '', category: '', stock: '', imageUrl: '' };

export default function AdminDashboard() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => api.get('/products', { params: { limit: 100 } }).then(({ data }) => setProducts(data.products));
  const loadOrders = () => api.get('/orders').then(({ data }) => setOrders(data.orders));

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitProduct = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      await api.put(`/products/${editingId}`, payload);
    } else {
      await api.post('/products', payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadProducts();
  };

  const editProduct = (p) => {
    setEditingId(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, category: p.category, stock: p.stock, imageUrl: p.imageUrl || '' });
  };

  const deleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    loadOrders();
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Admin dashboard</h1>

      <div className="mt-6 flex gap-2 border-b border-ink/10">
        {['products', 'orders'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize ${tab === t ? 'border-b-2 border-moss text-moss' : 'text-ink/50'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'products' && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <form onSubmit={submitProduct} className="card space-y-3 p-5 lg:col-span-1">
            <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit product' : 'New product'}</h2>
            <input name="name" placeholder="Name" className="input" value={form.name} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" className="input" rows={3} value={form.description} onChange={handleChange} required />
            <input name="price" type="number" step="0.01" placeholder="Price" className="input" value={form.price} onChange={handleChange} required />
            <input name="category" placeholder="Category" className="input" value={form.category} onChange={handleChange} required />
            <input name="stock" type="number" placeholder="Stock" className="input" value={form.stock} onChange={handleChange} required />
            <input name="imageUrl" placeholder="Image URL (optional)" className="input" value={form.imageUrl} onChange={handleChange} />
            <div className="flex gap-2">
              <button className="btn-primary">{editingId ? 'Save changes' : 'Create product'}</button>
              {editingId && (
                <button type="button" className="btn-outline" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {products.map((p) => (
              <div key={p._id} className="card flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-ink/50">${p.price.toFixed(2)} · {p.stock} in stock · {p.category}</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-outline" onClick={() => editProduct(p)}>Edit</button>
                  <button className="btn-danger" onClick={() => deleteProduct(p._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="mt-6 space-y-3">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{order.user?.name} ({order.user?.email})</p>
                  <p className="text-sm text-ink/50">{new Date(order.createdAt).toLocaleString()} · ${order.totalAmount.toFixed(2)}</p>
                </div>
                <select
                  className="input w-40"
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
