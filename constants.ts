
import { Material } from './types';

export const BRAND_INFO = {
    organizationShortName: "HERE AND NOW AI",
    organizationLongName: "HERE AND NOW AI - Artificial Intelligence Research Institute",
    website: "https://hereandnowai.com",
    email: "info@hereandnowai.com",
    mobile: "+91 996 296 1000",
    slogan: "Designed with passion for innovation",
    colors: {
        primary: "#FFDF00",
        secondary: "#004040",
    },
    logo: {
        title: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png",
    },
    socialMedia: {
        linkedin: "https://www.linkedin.com/company/hereandnowai/",
        github: "https://github.com/hereandnowai",
        x: "https://x.com/hereandnow_ai",
    },
};

export const MOCK_MATERIALS: Material[] = [
  { id: 1, name: 'Aluminum 6061', density: 2.7, tensileStrength: 310, thermalConductivity: 167, electricalResistivity: 3.7e-6, cost: 3, recyclability: 0.9, availability: 95, type: 'Metal', useCase: 'Aerospace' },
  { id: 2, name: 'Titanium Ti-6Al-4V', density: 4.43, tensileStrength: 950, thermalConductivity: 6.7, electricalResistivity: 1.7e-4, cost: 50, recyclability: 0.8, availability: 70, type: 'Metal', useCase: 'Aerospace' },
  { id: 3, name: 'Steel AISI 304', density: 8.0, tensileStrength: 515, thermalConductivity: 16.2, electricalResistivity: 7.2e-5, cost: 2, recyclability: 0.85, availability: 98, type: 'Metal', useCase: 'Construction' },
  { id: 4, name: 'Polycarbonate (PC)', density: 1.2, tensileStrength: 60, thermalConductivity: 0.2, electricalResistivity: 1e16, cost: 4, recyclability: 0.4, availability: 90, type: 'Polymer', useCase: 'Electronics' },
  { id: 5, name: 'ABS Plastic', density: 1.06, tensileStrength: 40, thermalConductivity: 0.17, electricalResistivity: 2e16, cost: 2.5, recyclability: 0.3, availability: 99, type: 'Polymer', useCase: 'Automotive' },
  { id: 6, name: 'Carbon Fiber Composite', density: 1.6, tensileStrength: 600, thermalConductivity: 5.0, electricalResistivity: 1.5e-3, cost: 30, recyclability: 0.1, availability: 60, type: 'Composite', useCase: 'Aerospace' },
  { id: 7, name: 'Alumina (Al2O3)', density: 3.9, tensileStrength: 300, thermalConductivity: 30, electricalResistivity: 1e16, cost: 8, recyclability: 0.05, availability: 75, type: 'Ceramic', useCase: 'Medical' },
  { id: 8, name: 'Silicone Rubber', density: 1.2, tensileStrength: 10, thermalConductivity: 0.25, electricalResistivity: 1e15, cost: 7, recyclability: 0.2, availability: 88, type: 'Polymer', useCase: 'Medical' },
  { id: 9, name: 'Magnesium Alloy AZ91D', density: 1.81, tensileStrength: 230, thermalConductivity: 72, electricalResistivity: 1.7e-5, cost: 5, recyclability: 0.95, availability: 65, type: 'Metal', useCase: 'Automotive' },
  { id: 10, name: 'PEEK', density: 1.32, tensileStrength: 100, thermalConductivity: 0.25, electricalResistivity: 1e16, cost: 80, recyclability: 0.15, availability: 50, type: 'Polymer', useCase: 'Aerospace' },
  { id: 11, name: 'Borosilicate Glass', density: 2.23, tensileStrength: 70, thermalConductivity: 1.2, electricalResistivity: 1e8, cost: 6, recyclability: 0.9, availability: 85, type: 'Ceramic', useCase: 'Electronics' },
  { id: 12, name: 'Kevlar Composite', density: 1.44, tensileStrength: 3620, thermalConductivity: 0.04, electricalResistivity: 1e10, cost: 40, recyclability: 0.05, availability: 40, type: 'Composite', useCase: 'Aerospace' },
  { id: 13, name: 'Copper C110', density: 8.94, tensileStrength: 220, thermalConductivity: 385, electricalResistivity: 1.72e-6, cost: 9, recyclability: 0.95, availability: 97, type: 'Metal', useCase: 'Electronics' },
  { id: 14, name: 'PVC', density: 1.38, tensileStrength: 52, thermalConductivity: 0.19, electricalResistivity: 1e16, cost: 1.5, recyclability: 0.25, availability: 99, type: 'Polymer', useCase: 'Construction' },
  { id: 15, name: 'Zirconia (ZrO2)', density: 5.68, tensileStrength: 1200, thermalConductivity: 2, electricalResistivity: 1e12, cost: 100, recyclability: 0.0, availability: 30, type: 'Ceramic', useCase: 'Medical' },
  { id: 16, name: 'Epoxy-Glass Composite', density: 1.9, tensileStrength: 400, thermalConductivity: 0.3, electricalResistivity: 1e14, cost: 15, recyclability: 0.1, availability: 80, type: 'Composite', useCase: 'Automotive' },
  { id: 17, name: 'Inconel 718', density: 8.19, tensileStrength: 1100, thermalConductivity: 11.4, electricalResistivity: 1.25e-4, cost: 60, recyclability: 0.8, availability: 55, type: 'Metal', useCase: 'Aerospace' },
  { id: 18, name: 'PET', density: 1.38, tensileStrength: 75, thermalConductivity: 0.24, electricalResistivity: 1e16, cost: 1.8, recyclability: 0.6, availability: 98, type: 'Polymer', useCase: 'Construction' },
  { id: 19, name: 'Silicon Nitride (Si3N4)', density: 3.44, tensileStrength: 700, thermalConductivity: 30, electricalResistivity: 1e13, cost: 120, recyclability: 0.0, availability: 25, type: 'Ceramic', useCase: 'Automotive' },
  { id: 20, name: 'Concrete', density: 2.4, tensileStrength: 3, thermalConductivity: 1.7, electricalResistivity: 1e4, cost: 0.1, recyclability: 0.7, availability: 100, type: 'Ceramic', useCase: 'Construction' },
];
