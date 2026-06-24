import React, { useEffect, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../api/api';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await getProducts({ page: 0, size: 8 });
        setFeaturedProducts(res.data.data.content);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroBanner />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full -mt-20 relative z-20">
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link to="/catalog" className="text-amazon-orange hover:underline font-medium">View All</Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white h-80 rounded-lg shadow-sm animate-pulse border border-gray-100"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {['Electronics', 'Fashion', 'Home'].map(category => (
            <Link key={category} to={`/catalog?category=${category}`} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
              <h3 className="text-xl font-bold mb-4">{category}</h3>
              <div className="aspect-[4/3] bg-gray-100 rounded-md overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-1550009158-9ebf6d1736eb?q=80&w=800&auto=format&fit=crop`} 
                  alt={category} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-blue-600 mt-4 inline-block hover:text-amazon-orange hover:underline">Shop now</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomePage;
