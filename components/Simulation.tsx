
import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import { Material } from '../types';

type Environment = 'High Heat' | 'Cold' | 'Corrosive' | 'Fatigue';

const Simulation: React.FC = () => {
    const { materials } = useContext(AppContext)!;
    const [selectedMaterialId, setSelectedMaterialId] = useState<number | null>(materials[0]?.id || null);
    const [environment, setEnvironment] = useState<Environment>('High Heat');
    const [simulationResult, setSimulationResult] = useState<string>('');

    const runSimulation = () => {
        if (!selectedMaterialId) {
            setSimulationResult("Please select a material to simulate.");
            return;
        }

        const material = materials.find(m => m.id === selectedMaterialId)!;
        let result = `Simulating ${material.name} in a ${environment} environment...\n`;

        switch (environment) {
            case 'High Heat':
                if (material.thermalConductivity > 50) {
                    result += "Prediction: Excellent heat dissipation. Low risk of thermal failure.";
                } else if (material.thermalConductivity < 10 && material.type !== 'Ceramic') {
                    result += "Prediction: Poor heat dissipation. High risk of thermal stress or melting. Consider materials with higher thermal conductivity.";
                } else {
                    result += "Prediction: Moderate performance. Monitor for thermal hotspots.";
                }
                break;
            case 'Corrosive':
                 if (material.type === 'Polymer' || material.type === 'Ceramic' || material.name.includes('Stainless') || material.name.includes('Titanium')) {
                    result += "Prediction: High resistance to corrosion. Suitable for this environment.";
                } else {
                    result += "Prediction: Low resistance to corrosion. High risk of degradation. Surface treatment or alternative material recommended.";
                }
                break;
            case 'Fatigue':
                if (material.tensileStrength > 800 && material.type === 'Metal') {
                     result += "Prediction: Excellent fatigue life due to high strength. Well-suited for cyclic loading.";
                } else if (material.type === 'Composite') {
                    result += "Prediction: Good fatigue resistance. Monitor for delamination under high cycle counts.";
                } else {
                     result += "Prediction: Moderate to low fatigue resistance. Risk of failure under cyclic loading. An endurance limit analysis is recommended.";
                }
                break;
            case 'Cold':
                 if (material.type === 'Metal' && !material.name.includes('Steel')) {
                     result += "Prediction: Potential for brittle fracture at low temperatures. Ductile-to-brittle transition temperature should be verified.";
                 } else {
                     result += "Prediction: Likely to maintain properties in cold conditions. Suitable for use.";
                 }
                break;
        }
        setSimulationResult(result);
    };

    return (
        <div className="container mx-auto px-6 py-8 text-white">
            <h1 className="text-3xl font-bold text-primary mb-2">Simulation Mode</h1>
            <p className="text-gray-300 mb-8">Perform "what-if" analyses to predict material behavior under specific conditions.</p>

            <div className="bg-secondary/30 p-8 rounded-xl border border-secondary max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Select Material</label>
                        <select
                            value={selectedMaterialId || ''}
                            onChange={(e) => setSelectedMaterialId(Number(e.target.value))}
                            className="w-full mt-1 p-2 rounded-lg bg-brand-dark border border-secondary focus:ring-primary focus:border-primary"
                        >
                            {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Select Use-Case Simulation</label>
                        <select
                            value={environment}
                            onChange={(e) => setEnvironment(e.target.value as Environment)}
                            className="w-full mt-1 p-2 rounded-lg bg-brand-dark border border-secondary focus:ring-primary focus:border-primary"
                        >
                            <option>High Heat</option>
                            <option>Cold</option>
                            <option>Corrosive</option>
                            <option>Fatigue</option>
                        </select>
                    </div>
                </div>
                
                <button
                    onClick={runSimulation}
                    className="w-full bg-primary text-secondary font-bold py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition-colors duration-300"
                >
                    Run Simulation
                </button>

                {simulationResult && (
                    <div className="mt-8 bg-brand-dark p-6 rounded-lg border border-secondary">
                        <h3 className="font-bold text-lg text-primary mb-2">Simulation Outcome:</h3>
                        <pre className="whitespace-pre-wrap text-gray-300 font-sans">{simulationResult}</pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Simulation;
