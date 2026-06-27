import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, Menu, X, LogOut, Calendar, LayoutDashboard, ChefHat } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-yellow-500/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-yellow-600 flex items-center justify-center font-bold text-black text-xl shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-transform group-hover:scale-105">
                🥚
              </span>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-wider text-white font-display leading-none group-hover:text-yellow-400 transition-colors">
                  CHEF <span className="text-yellow-400">EGG</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold mt-0.5">
                  Bilimora Premium
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium text-sm">
              Home
            </Link>
            {(!user || user.role !== 'admin') && (
              <>
                <Link to="/menu" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium text-sm">
                  Order Menu
                </Link>
                <Link to="/book-table" className="flex items-center space-x-1.5 text-gray-300 hover:text-yellow-400 transition-colors font-medium text-sm">
                  <Calendar className="w-4 h-4 text-yellow-400" />
                  <span>Book Table</span>
                </Link>
                <Link to="/gallery" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium text-sm">
                  Gallery
                </Link>
                <Link to="/festival-offers" className="flex items-center space-x-1 text-orange-400 hover:text-orange-300 transition-colors font-medium text-sm">
                  <span>🎉</span>
                  <span>Offers</span>
                </Link>
              </>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Cart Link */}
            {(!user || user.role !== 'admin') && (
              <Link to="/cart" className="relative p-2 text-gray-300 hover:text-yellow-400 transition-colors">
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Account / Admin Panel */}
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' && (
                  <Link
                    to="/kitchen"
                    className="flex items-center space-x-1.5 text-red-400 hover:text-red-300 transition-colors text-xs font-bold border border-red-500/20 bg-red-500/5 px-3 py-1.5 rounded-full"
                  >
                    <ChefHat className="w-3.5 h-3.5" />
                    <span>Kitchen Panel</span>
                  </Link>
                )}
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="flex items-center space-x-2 text-gray-300 hover:text-yellow-400 transition-colors text-sm font-medium"
                >
                  <User className="w-5 h-5 text-yellow-400" />
                  <span>{user.name.split(' ')[0]}</span>
                  {user.role === 'admin' && (
                    <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30 font-bold uppercase">
                      Admin
                    </span>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-yellow-400/30 text-yellow-400 bg-yellow-400/5 hover:bg-yellow-400 hover:text-black transition-all text-sm font-semibold shadow-[0_2px_10px_rgba(250,204,21,0.05)] hover:shadow-[0_4px_20px_rgba(250,204,21,0.2)]"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-4">
            {(!user || user.role !== 'admin') && (
              <Link to="/cart" className="relative p-2 text-gray-300 hover:text-yellow-400">
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-yellow-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-yellow-500/10 animate-fade-in">
          <div className="px-2 pt-4 pb-6 space-y-3 sm:px-3 text-center">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-yellow-400 hover:bg-white/5 transition-colors"
            >
              Home
            </Link>
            {(!user || user.role !== 'admin') && (
              <>
                <Link
                  to="/menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-yellow-400 hover:bg-white/5 transition-colors"
                >
                  Order Menu
                </Link>
                <Link
                  to="/book-table"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-yellow-400 hover:bg-white/5 transition-colors"
                >
                  Book Table
                </Link>
                <Link
                  to="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-yellow-400 hover:bg-white/5 transition-colors"
                >
                  📸 Gallery
                </Link>
                <Link
                  to="/festival-offers"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-orange-400 hover:text-orange-300 hover:bg-white/5 transition-colors"
                >
                  🎉 Festival Offers
                </Link>
              </>
            )}

            <div className="border-t border-white/5 my-4"></div>

            {user ? (
              <div className="space-y-3">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded-md text-base font-medium text-yellow-400 hover:bg-white/5 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span>Dashboard ({user.name.split(' ')[0]})</span>
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/kitchen"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded-md text-base font-medium text-red-400 hover:bg-white/5 transition-colors"
                  >
                    <ChefHat className="w-5 h-5" />
                    <span>Kitchen Panel</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-md text-base font-medium text-red-400 hover:bg-red-400/10 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block mx-auto max-w-[200px] text-center py-2.5 rounded-full border border-yellow-400 text-yellow-400 font-semibold"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
