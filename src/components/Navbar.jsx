import React from 'react';


function Navbar() {

  return (
    <nav className="flex items-center justify-evenly p-6 md:p-8 bg-black">
      <div className="flex items-center space-x-2">
        <span className="text-xl md:text-2xl font-bold text-white nav-item">Leo9</span>
      </div>
      <div className="flex items-center space-x-4 md:space-x-8">
        <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hidden md:inline-block">Work</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hidden md:inline-block">Services</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hidden md:inline-block">Clients</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hidden md:inline-block">About</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hidden md:inline-block">Knowledge</a>
      </div>
        <button className="bg-white text-black px-4 md:px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition-colors duration-300">
          Contact
        </button>
    </nav>
  )
}

export default Navbar
