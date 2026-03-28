'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-black text-indigo-600 tracking-tighter hover:opacity-80 transition">
          VITRINA<span className="text-gray-900 font-light">VICTORIA</span>
        </Link>
        
        {/* Buscador Visual */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-1.5 w-64 border border-transparent focus-within:border-indigo-300 transition">
          <span className="text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Buscar productos..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 text-black w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {token ? (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 hidden sm:inline">Hola, Armin 👋</span>
            <button 
              onClick={logout}
              className="text-xs font-bold text-gray-400 hover:text-red-500 transition uppercase tracking-wider"
            >
              Salir
            </button>
          </div>
        ) : (
          <Link href="/login" className="text-sm font-bold text-indigo-600 hover:underline">
            Iniciar Sesión
          </Link>
        )}

        {/* Indicador de Carrito */}
        <div className="relative group cursor-pointer">
          <span className="text-2xl">🛒</span>
        </div>
      </div>
    </nav>
  );
}