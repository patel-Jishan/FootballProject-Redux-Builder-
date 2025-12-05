import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const location = useLocation();
  const isAuth = useSelector((state) => state.isAuth);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <svg
              className="h-8 w-8 text-teal-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-xl font-bold">Football Match</span>
          </div>

          <div className="flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/")
                  ? "bg-teal-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Home
            </Link>
            
            <Link
              to="/favorites"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/favorites")
                  ? "bg-teal-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Favorites
            </Link>

            {!isAuth && (
              <>
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive("/login")
                      ? "bg-teal-600 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  Login
                </Link>
                
                <Link
                  to="/signup"
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive("/signup")
                      ? "bg-teal-600 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  Signup
                </Link>
              </>
            )}

            {isAuth && (
              <div className="ml-4 px-3 py-1 bg-green-600 rounded-full text-xs font-semibold">
                Logged In
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}