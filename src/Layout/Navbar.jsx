import React, { useState } from 'react';
import { NAV_MENU } from '../Components/Navmap';
import { Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import Logo from '../Components/Logo';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bg-black w-full top-0 left-0">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 py-6 shadow-2xl">
        
        {/* Logo */}
        <Logo/>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-white ">
          {NAV_MENU.map((menu) => (
            <li key={menu.name}>
              <Link to={menu.path}>{menu.name}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Language */}
          <select className="bg-transparent border border-white text-white px-2 py-1 rounded">
            <option className="text-black">EN</option>
            <option className="text-black">JP</option>
          </select>

          {/* GitHub */}
          <a
            href="https://github.com/binaricat/Netcatty"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white border border-white px-3 py-1 rounded hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>

          {/* Download */}
          <button className="bg-green-500 px-4 py-1 rounded text-white hover:bg-green-600 transition">
            Download
          </button>

        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setOpen(!open)}>
            {open ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-5 bg-black text-white py-6">
          
          {NAV_MENU.map((menu) => (
            <Link
              key={menu.name}
              to={menu.path}
              onClick={() => setOpen(false)}
            >
              {menu.name}
            </Link>
          ))}

          <select className="bg-transparent border border-white px-2 py-1 rounded">
            <option className="text-black">EN</option>
            <option className="text-black">JP</option>
          </select>

          <a href="https://github.com/binaricat/Netcatty">GitHub</a>

          <button className="bg-green-500 px-4 py-2 rounded">
            Download
          </button>

        </div>
      )}
    </div>
  );
};

export default Navbar;