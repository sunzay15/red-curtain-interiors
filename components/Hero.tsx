import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-900 h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block bg-accent-600 bg-opacity-90 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide mb-4 animate-fade-in-up">
          <i className="fas fa-check-circle mr-2"></i> Book Your Free Site Visit Today
        </div>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
          Redefining Spaces in <br />
          <span className="text-accent-500">Nepal's Finest Homes.</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-100 mb-10 max-w-2xl mx-auto font-light">
          From concept to creation, we craft interiors that reflect your personality. 
          Experience luxury design with transparent pricing in Nepali Rupees.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#estimator" className="bg-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-accent-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Calculate Cost
          </a>
          <button onClick={() => window.dispatchEvent(new CustomEvent('openChat'))} className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-brand-900 transition-all">
            Chat with Designer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;