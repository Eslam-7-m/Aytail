import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCubes } from '@fortawesome/free-solid-svg-icons';

const services = [
  {
    title: 'Inventory',
    description: `▪ We provide professional inventory counting services and complete stock management solutions 
tailored to our clients’ needs.
▪ Our inventory services are available through Two different methods:
▪ Digital Inventory Counting
▪ Using advanced Turkish inventory devices and software, ensuring maximum accuracy, fast execution, 
real-time data processing, and professional reporting. This method delivers highly reliable results and 
detailed analytical reports for better inventory control.
▪ Manual Inventory Counting
▪ Using experienced inventory teams and customized Excel sheets to accurately record and verify stock 
quantities. This solution is cost-effective and suitable for businesses that do not require digital inventory 
systems.
▪ Our goal is to deliver accurate inventory results, professional reporting, and efficient inventory 
management regardless of the method selected`,
  },
  {
    title: 'Warehouse Setup',
    description: `▪ Facing challenges in your warehouse operations?
▪ We provide professional warehouse optimization solutions, including:
▪ Location Setup for easy stock tracking.
▪ Stock Mapping and warehouse organization.
▪ Product Categorization by season, category, or brand.
▪ Stock Segregation and inventory control.
▪ Complete stock visibility and reporting.
▪ Whether you need warehouse restructuring, inventory mapping, or better stock 
management, we help you gain full control of your inventory and improve 
operational efficiency.
`,
  },
  {
    title: "Store's Opening",
    description: `▪ Preparing for a new store opening?
▪ We provide complete store opening support, 
from layout planning and merchandise display 
to staffing and operational setup.
▪ Our team ensures your store is professionally 
organized, properly prepared, and ready to 
deliver the best customer experience from day 
one.
▪ Whether it’s a new branch, a relocation, or a store 
revamp, we help you achieve a successful and 
professional opening that reflects your brand 
standards`,
  },
  {
    title: 'E-Commerce & Marketing',
    description: `▪ Looking to grow your e-commerce business?
▪ We provide complete e-commerce solutions to help your brand succeed 
online.
▪ Our services include:
▪ Website Development and Online Store Setup.
▪ Social Media Management and Customer Support.
▪ Digital Marketing and Advertising Campaigns.
▪ Performance Marketing and Lead Generation.
▪ Content Creation and Brand Growth Strategies.
▪ Marketplace and Platform Management.
▪ From building your website to managing your social media, marketing 
campaigns, customer service, and online sales channels, we provide 
everything you need to grow and scale your e-commerce business.
`,
  },
  {
    title: 'Construction & Interior Design',
    description: `▪ Looking to open a new store or renovate an existing one?
▪ Our services include:
▪ Store Construction and Fit-Out Services.
▪ Maintenance and Renovation Projects.
▪ Modern Interior Design Concepts.
▪ Retail Layout Planning and Space Optimization.
▪ Visual Merchandising and Store Presentation Solutions.
▪ Whether you need a new store setup, a stylish interior design, or cost-effective maintenance solutions, our team 
delivers high-quality results that match your brand identity and enhance the customer experience at competitive 
prices`,
  },
  {
    title: 'Expansions',
    description: `▪ Looking to expand your business and open new branches?
▪ We help brands find prime retail locations across Egypt, offering a wide 
range of carefully selected sites in strategic and high-potential areas.
▪ Our services include:
▪ Retail Location Sourcing.
site Selection and Evaluation.
▪ Market and Area Assessment.
▪ Expansion Planning Support.
▪ Negotiation Assistance.
▪ Whether you’re launching your first branch or expanding your retail 
network, we can help you secure the right location with excellent 
visibility, strong commercial potential, and competitive rental rates
`,
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className='container mx-auto px-4 py-24 ' id='services'>
        <div className='flex items-center gap-4 mb-12'>
          <FontAwesomeIcon
            icon={faCubes}
            beatFade
            style={{ color: 'rgb(255, 0, 0)' }}
            className='text-4xl'
          />
          <h2 className='text-5xl font-bold text-white '>
            Our <span className='text-red-500'>Services</span>
          </h2>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {services.map((service) => (
            <div
              key={service.title}
              onClick={() => setSelectedService(service)}
              className='rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-red-500 hover:-translate-y-2 transition-all duration-300 cursor-pointer'
            >
              <h3 className='text-xl font-semibold text-white'>
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {selectedService && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
          onClick={() => setSelectedService(null)}
        >
          <div
            className='w-[90%] max-w-lg rounded-3xl border border-white/10 bg-[#0B0F1A] p-6 md:p-8 text-white flex flex-col max-h-[85vh]'
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className='text-2xl md:text-3xl font-bold text-red-500 mb-4 shrink-0'>
              {selectedService.title}
            </h2>
            <div className='overflow-y-auto pr-2 space-y-2 text-gray-300 flex-1 custom-scrollbar'>
              <ul className='space-y-2'>
                {selectedService.description
                  .split('▪')
                  .filter((item) => item.trim() !== '')
                  .map((item, index) => (
                    <li key={index} className='flex gap-2 items-start'>
                      <span className='text-red-500 mt-1 shrink-0'>•</span>
                      <span className='text-sm md:text-base leading-relaxed'>
                        {item.trim()}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <button
              onClick={() => setSelectedService(null)}
              className='w-full md:w-auto px-6 py-3 bg-red-500 rounded-xl hover:bg-red-600 transition-all duration-300 mt-6 cursor-pointer shrink-0 text-center font-semibold'
            >
              Close
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
