import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-white">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="text-3xl font-bold tracking-tight mb-6">Theranix<span className="text-amazon-orange">.</span></Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 border border-gray-300 rounded-lg sm:px-10">
          <h2 className="text-3xl font-normal text-gray-900 mb-6">Sign in</h2>
          
          {error && <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded text-sm">{error}</div>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Email</label>
              <input 
                type="email" 
                required 
                className="w-full px-3 py-2 border border-gray-400 rounded focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none shadow-sm" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Password</label>
              <input 
                type="password" 
                required 
                className="w-full px-3 py-2 border border-gray-400 rounded focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none shadow-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-2 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Continue'}
            </button>
          </form>

          <p className="mt-6 text-xs text-gray-600">
            By continuing, you agree to Theranix's Conditions of Use and Privacy Notice.
          </p>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-gray-500">New to Theranix?</span>
              </div>
            </div>

            <div className="mt-4">
              <Link to="/register" className="w-full inline-flex justify-center py-2 px-4 border border-gray-400 rounded-md shadow-sm bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-700">
                Create your Theranix account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
