import React, { useState } from "react";
import {
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaCaretDown,
  FaCaretUp,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const cartCount = 2; // example count

  return (
    <nav className="bg-gray-900 text-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-400">ShopEase</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="/" className="hover:text-blue-400">
            Home
          </a>

          {/* Search Bar */}
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-2 py-1 rounded-md bg-gray-800 text-white outline-none"
            />
            <button className="ml-2 bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md">
              Search
            </button>
          </div>

          {/* Cart Dropdown */}
          <div className="relative">
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="flex items-center hover:text-blue-400"
            >
              <FaShoppingCart className="mr-1" />
              Cart
              {cartOpen ? (
                <FaCaretUp className="ml-1" />
              ) : (
                <FaCaretDown className="ml-1" />
              )}
            </button>

            {cartOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                <a
                  href="/favourites"
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Favourite Products
                </a>
                <a
                  href="/add-product"
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Add Products
                </a>
                <a href="/orders" className="block px-4 py-2 hover:bg-gray-700">
                  My Orders
                </a>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center hover:text-blue-400"
            >
              <FaUserCircle className="mr-1" />
              Profile
              {profileOpen ? (
                <FaCaretUp className="ml-1" />
              ) : (
                <FaCaretDown className="ml-1" />
              )}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                <a
                  href="/my-orders"
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  My Orders
                </a>
                <a
                  href="/settings"
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Settings
                </a>
                <a href="/logout" className="block px-4 py-2 hover:bg-gray-700">
                  Logout
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Hamburger (Mobile) */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl focus:outline-none"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 py-3 space-y-3">
          <a href="/" className="block hover:text-blue-400">
            Home
          </a>

          <div>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-2 py-1 rounded-md bg-gray-700 text-white outline-none mb-2"
            />
            <button className="w-full bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md">
              Search
            </button>
          </div>

          <details className="bg-gray-700 rounded-md">
            <summary className="px-3 py-2 cursor-pointer flex items-center">
              <FaShoppingCart className="mr-2" /> Cart
            </summary>
            <div className="pl-5 py-2 space-y-1">
              <a href="/favourites" className="block hover:text-blue-400">
                Favourite Products
              </a>
              <a href="/add-product" className="block hover:text-blue-400">
                Add Products
              </a>
              <a href="/orders" className="block hover:text-blue-400">
                My Orders
              </a>
            </div>
          </details>

          <details className="bg-gray-700 rounded-md">
            <summary className="px-3 py-2 cursor-pointer flex items-center">
              <FaUserCircle className="mr-2" /> Profile
            </summary>
            <div className="pl-5 py-2 space-y-1">
              <a href="/my-orders" className="block hover:text-blue-400">
                My Orders
              </a>
              <a href="/settings" className="block hover:text-blue-400">
                Settings
              </a>
              <a href="/logout" className="block hover:text-blue-400">
                Logout
              </a>
            </div>
          </details>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
