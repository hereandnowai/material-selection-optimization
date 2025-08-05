
import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../App';
import { DesignInput, Weights } from '../types';
import Spinner from './Spinner';
import MaterialRadarChart from './RadarChart';

const AIOptimizer: React.FC = () => {
    const context = useContext(AppContext);

    if (!context) {
        return <div>Loading context...</div>;
    }

    const { designInput, setDesignInput, weights, setWeights, recommendations, runOptimizer, isLoading } = context;
    const [weightTotal, setWeightTotal] = useState(100);

    useEffect(() => {
        const total = Object.values(weights).reduce((sum, val) => sum + val, 0);
        setWeightTotal(total);
    }, [weights]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setDesignInput(prev => ({ ...prev, [name]: isNaN(Number(value)) ? value : Number(value) }));
    };
    
    const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const newWeights: Weights = { ...weights, [name]: Number(value) };
        setWeights(newWeights);
    };

    return (
        <div className="container mx-auto px-6 py-8 text-white">
            <h1 className="text-3xl font-bold text-primary mb-2">AI Material Optimizer</h1>
            <p className="text-gray-300 mb-8">Define your design constraints and priorities to get AI-powered material recommendations.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input Form */}
                <div className="lg:col-span-1 bg-secondary/30 p-6 rounded-xl border border-secondary">
                    <h2 className="text-2xl font-bold mb-4">1. Design Constraints</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Min Tensile Strength (MPa)</label>
                            <input type="number" name="minStrength" value={designInput.minStrength} onChange={handleInputChange} className="w-full mt-1 p-2 rounded-lg bg-brand-dark border border-secondary focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Max Cost ($/kg)</label>
                            <input type="number" name="maxCost" value={designInput.maxCost} onChange={handleInputChange} className="w-full mt-1 p-2 rounded-lg bg-brand-dark border border-secondary focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Operating Environment</label>
                            <select name="environment" value={designInput.environment} onChange={handleInputChange} className="w-full mt-1 p-2 rounded-lg bg-brand-dark border border-secondary focus:ring-primary focus:border-primary">
                                <option>Ambient</option><option>High Heat</option><option>Cold</option><option>Corrosive</option><option>Fatigue</option>
                            </select>
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold mt-8 mb-4">2. Importance Weights</h2>
                     <div className="space-y-4">
                        {Object.keys(weights).map((key) => (
                           <div key={key}>
                                <label className="block text-sm font-medium text-gray-300 capitalize">{key}</label>
                                <div className="flex items-center space-x-3">
                                    <input type="range" min="0" max="100" name={key} value={weights[key as keyof Weights]} onChange={handleWeightChange} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-primary" />
                                    <span className="text-primary font-bold w-12 text-right">{weights[key as keyof Weights]}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {weightTotal !== 100 && <p className="text-yellow-400 mt-4 text-sm font-semibold">Warning: Weights should add up to 100%. Current total: {weightTotal}%</p>}

                    <button
                        onClick={runOptimizer}
                        disabled={isLoading || weightTotal !== 100}
                        className="w-full mt-8 bg-primary text-secondary font-bold py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {isLoading ? <Spinner /> : 'Run Optimizer'}
                    </button>
                </div>

                {/* Output Section */}
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">3. Top Recommendations</h2>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-96 bg-secondary/20 rounded-xl"><Spinner size="h-16 w-16" /></div>
                    ) : recommendations.length > 0 ? (
                        <div className="space-y-6">
                            <MaterialRadarChart data={recommendations.slice(0, 3)} />
                            {recommendations.map((rec, index) => (
                                <div key={rec.id} className="bg-secondary/30 p-6 rounded-xl border border-secondary transition-all hover:border-primary">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-2xl font-bold text-primary">{index + 1}. {rec.name}</h3>
                                        <span className="text-sm font-semibold bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full">{rec.risk}</span>
                                    </div>
                                    <p className="mt-3 text-gray-300">{rec.reasoning}</p>
                                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div><span className="font-semibold text-gray-400">Strength:</span> {rec.tensileStrength} MPa</div>
                                        <div><span className="font-semibold text-gray-400">Cost:</span> ${rec.cost.toFixed(2)}/kg</div>
                                        <div><span className="font-semibold text-gray-400">Recyclability:</span> {rec.recyclability.toFixed(2)}</div>
                                        <div><span className="font-semibold text-gray-400">Availability:</span> {rec.availability}%</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col justify-center items-center h-96 bg-secondary/20 rounded-xl text-center p-4">
                            <h3 className="text-xl font-semibold text-gray-300">Your results will appear here.</h3>
                            <p className="text-gray-400 mt-2">Adjust your constraints and run the optimizer to discover the best materials for your project.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIOptimizer;
