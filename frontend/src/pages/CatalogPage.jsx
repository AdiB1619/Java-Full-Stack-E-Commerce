import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, searchProducts } from '../api/api';
import { Filter } from 'lucide-react';

const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books'];

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let res;
        if (search) {
          res = await searchProducts({ keyword: search, page, size: 12 });
        } else {
          res = await getProducts({ page, size: 12 });
        }
        
        let fetchedProducts = res.data.data.content;
        
        // Client side filtering for simple category emulation since backend doesn't have native category filter
        if (category !== 'All' && !search) {
           fetchedProducts = fetchedProducts.filter(p => p.category?.toLowerCase() === category.toLowerCase());
        }

        setProducts(fetchedProducts);
        setTotalPages(res.data.data.totalPages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
          <div className="flex items-center gap-2 mb-4 font-bold text-lg border-b pb-2">
            <Filter className="w-5 h-5" /> Filters
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Category</h3>
            <ul className="space-y-2">
              {categories.map(c => (
                <li key={c}>
                  <button 
                    onClick={() => { setSearchParams({ category: c }); setPage(0); }}
                    className={`text-sm w-full text-left ${category === c ? 'font-bold text-amazon-orange' : 'text-gray-600 hover:text-amazon-orange'}`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <h1 className="text-2xl font-bold mb-6">
          {search ? `Results for "${search}"` : category !== 'All' ? category : 'All Products'}
        </h1>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white h-80 rounded-lg shadow-sm animate-pulse border border-gray-100"></div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                <button 
                  disabled={page === 0}
                  onClick={() => setPage(p => p - 1)}
                  className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2 flex items-center">Page {page + 1} of {totalPages}</span>
                <button 
                  disabled={page === totalPages - 1}
                  onClick={() => setPage(p => p + 1)}
                  className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white p-12 text-center rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default CatalogPage;
