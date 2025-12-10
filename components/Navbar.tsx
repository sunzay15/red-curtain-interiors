import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <span className="text-2xl font-serif font-bold text-brand-800 tracking-tight">
              LuxeSpace<span className="text-accent-500">.</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-brand-600 hover:text-accent-500 transition-colors font-medium">Services</a>
            <a href="#portfolio" className="text-brand-600 hover:text-accent-500 transition-colors font-medium">Portfolio</a>
            <a href="#estimator" className="text-brand-600 hover:text-accent-500 transition-colors font-medium">Estimator</a>
            <button 
              onClick={() => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-brand-600 text-white px-6 py-2 rounded-full hover:bg-brand-700 transition-all shadow-sm hover:shadow-md"
            >
              Get Quote
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-800 focus:outline-none">
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-brand-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#services" className="block px-3 py-2 text-brand-600 hover:bg-brand-50 rounded-md">Services</a>
            <a href="#portfolio" className="block px-3 py-2 text-brand-600 hover:bg-brand-50 rounded-md">Portfolio</a>
            <a href="#estimator" className="block px-3 py-2 text-brand-600 hover:bg-brand-50 rounded-md">Estimator</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;