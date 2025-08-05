
import React, { useState, useMemo, useContext } from 'react';
import { AppContext } from '../App';
import { Material } from '../types';

type SortConfig = {
  key: keyof Material;
  direction: 'ascending' | 'descending';
} | null;

const MaterialExplorer: React.FC = () => {
  const { materials } = useContext(AppContext)!;
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  const sortedAndFilteredMaterials = useMemo(() => {
    let filteredMaterials = materials.filter(material =>
      material.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig !== null) {
      filteredMaterials.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return filteredMaterials;
  }, [materials, searchTerm, sortConfig]);

  const requestSort = (key: keyof Material) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: keyof Material) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === 'ascending' ? '▲' : '▼';
  };

  const headers: { key: keyof Material, label: string, unit?: string }[] = [
    { key: 'name', label: 'Material Name' },
    { key: 'density', label: 'Density', unit: 'g/cm³' },
    { key: 'tensileStrength', label: 'Tensile Strength', unit: 'MPa' },
    { key: 'thermalConductivity', label: 'Thermal Cond.', unit: 'W/m·K' },
    { key: 'cost', label: 'Cost', unit: '$/kg' },
    { key: 'recyclability', label: 'Recyclability', unit: '0-1' },
    { key: 'availability', label: 'Availability', unit: '0-100' },
  ];

  return (
    <div className="container mx-auto px-6 py-8 text-white">
      <h1 className="text-3xl font-bold text-primary mb-4">Material Explorer</h1>
      <p className="text-gray-300 mb-6">Browse, search, and sort through our extensive database of engineering materials.</p>
      
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search for a material..."
          className="w-full md:w-1/3 p-2 rounded-lg bg-secondary/50 border border-secondary focus:ring-primary focus:border-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
         <button className="bg-primary text-secondary font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors">
            Upload CSV
        </button>
      </div>

      <div className="overflow-x-auto bg-secondary/30 rounded-lg border border-secondary">
        <table className="w-full text-left">
          <thead className="bg-secondary/50">
            <tr>
              {headers.map(header => (
                <th key={header.key} className="p-3 cursor-pointer" onClick={() => requestSort(header.key)}>
                  {header.label} {getSortIndicator(header.key)} <span className="text-xs text-gray-400">{header.unit}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedAndFilteredMaterials.map((material) => (
              <tr key={material.id} className="border-t border-secondary/50 hover:bg-secondary/40">
                <td className="p-3 font-semibold text-primary">{material.name}</td>
                <td className="p-3">{material.density}</td>
                <td className="p-3">{material.tensileStrength}</td>
                <td className="p-3">{material.thermalConductivity}</td>
                <td className="p-3">${material.cost.toFixed(2)}</td>
                <td className="p-3">{material.recyclability.toFixed(2)}</td>
                <td className="p-3">{material.availability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaterialExplorer;
