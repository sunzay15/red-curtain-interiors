import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Estimator from './components/Estimator';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        
        {/* Portfolio / Recent Works Section Placeholder */}
        <section id="portfolio" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-800 mb-4">Selected Works</h2>
                    <div className="w-24 h-1 bg-accent-500 mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <img src="https://picsum.photos/600/400?random=1" className="rounded-lg shadow-lg hover:opacity-90 transition-opacity w-full object-cover h-64" alt="Portfolio 1" />
                    <img src="https://picsum.photos/600/400?random=2" className="rounded-lg shadow-lg hover:opacity-90 transition-opacity w-full object-cover h-64" alt="Portfolio 2" />
                    <img src="https://picsum.photos/600/400?random=3" className="rounded-lg shadow-lg hover:opacity-90 transition-opacity w-full object-cover h-64" alt="Portfolio 3" />
                </div>
            </div>
        </section>

        <Estimator />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;