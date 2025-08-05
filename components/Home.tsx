
import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex-grow container mx-auto px-6 py-16 text-white">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Welcome to the <span className="text-primary">Material Selection Optimizer</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
          Intelligently analyze engineering material properties and receive AI-driven recommendations for the best-suited, cost-effective, and sustainable materials for your designs.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/optimizer"
            className="inline-block bg-primary text-secondary font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300"
          >
            Get Started
          </Link>
          <Link
            to="/explorer"
            className="inline-block bg-secondary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-teal-800 transition-transform transform hover:scale-105 duration-300"
          >
            Explore Materials
          </Link>
        </div>
      </div>
      
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-secondary/30 p-6 rounded-xl border border-secondary">
          <h3 className="text-xl font-bold text-primary mb-2">Upload & Compare</h3>
          <p className="text-gray-400">Easily upload design constraints and compare material properties in a comprehensive, sortable database.</p>
        </div>
        <div className="bg-secondary/30 p-6 rounded-xl border border-secondary">
          <h3 className="text-xl font-bold text-primary mb-2">AI-Powered Ranking</h3>
          <p className="text-gray-400">Leverage our AI optimizer to rank materials based on your unique priorities for performance, cost, and sustainability.</p>
        </div>
        <div className="bg-secondary/30 p-6 rounded-xl border border-secondary">
          <h3 className="text-xl font-bold text-primary mb-2">Simulate & Export</h3>
          <p className="text-gray-400">Simulate material behavior under various conditions and export a full analysis report for your records.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
