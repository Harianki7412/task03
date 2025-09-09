import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './index.css';
import Logo from './components/Logo';

function App() {
  return (
    <div className="bg-black text-white font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
       <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center">
      <Logo />
    </div>
    </div>

  );
}

export default App;