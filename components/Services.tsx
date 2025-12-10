import React from 'react';

const services = [
  { icon: 'fa-ruler-combined', title: 'Design Consultation', desc: 'Expert 2D/3D layouts, mood boards, and material selection guidance tailored to your taste.' },
  { icon: 'fa-hard-hat', title: 'Free Site Visit', desc: 'Complimentary on-site measurements and feasibility assessment by our senior experts.' },
  { icon: 'fa-paint-roller', title: 'Premium Painting', desc: 'Expert wall finishes, textures, and premium coatings for every room.' },
  { icon: 'fa-couch', title: 'Bespoke Furniture', desc: 'Custom-made wardrobes, modular kitchens, and sofas tailored to your space.' },
  { icon: 'fa-layer-group', title: 'False Ceilings', desc: 'Modern gypsum and POP designs with integrated lighting solutions.' },
  { icon: 'fa-border-all', title: 'Flooring & Tiling', desc: 'From Italian marble to warm wooden laminates, we lay perfection.' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-800 mb-4">Our Expertise</h2>
          <div className="w-24 h-1 bg-accent-500 mx-auto"></div>
          <p className="mt-4 text-brand-600 max-w-2xl mx-auto">
            We deliver comprehensive interior solutions with a focus on aesthetics, functionality, and longevity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="p-6 bg-brand-50 rounded-xl hover:shadow-xl transition-shadow duration-300 border border-brand-100 group flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-brand-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-500 transition-colors duration-300">
                <i className={`fas ${service.icon} text-2xl text-brand-700 group-hover:text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-brand-800 mb-2">{service.title}</h3>
              <p className="text-brand-600 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;