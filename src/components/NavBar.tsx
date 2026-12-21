import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa';
import { useCartContext } from '../context/CartContext';
import logoImg from '../assets/icons/n-logo-b.png';

export default function NavBar() {
  const { itemCount } = useCartContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50" aria-label="Primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0">
            <img
              src={logoImg}
              alt="Zoooki Collabs"
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-main-text hover:text-fuwa transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-main-text hover:text-fuwa transition-colors font-medium"
            >
              About
            </Link>
            <Link
              to="/contacts"
              className="text-main-text hover:text-fuwa transition-colors font-medium"
            >
              Contacts
            </Link>
            <Link
              to="/cart"
              className="relative text-main-text hover:text-fuwa transition-colors"
            >
              <FaShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-moco text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative text-main-text hover:text-fuwa transition-colors"
            >
              <FaShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-moco text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-main-text hover:text-fuwa transition-colors"
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-main-text hover:text-fuwa transition-colors font-medium px-2"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-main-text hover:text-fuwa transition-colors font-medium px-2"
              >
                About
              </Link>
              <Link
                to="/contacts"
                onClick={() => setIsMenuOpen(false)}
                className="text-main-text hover:text-fuwa transition-colors font-medium px-2"
              >
                Contacts
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
