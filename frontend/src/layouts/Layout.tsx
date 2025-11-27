import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to={user?.rol === 'ADMIN' ? '/admin' : '/profesor'} className="text-lg font-semibold text-slate-800">
            SIEDQ
          </Link>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            {user ? <span>{user.nombreCompleto}</span> : <Link to="/login">Ingresar</Link>}
            {user && (
              <button
                onClick={logout}
                className="rounded bg-slate-800 px-3 py-1 text-white transition hover:bg-slate-700"
              >
                Cerrar sesión
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
};

export default Layout;
