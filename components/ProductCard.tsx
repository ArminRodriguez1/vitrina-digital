'use client';

interface ProductProps {
  product: {
    id: number;
    title: string;
    price: number;
    store_name: string;
    description: string;
  };
}

export default function ProductCard({ product }: ProductProps) {

  return (
    <div className="border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 bg-white flex flex-col h-full border-gray-100">
      {/* Contenedor de Imagen Temporal */}
      <div className="w-full h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 group relative overflow-hidden">
        <span className="text-xs font-mono uppercase tracking-widest group-hover:scale-110 transition-transform">
          Sin Imagen
        </span>
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full font-bold shadow-sm">
          {product.store_name}
        </div>
      </div>

      <div className="flex-grow">
        <h2 className="text-lg font-bold text-gray-800 leading-tight mb-2 line-clamp-1">
          {product.title}
        </h2>
        <p className="text-gray-500 text-xs line-clamp-2 mb-4 italic">
          {product.description || "Sin descripción disponible."}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold">Precio</p>
          <span className="text-xl font-black text-green-600">
            ${product.price.toLocaleString('es-CL')}
          </span>
        </div>
        
        <button 
          className="bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 active:scale-95 transition-all shadow-md shadow-orange-100"
          title="Añadir al carrito"
        >
          <span className="text-xl">🛒</span>
        </button>
      </div>
    </div>
  );
}