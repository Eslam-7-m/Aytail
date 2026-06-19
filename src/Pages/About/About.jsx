import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container mx-auto px-4 py-24'>
        <div className='rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10'>
          <h2 className='text-5xl font-bold text-white mb-6'>
            About <span className='text-red-500'>Aytail</span>
          </h2>

          <p className='text-gray-300 text-lg leading-relaxed'>
            The first company in Egypt specialized in fashion retail solutions.
            Any Service, Any Vision, Any Solution, Anytime.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
