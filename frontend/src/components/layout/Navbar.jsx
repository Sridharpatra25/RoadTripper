import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth'; // ✅ Import the useAuth hook

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth(); // ✅ Get auth state and functions
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Roadtripper
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-blue-600">
            Find a Car
          </Link>
          <Link to="/dashboard/my-listings" className="text-gray-600 hover:text-blue-600">
            List Your Car
          </Link>

          {/* ✅ Conditional Rendering based on isAuthenticated */}
          {isAuthenticated ? (
            <>
              <span className="text-gray-800 font-medium">👤 Welcome, {user?.username}</span>
              <button 
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link 
              to="/login" 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;