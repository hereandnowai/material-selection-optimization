
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { Recommendation } from '../types';

interface MaterialRadarChartProps {
  data: Recommendation[];
}

const properties = [
  { name: 'Strength', dataKey: 'tensileStrength', max: 1500 },
  { name: 'Lightness', dataKey: 'density', max: 10 }, // Inverted scale
  { name: 'Cost Eff.', dataKey: 'cost', max: 150 }, // Inverted scale
  { name: 'Sustainability', dataKey: 'recyclability', max: 1 },
  { name: 'Availability', dataKey: 'availability', max: 100 },
];

const MaterialRadarChart: React.FC<MaterialRadarChartProps> = ({ data }) => {
  const chartData = properties.map(p => {
    const entry: { [key: string]: any } = { property: p.name };
    data.forEach(material => {
      let value = material[p.dataKey as keyof Recommendation] as number;
      // Normalize and invert where lower is better
      if (p.dataKey === 'density' || p.dataKey === 'cost') {
        value = p.max - value;
      }
      entry[material.name] = (value / p.max) * 100;
    });
    return entry;
  });

  const colors = ['#FFDF00', '#007a7a', '#ff9900'];

  return (
    <div className="w-full h-96 bg-secondary/30 rounded-xl p-4 border border-secondary">
      <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#6b7280" />
          <PolarAngleAxis dataKey="property" tick={{ fill: '#d1d5db', fontSize: 14 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'transparent' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0d1a1a',
              borderColor: '#004040',
              color: '#ffffff'
            }}
            formatter={(value, name) => [`${(value as number).toFixed(0)}%`, name]}
          />
          <Legend wrapperStyle={{ color: '#ffffff' }}/>
          {data.map((material, index) => (
            <Radar
              key={material.id}
              name={material.name}
              dataKey={material.name}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.4}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MaterialRadarChart;
