import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faBoxesStacked } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  return (
    <footer className='container mx-auto px-4 py-10'>
      <div className='rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8'>
        <div className='grid md:grid-cols-3 gap-10'>
          {/* Logo */}
          <div>
            <div className='flex items-center gap-3 mb-4'>
              <FontAwesomeIcon
                icon={faBoxesStacked}
                className='text-red-500 text-2xl'
              />

              <h2 className='text-2xl font-bold text-white'>AYTAIL</h2>
            </div>

            <p className='text-gray-400 leading-relaxed'>
              Any Service, Any Vision,
              <br />
              Any Solution, Anytime.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Quick Links</h3>

            <ul className='space-y-3 text-gray-400'>
              <li>
                <a href='#services' className='hover:text-red-500 transition'>
                  Services
                </a>
              </li>
              <li>
                <a
                  href='#recruitment'
                  className='hover:text-red-500 transition'
                >
                  Recruitment
                </a>
              </li>

              <li>
                <a href='#staff' className='hover:text-red-500 transition'>
                  Staff
                </a>
              </li>

              <li>
                <a href='#contact' className='hover:text-red-500 transition'>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Contact</h3>

            <div className='flex gap-4'>
              <a
                href='https://wa.me/201155660831'
                target='_blank'
                rel='noreferrer'
                className='w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center hover:bg-green-500 transition'
              >
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  className='text-white text-xl'
                />
              </a>

              <a
                href='https://www.linkedin.com/company/aytail-company/'
                target='_blank'
                rel='noreferrer'
                className='w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center hover:bg-blue-500 transition'
              >
                <FontAwesomeIcon
                  icon={faLinkedin}
                  className='text-white text-xl'
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className='border-t border-white/10 mt-8 pt-6 text-center'>
          <p className='text-gray-500 text-sm'>
            © {new Date().getFullYear()} AYTAIL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
