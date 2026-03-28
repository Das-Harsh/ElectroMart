import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem('token');

    // 🔐 If no token → go to login
    if (!token) {
      navigate('/login');
      return;
    }

    // ✅ Fetch products
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));

  }, [navigate]);

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-6">Electronics Store</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {products.map(p => (
          <div key={p._id} className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition">

            <img 
              src={p.image} 
              alt={p.name} 
              className="h-40 w-full object-contain"
            />

            <h3 className="mt-3 font-semibold">{p.name}</h3>

            <p className="text-green-600 font-bold text-lg">
              ₹{p.price}
            </p>

            <div className="flex gap-2 mt-3">
              
              <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
                Add to Cart
              </button>

              <a 
                href={p.amazonLink}
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-3 py-1 rounded"
              >
                Buy
              </a>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}