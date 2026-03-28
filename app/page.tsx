'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    api.get('/catalog/products/')
      .then(res => setProductos(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleCheckout = async () => {
    try {
      // Este es el JSON que viaja a Django para calcular tu 10%
      const orderData = {
        buyer_id: 1, 
      };
      await api.post('/orders/checkout/', orderData);
      alert("¡Venta procesada! Revisa tu comisión en Django.");
    } catch (err) {
      alert("Error al pagar. ¿Iniciaste sesión?");
    }
  };

  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    setToken(savedToken);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };
return (
  <main className="py-10 px-6">
    <div className="mb-10">
      <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
        Explora lo local 🏔️
      </h2>
      <p className="text-slate-500 mt-1">
        Productos disponibles hoy en las tiendas de Victoria.
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {productos.map((prod: any) => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  </main>
);
}