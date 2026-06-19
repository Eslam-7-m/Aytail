import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPeopleCarryBox } from '@fortawesome/free-solid-svg-icons';

export default function Staff() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container mx-auto px-4 py-24' id='staff'>
        <div className='flex items-center gap-4 mb-12'>
          <FontAwesomeIcon
            icon={faPeopleCarryBox}
            beatFade
            style={{ color: 'rgb(255, 0, 0)' }}
            className='text-4xl'
          />
          <h2 className='text-5xl font-bold text-white '>
            Staff <span className='text-red-500'>Solutions</span>
          </h2>
        </div>

        <div className='grid md:grid-cols-3 gap-6 text-white'>
          <div className='glass-card '>
            <h3 className='text-2xl font-semibold text-red-500'>TEMP</h3>
            <p>
              Staffing requests should be at least 24 hour in advance and are
              available anywhere across EGYPT. Rates vary depending on location,
              starting from 250 EGP. We cover all shifts, including morning,
              nights, and midnight. All our Staff come with proven retail
              experience and a solid background working within the industry
            </p>
          </div>

          <div className='glass-card '>
            <h3 className='text-2xl font-semibold text-red-500'>On-Demand</h3>
            <p>
              This services to support seasonal peaks across the season. We
              provide extended staffing solutions to ensure full operational
              coverage, helping you avoid the need to hire external staff and
              reduce unnecessary costs. The contract ranges from 1 to 3 months,
              with the option of renewal
            </p>
          </div>

          <div className='glass-card  '>
            <h3 className='text-2xl font-semibold text-red-500'>
              Visual Merchandising
            </h3>
            <p>
              We deliver Premium Visual Merchandising services designed to
              elevate your store’s appearance and boost sales. Whether you’re
              transitioning between seasons, Preparing for a store visit,
              Revamping your layout, or opening a new store, we provide full
              visual creation and store transformation solutions
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
