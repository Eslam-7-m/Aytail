import React from 'react';
import rec from '../../assets/imgs/rec.jpg';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileLines } from '@fortawesome/free-solid-svg-icons';

export default function Recruitment() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container  px-4 py-5' id='recruitment'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div>
            <div className='flex items-center gap-4 mb-6'>
              <FontAwesomeIcon
                icon={faFileLines}
                beatFade
                style={{ color: 'rgb(255, 0, 0)' }}
                className='text-4xl'
              />
              <h2 className='text-4xl md:text-5xl font-bold text-red-500 '>
                Recruitment
              </h2>
            </div>
            <div className='rounded-3xl bg-white/5 border border-white/10  text-white py-10 px-8 hover:border-red-500 transition-all duration-300'>
              <h2>
                ▪ No HR team? Limited time? Or Struggling to find the right
                candidate? If your HR is under pressure, Or you urgently need
                qualified staff without wasting time on CV screening and
                interviews, we’ve got you covered.
                <br />
                <br />▪ We source and deliver the right talent for any role even
                if store of office for any kind of field . Within just 3 days of
                your request, we present you with the top 3 strongest
                candidates, ready for your final interview and selection
              </h2>
            </div>
          </div>
          <div>
            <div className='rounded-3xl bg-white/5 border border-white/10  text-white  overflow-hidden'>
              <img src={rec} alt='Recruitment' />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
