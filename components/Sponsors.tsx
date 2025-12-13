import React from 'react';
import sponsorsImage from './images/sponsers.png';

const Sponsors: React.FC = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-serif text-center mb-12">Our Awesome Sponsors</h2>
        <div className="flex justify-center">
          <img src={sponsorsImage} alt="Sponsors" />
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
