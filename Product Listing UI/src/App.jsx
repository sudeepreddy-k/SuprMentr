import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import Filters from './components/Filters'

// Initial mock data
const initialProducts = [
  {
    id: 1,
    name: 'Lumix Alpha Pro',
    category: 'Electronics',
    price: 99999,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    description: 'Professional grade mirrorless camera for cinematic shots.'
  },
  {
    id: 2,
    name: 'SonicWave S1',
    category: 'Electronics',
    price: 18999,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    description: 'High-fidelity wireless headphones with noise cancellation.'
  },
  {
    id: 3,
    name: 'Vortex Elite X',
    category: 'Gaming',
    price: 4999,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1527814050087-37a3c71ee0df?auto=format&fit=crop&q=80&w=800',
    description: 'Ultrafast gaming mouse with customizable RGB.'
  },
  {
    id: 4,
    name: 'Zenith Watch Series 5',
    category: 'Accessories',
    price: 32999,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: 'Elegant smartwatch with advanced health tracking.'
  },
  {
    id: 5,
    name: 'Nitro Core Pro',
    category: 'Electronics',
    price: 125999,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800',
    description: 'Powerful laptop for high-performance creative work.'
  },
  {
    id: 6,
    name: 'Aura Bloom Case',
    category: 'Accessories',
    price: 1299,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800',
    description: 'Slim and stylish protective case for your smartphone.'
  }
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    priceRange: [0, 150000]
  });

  useEffect(() => {
    let result = products;

    if (filters.search) {
      result = result.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
    }

    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    setFilteredProducts(result);
  }, [filters, products]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="app-container">
      <Navbar onSearch={(val) => handleFilterChange({ search: val })} />
      <main className="main-content">
        <aside className="sidebar">
          <Filters 
            activeCategory={filters.category}
            onCategoryChange={(val) => handleFilterChange({ category: val })}
            priceRange={filters.priceRange}
            onPriceChange={(val) => handleFilterChange({ priceRange: val })}
          />
        </aside>
        <section className="product-section">
          <header className="section-header">
            <h2>Our Collections</h2>
            <p>{filteredProducts.length} Premium items found</p>
          </header>
          <ProductList products={filteredProducts} />
        </section>
      </main>
    </div>
  )
}

export default App
