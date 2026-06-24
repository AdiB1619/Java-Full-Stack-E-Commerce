import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User as UserIcon, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const cartItemCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-amazon-light text-white sticky top-0 z-50">
      {/* Top Main Nav */}
      <div className="flex items-center justify-between px-4 py-2 gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0 border border-transparent hover:border-white p-1 rounded">
          <span className="text-xl md:text-2xl font-bold tracking-tight">Theranix<span className="text-amazon-orange">.</span></span>
        </Link>

        {/* Search Bar - Hidden on small mobile, visible on md+ */}
        <div className="hidden md:flex flex-1 max-w-3xl">
          <form onSubmit={handleSearch} className="flex w-full rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amazon-orange">
            <select className="bg-gray-100 text-gray-700 px-3 py-2 text-sm border-r border-gray-300 outline-none w-auto max-w-[150px] cursor-pointer">
              <option value="all">All</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
            </select>
            <input 
              type="text" 
              placeholder="Search Theranix"
              className="flex-1 px-4 py-2 text-black outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="bg-amazon-orange hover:bg-yellow-500 px-5 flex items-center justify-center text-black transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-6 shrink-0">
          {/* User Acct */}
          <div className="relative group z-50">
            <div className="flex flex-col border border-transparent hover:border-white p-1 md:p-2 rounded cursor-pointer">
              <span className="text-xs text-gray-300">Hello, {user ? user.name.split(' ')[0] : 'sign in'}</span>
              <span className="text-sm font-bold flex items-center">Account & Lists</span>
            </div>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-1 w-48 bg-white text-black rounded-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="p-4 border-b">
                {!user ? (
                  <Link to="/login" className="btn-primary block text-center w-full mb-1">Sign in</Link>
                ) : (
                  <div className="text-sm">Logged in as <br/><span className="font-bold">{user.name}</span></div>
                )}
              </div>
              <ul className="py-2 text-sm">
                <li><Link to="/orders" className="block px-4 py-2 hover:bg-gray-100 hover:text-amazon-orange">Your Orders</Link></li>
                {isAdmin && (
                  <li><Link to="/admin" className="block px-4 py-2 hover:bg-gray-100 hover:text-amazon-orange">Admin Dashboard</Link></li>
                )}
                {user && (
                  <li><button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">Sign out</button></li>
                )}
              </ul>
            </div>
          </div>

          {/* Orders Link */}
          <Link to="/orders" className="hidden md:flex flex-col border border-transparent hover:border-white p-2 rounded">
            <span className="text-xs text-gray-300">Returns</span>
            <span className="text-sm font-bold">& Orders</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="flex items-center border border-transparent hover:border-white p-2 rounded relative">
            <div className="relative flex items-center">
              <ShoppingCart className="w-8 h-8" />
              <span className="absolute -top-1 -right-1 bg-amazon-orange text-black font-bold rounded-full h-5 w-5 flex items-center justify-center text-xs">
                {cartItemCount}
              </span>
            </div>
            <span className="font-bold hidden md:inline ml-1 mt-2">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar - Visible only on small screens */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearch} className="flex w-full rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amazon-orange">
          <input 
            type="text" 
            placeholder="Search Theranix"
            className="flex-1 px-4 py-2 text-black outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="bg-amazon-orange hover:bg-yellow-500 px-4 flex items-center justify-center text-black">
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Bottom Categories Nav */}
      <nav className="bg-amazon text-white text-sm relative z-40">
        <div className="flex items-center px-4 py-1 gap-4 overflow-x-auto whitespace-nowrap hide-scrollbar">
          <Link to="/catalog" className="flex items-center gap-1 border border-transparent hover:border-white p-1 rounded font-bold">
            <Menu className="w-5 h-5" /> All
          </Link>
          <Link to="/catalog?category=Electronics" className="border border-transparent hover:border-white p-1 rounded">Electronics</Link>
          <Link to="/catalog?category=Fashion" className="border border-transparent hover:border-white p-1 rounded">Fashion</Link>
          <Link to="/catalog?category=Home" className="border border-transparent hover:border-white p-1 rounded">Home & Kitchen</Link>
          <Link to="/catalog?category=Beauty" className="border border-transparent hover:border-white p-1 rounded">Beauty</Link>
          <Link to="/catalog?category=Sports" className="border border-transparent hover:border-white p-1 rounded">Sports</Link>
          <Link to="/catalog?category=Books" className="border border-transparent hover:border-white p-1 rounded hidden md:block">Books</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
