import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Home from './Pages/Home/Home';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';

function App() {
  return (
    <>
      <div className='bg-[#050816] '>
        {/* Navbar */}
        <Navbar />
        <Home />
        <Footer/>
      </div>
    </>
  );
}

export default App;
