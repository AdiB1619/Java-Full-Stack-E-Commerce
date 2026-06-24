import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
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
          <h2 className="text-3xl font-normal text-gray-900 mb-6">Create account</h2>
          
          {error && <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded text-sm">{error}</div>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Your name</label>
              <input 
                type="text" 
                required 
                placeholder="First and last name"
                className="w-full px-3 py-2 border border-gray-400 rounded focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none shadow-sm" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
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
                placeholder="At least 6 characters"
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
              {loading ? 'Creating account...' : 'Continue'}
            </button>
          </form>

          <p className="mt-6 text-xs text-gray-600">
            By creating an account, you agree to Theranix's Conditions of Use and Privacy Notice.
          </p>

          <div className="mt-8 pt-6 border-t border-gray-300">
            <p className="text-sm">
              Already have an account? <Link to="/login" className="text-blue-600 hover:text-amazon-orange hover:underline">Sign in ⯈</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
