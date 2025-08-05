
import React, { useState, createContext, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import MaterialExplorer from './components/MaterialExplorer';
import AIOptimizer from './components/AIOptimizer';
import Simulation from './components/Simulation';
import Report from './components/Report';
import { MOCK_MATERIALS } from './constants';
import { Material, DesignInput, Weights, Recommendation, AppContextType } from './types';
import { getAIReasoning } from './services/geminiService';

export const AppContext = createContext<AppContextType | null>(null);

const App: React.FC = () => {
    const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS);
    const [designInput, setDesignInput] = useState<DesignInput>({
        minStrength: 300,
        maxCost: 50,
        maxWeight: 10,
        environment: 'Ambient',
        materialType: 'Any',
        useCase: 'Any',
    });
    const [weights, setWeights] = useState<Weights>({
        performance: 40,
        cost: 30,
        sustainability: 15,
        availability: 15,
    });
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const runOptimizer = useCallback(async () => {
        setIsLoading(true);

        // 1. Filter materials based on hard constraints
        const filtered = materials.filter(m => 
            m.tensileStrength >= designInput.minStrength && m.cost <= designInput.maxCost
        );

        if (filtered.length === 0) {
            setRecommendations([]);
            setIsLoading(false);
            return;
        }

        // 2. Normalize properties
        const normalize = (val: number, min: number, max: number, invert = false) => {
            if (max === min) return invert ? 1 : 0;
            const normalized = (val - min) / (max - min);
            return invert ? 1 - normalized : normalized;
        };

        const minMax = {
            strength: { min: Math.min(...filtered.map(m => m.tensileStrength)), max: Math.max(...filtered.map(m => m.tensileStrength)) },
            cost: { min: Math.min(...filtered.map(m => m.cost)), max: Math.max(...filtered.map(m => m.cost)) },
            recyclability: { min: Math.min(...filtered.map(m => m.recyclability)), max: Math.max(...filtered.map(m => m.recyclability)) },
            availability: { min: Math.min(...filtered.map(m => m.availability)), max: Math.max(...filtered.map(m => m.availability)) },
        };

        // 3. Score and rank
        const scoredMaterials = filtered.map(m => {
            const scores = {
                performance: normalize(m.tensileStrength, minMax.strength.min, minMax.strength.max),
                cost: normalize(m.cost, minMax.cost.min, minMax.cost.max, true),
                sustainability: normalize(m.recyclability, minMax.recyclability.min, minMax.recyclability.max),
                availability: normalize(m.availability, minMax.availability.min, minMax.availability.max)
            };

            const finalScore = 
                (scores.performance * (weights.performance / 100)) +
                (scores.cost * (weights.cost / 100)) +
                (scores.sustainability * (weights.sustainability / 100)) +
                (scores.availability * (weights.availability / 100));
            
            return { ...m, score: finalScore };
        });

        const ranked = scoredMaterials.sort((a, b) => b.score - a.score).slice(0, 3);
        
        // 4. Get AI reasoning for top 3
        const finalRecommendations = await Promise.all(
            ranked.map(async (rec) => {
                const { reasoning, risk } = await getAIReasoning(rec, designInput, weights);
                return { ...rec, reasoning, risk };
            })
        );
        
        setRecommendations(finalRecommendations);
        setIsLoading(false);
    }, [materials, designInput, weights]);

    const contextValue = {
        materials, setMaterials,
        designInput, setDesignInput,
        weights, setWeights,
        recommendations, setRecommendations,
        isLoading, setIsLoading,
        runOptimizer
    };

    return (
        <AppContext.Provider value={contextValue}>
            <HashRouter>
                <div className="min-h-screen flex flex-col bg-brand-dark">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/explorer" element={<MaterialExplorer />} />
                            <Route path="/optimizer" element={<AIOptimizer />} />
                            <Route path="/simulation" element={<Simulation />} />
                            <Route path="/report" element={<Report />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </HashRouter>
        </AppContext.Provider>
    );
};

export default App;
