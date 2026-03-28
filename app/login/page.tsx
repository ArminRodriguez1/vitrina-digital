'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      router.push('/'); 
    } catch (err) {
      alert("Error: Revisa tus credenciales");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded-xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Iniciar Sesión</h2>
        <input 
          type="text" placeholder="Usuario" 
          className="w-full p-2 border rounded mb-4 text-black"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input 
          type="password" placeholder="Contraseña" 
          className="w-full p-2 border rounded mb-6 text-black"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">
          Entrar a Vitrina
        </button>
      </form>
    </div>
  );
}