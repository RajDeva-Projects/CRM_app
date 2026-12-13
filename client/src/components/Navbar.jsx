import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/customers" className="text-xl font-bold text-slate-900">
          CRM<span className="text-indigo-600">Hub</span>
        </Link>
        {user ? (
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:inline">Hi, {user.name}</span>
            <button onClick={logout} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Logout</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700">Login</Link>
            <Link to="/register" className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
