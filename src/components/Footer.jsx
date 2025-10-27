import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand / About */}
        <div>
          <div className="flex items-center space-x-2">
            <img
              src="/logo.png" // 🖼️ your logo path here
              alt="ShopEase Logo"
              className="h-10 w-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-white">ShopEase</h1>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            Your one-stop shop for quality products. We bring the best deals
            right to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-blue-400">
                Home
              </a>
            </li>
            <li>
              <a href="/shop" className="hover:text-blue-400">
                Shop
              </a>
            </li>
            <li>
              <a href="/cart" className="hover:text-blue-400">
                Cart
              </a>
            </li>
            <li>
              <a href="/orders" className="hover:text-blue-400">
                My Orders
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-white font-semibold mb-3">Support</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/faq" className="hover:text-blue-400">
                FAQ
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-400">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-blue-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-blue-400">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-white font-semibold mb-3">Follow Us</h2>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-blue-400">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-blue-400">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-blue-400">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-400">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      {/* Divider & Copyright */}
      <hr className="border-gray-700 my-8" />
      <div className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-blue-400">ShopEase</span> — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
