import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 dark:bg-blue-800 text-white p-4 flex gap-6 justify-between items-center flex-wrap transition-colors duration-300">
      <div className="flex gap-6 flex-wrap">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Home
        </NavLink>

        <NavLink 
          to="/about" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          About
        </NavLink>

        {!user && (
          <NavLink 
            to="/login" 
            className={({ isActive }) => 
              isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
            }
          >
            Login
          </NavLink>
        )}

        <NavLink 
          to="/login-react-hook-form" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Login React Hook Form
        </NavLink>

        <NavLink 
          to="/signup" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Sign Up
        </NavLink>

        <NavLink 
          to="/form-builder" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Form Builder
        </NavLink>

        {/* Shop Links */}
        <NavLink 
          to="/shop" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Shop
        </NavLink>

        <NavLink 
          to="/shop/cart" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Cart
        </NavLink>

        <NavLink 
          to="/shop/checkout" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Checkout
        </NavLink>

        <NavLink 
          to="/contact" 
          className={({ isActive }) => 
            isActive ? "text-yellow-300 font-bold" : "hover:text-yellow-300"
          }
        >
          Contact Us
        </NavLink>
      </div>

      {/* User section on the right */}
      <div className="flex gap-4 items-center">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="bg-gray-700 dark:bg-gray-300 hover:bg-gray-600 dark:hover:bg-gray-200 px-3 py-2 rounded transition-colors duration-300"
          title="Toggle Dark Mode"
        >
          {isDark ? (
            <span className="text-xl">☀️</span>
          ) : (
            <span className="text-xl">🌙</span>
          )}
        </button>
        {user ? (
          <>
            <span className="text-yellow-300 font-semibold">Hi, {user}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-semibold transition"
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink 
            to="/login" 
            className="bg-yellow-400 text-blue-600 px-4 py-2 rounded font-semibold hover:bg-yellow-300 transition"
          >
            Sign In
          </NavLink>
        )}
      </div>
    </nav>
  );
}
