import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-brand-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-2xl font-serif font-bold text-white tracking-tight">
              LuxeSpace<span className="text-accent-500">.</span>
            </span>
            <p className="mt-4 text-sm text-brand-300">
              Transforming houses into dream homes with precision, elegance, and transparency.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <p className="text-sm mb-2"><i className="fas fa-map-marker-alt w-5"></i> 123 Design Avenue, Creative City</p>
            <p className="text-sm mb-2"><i className="fas fa-phone w-5"></i> +1 (555) 123-4567</p>
            <p className="text-sm"><i className="fas fa-envelope w-5"></i> hello@luxespace.com</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent-500 transition-colors"><i className="fab fa-instagram text-xl"></i></a>
              <a href="#" className="hover:text-accent-500 transition-colors"><i className="fab fa-facebook text-xl"></i></a>
              <a href="#" className="hover:text-accent-500 transition-colors"><i className="fab fa-pinterest text-xl"></i></a>
              <a href="#" className="hover:text-accent-500 transition-colors"><i className="fab fa-linkedin text-xl"></i></a>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-800 pt-8 text-center text-xs text-brand-400">
          &copy; {new Date().getFullYear()} LuxeSpace Interiors. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;