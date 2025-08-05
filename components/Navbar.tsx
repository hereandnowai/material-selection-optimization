
import React from 'react';
import { NavLink } from 'react-router-dom';
import { BRAND_INFO } from '../constants';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Material Explorer', path: '/explorer' },
  { name: 'AI Optimizer', path: '/optimizer' },
  { name: 'Simulation', path: '/simulation' },
  { name: 'Report', path: '/report' },
];

const Navbar: React.FC = () => {
  return (
    <nav className="bg-secondary/30 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img src={BRAND_INFO.logo.title} alt="HERE AND NOW AI Logo" className="h-10 w-auto" />
        </div>
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? 'bg-primary text-secondary font-bold'
                    : 'text-gray-300 hover:bg-secondary/50 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
        <div className="md:hidden">
          {/* Mobile menu button can be added here */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
