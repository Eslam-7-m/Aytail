import React from 'react';
import { motion } from 'framer-motion';

const features = [
  'Fashion Retail Specialists',
  'Nationwide Coverage',
  'Rapid Response',
  'Experienced Professionals',
  'Flexible Solutions',
  'End-to-End Retail Support',
];

export default function WhyChooseUs() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container mx-auto px-4 py-24'>
        <h2 className='text-5xl font-bold text-white mb-12'>
          Why Choose <span className='text-red-500'>Aytail</span>
        </h2>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 '>
          {features.map((feature) => (
            <div
              key={feature}
              className='rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-red-500 transition-all duration-300'
            >
              <h3 className='text-white font-semibold'>{feature}</h3>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
