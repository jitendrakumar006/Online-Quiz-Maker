import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navigation: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-primary-100">
          📚 Quiz Maker
        </Link>

        <div className="hidden md:flex space-x-6">
          {isAuthenticated ? (
            <>
              <Link to="/" className="hover:text-primary-100 transition">
                Home
              </Link>
              <Link to="/create-quiz" className="hover:text-primary-100 transition">
                Create Quiz
              </Link>
              <Link to="/my-results" className="hover:text-primary-100 transition">
                My Results
              </Link>
              <span className="text-primary-100">Hello, {user?.username}!</span>
              <button
                onClick={handleLogout}
                className="bg-primary-700 hover:bg-primary-800 px-3 py-1 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-primary-100 transition">
                Login
              </Link>
              <Link to="/register" className="hover:text-primary-100 transition">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-2">
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="bg-primary-700 hover:bg-primary-800 px-3 py-1 rounded transition text-sm"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {isAuthenticated && (
        <div className="md:hidden bg-primary-700 px-4 py-3 space-y-2">
          <Link to="/" className="block hover:text-primary-100 transition py-1">
            Home
          </Link>
          <Link to="/create-quiz" className="block hover:text-primary-100 transition py-1">
            Create Quiz
          </Link>
          <Link to="/my-results" className="block hover:text-primary-100 transition py-1">
            My Results
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
