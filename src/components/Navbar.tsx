import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Settings, Wrench } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Navbar() {
  const { cart, toggleCart } = useStore();
  
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-black text-white sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Wrench className="w-8 h-8 text-red-600" />
            <span className="font-bold text-xl tracking-tight">Gods Choice <span className="text-red-600">Enterprise</span></span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
              <Settings className="w-5 h-5" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            
            <button 
              onClick={toggleCart}
              className="relative p-2 text-gray-300 hover:text-white transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
