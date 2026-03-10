import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white/80 backdrop-blur border-b border-[var(--color-sand)] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-[var(--color-ink)]">
            Memory Photos
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/gallery" className="text-[var(--color-slate)] hover:text-[var(--color-ink)]">
              Gallery
            </Link>
            {user ? (
              <>
                <Link to="/upload" className="text-[var(--color-slate)] hover:text-[var(--color-ink)]">
                  Upload
                </Link>
                <Link to="/profile" className="text-[var(--color-slate)] hover:text-[var(--color-ink)]">
                  Profile
                </Link>
                <span className="text-sm text-[var(--color-slate)]">{user.username}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[var(--color-rose)]/20 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[var(--color-sage)]/30 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl bg-[var(--color-sage)] text-white hover:opacity-90 transition"
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="py-6 text-center text-sm text-[var(--color-slate)] border-t border-[var(--color-sand)]">
        Memory Photos — Share your moments
      </footer>
    </div>
  );
}
