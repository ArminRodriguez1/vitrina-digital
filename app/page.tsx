'use client';

import { useEffect, useState, useCallback } from 'react';
import { getProducts, type Product } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { Spinner } from '@/components/ui/spinner';

// Fallback data when API is unavailable
const fallbackProducts: Product[] = [
  {
    id: 1,
    title: 'Miel Pura de Abeja',
    price: 8500,
    store_name: 'Apiario Los Robles',
    description: 'Miel natural de la zona, cosechada artesanalmente.',
  },
  {
    id: 2,
    title: 'Queso Artesanal Ahumado',
    price: 12000,
    store_name: 'Lacteos del Sur',
    description: 'Queso ahumado con tecnicas tradicionales.',
  },
  {
    id: 3,
    title: 'Mermelada de Murta',
    price: 4500,
    store_name: 'Dulces Victoria',
    description: 'Mermelada casera con murtas silvestres.',
  },
  {
    id: 4,
    title: 'Pan de Masa Madre',
    price: 3500,
    store_name: 'Panaderia El Trigal',
    description: 'Pan artesanal con fermentacion natural.',
  },
  {
    id: 5,
    title: 'Tejido Mapuche',
    price: 45000,
    store_name: 'Artesanias Ruka',
    description: 'Textil tradicional hecho a mano.',
  },
  {
    id: 6,
    title: 'Cerveza Artesanal',
    price: 5500,
    store_name: 'Cerveceria Volcan',
    description: 'Cerveza artesanal con lupulos locales.',
  },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch {
        setProducts(fallbackProducts);
        setFilteredProducts(fallbackProducts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredProducts(products);
      return;
    }
    
    const q = query.toLowerCase();
    const filtered = products.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.store_name.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q)
    );
    setFilteredProducts(filtered);
  }, [products]);

  // Group products by store
  const productsByStore = filteredProducts.reduce((acc, product) => {
    const store = product.store_name;
    if (!acc[store]) acc[store] = [];
    acc[store].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            La vitrina de Victoria
          </h1>
          <p className="mt-3 text-muted-foreground">
            Productos locales, contacto directo con el vendedor.
          </p>
        </div>

        {/* Search */}
        <div className="mt-6 max-w-md">
          <input
            type="text"
            placeholder="Buscar productos o tiendas..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full h-10 px-4 rounded-lg bg-muted/50 border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </header>

      {/* Products */}
      <main className="px-4 sm:px-6 lg:px-8 pb-16">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Spinner className="w-6 h-6 text-primary" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">
              No se encontraron productos{searchQuery && ` para "${searchQuery}"`}
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(productsByStore).map(([storeName, storeProducts]) => (
              <section key={storeName}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-lg font-semibold text-foreground">
                    {storeName}
                  </h2>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {storeProducts.length} {storeProducts.length === 1 ? 'producto' : 'productos'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {storeProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
