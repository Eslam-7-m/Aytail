import React from 'react';
import aitalLogo from '../../assets/imgs/Aytail.png';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div>
      <nav className='container absolute top-6 left-1/2 z-20 w-[85%]  -translate-x-1/2'>
        <div className='flex items-center justify-between rounded-2xl border border-white/5 bg-white/10 px-6 py-4 backdrop-blur-xl'>
          {/* <h2 className='text-xl font-semibold uppercase '>Aytail</h2> */}
          <h2 className='text-xl font-semibold uppercase bg-gradient-to-r from-red-400 via-red-500 to-red-900 bg-clip-text text-transparent'>
            Aytail
          </h2>
          <img src={aitalLogo} alt='Aytail Logo' className='h-12 w-12' />

          <div className='flex gap-8 text-gray-400'>
            <a
              href='#contact '
              className='hover:text-red-500 transition-all duration-200'
            >
              Contact
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
