import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  // ONLY sessionStorage (no localStorage)
  const token = sessionStorage.getItem('token');

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between items-center">

      <h1 onClick={() => navigate('/')} className="cursor-pointer font-bold">
        🛒 ElectroMart
      </h1>

      <div className="flex gap-4">

        <button onClick={() => navigate('/')}>Home</button>
        <button onClick={() => navigate('/cart')}>Cart</button>
        <button onClick={() => navigate('/admin')}>Admin</button>

        {!token ? (
          <button onClick={() => navigate('/login')}>
            Login
          </button>
        ) : (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>
    </div>
  );
}