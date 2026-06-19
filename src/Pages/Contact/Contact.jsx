import React from 'react';
import { motion } from 'framer-motion';
export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container mx-auto px-4 py-24' id='contact'>
        <div className='rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center'>
          <h2 className='text-5xl font-bold text-white mb-6'>Contact Us</h2>

          <p className='text-gray-300 mb-8'>
            Ready to grow your retail business?
          </p>

          <div className='flex justify-center gap-4'>
            <a
              href='https://wa.me/201155660831'
              className='bg-green-600 px-6 py-3 rounded-xl text-white'
              target='_blank'
            >
              WhatsApp
            </a>

            <a
              href='https://linkedin.com/company/aytail-company'
              className='bg-blue-600 px-6 py-3 rounded-xl text-white'
              target='_blank'
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
