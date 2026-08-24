import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-ink">
          Fieldstore
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link to="/" className="hover:text-moss">Shop</Link>
          {user && (
            <Link to="/orders" className="hover:text-moss">My orders</Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="hover:text-moss">Admin</Link>
          )}
          <Link to="/cart" className="relative hover:text-moss">
            Cart
            {itemCount > 0 && (
              <span className="absolute -right-3 -top-2 rounded-full bg-clay px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          {user ? (
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="btn-outline"
            >
              Log out
            </button>
          ) : (
            <Link to="/login" className="btn-primary">Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
