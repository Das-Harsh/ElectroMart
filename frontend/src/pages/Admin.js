import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const [product, setProduct] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem('token') || localStorage.getItem('token');

    // 🔐 If no token → redirect to login
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const addProduct = async () => {
    try {
      await axios.post(
        'http://localhost:5000/api/admin/products',
        product,
        {
          headers: {
            Authorization: sessionStorage.getItem('token')
          }
        }
      );

      alert("Product added ✅");

    } catch (err) {
      alert("Only admin can add products ❌");
    }
  };

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>

      <input
        placeholder="Name"
        className="border p-2 mb-2 block"
        onChange={e => setProduct({ ...product, name: e.target.value })}
      />

      <input
        placeholder="Price"
        className="border p-2 mb-2 block"
        onChange={e => setProduct({ ...product, price: e.target.value })}
      />

      <input
        placeholder="Image URL"
        className="border p-2 mb-2 block"
        onChange={e => setProduct({ ...product, image: e.target.value })}
      />

      <input
        placeholder="Amazon Link"
        className="border p-2 mb-2 block"
        onChange={e => setProduct({ ...product, amazonLink: e.target.value })}
      />

      <button
        onClick={addProduct}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Add Product
      </button>

    </div>
  );
}