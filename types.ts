
export interface Material {
  id: number;
  name: string;
  density: number; // g/cm³
  tensileStrength: number; // MPa
  thermalConductivity: number; // W/m·K
  electricalResistivity: number; // Ohm·cm
  cost: number; // per kg
  recyclability: number; // 0-1
  availability: number; // 0-100
  type: 'Metal' | 'Polymer' | 'Ceramic' | 'Composite';
  useCase: 'Aerospace' | 'Automotive' | 'Electronics' | 'Construction' | 'Medical';
}

export interface DesignInput {
  minStrength: number;
  maxCost: number;
  maxWeight: number; // in kg
  environment: 'Ambient' | 'High Heat' | 'Cold' | 'Corrosive' | 'Fatigue';
  materialType: 'Any' | 'Metal' | 'Polymer' | 'Ceramic' | 'Composite';
  useCase: 'Any' | 'Aerospace' | 'Automotive' | 'Electronics' | 'Construction' | 'Medical';
}

export interface Weights {
  performance: number;
  cost: number;
  sustainability: number;
  availability: number;
}

export interface Recommendation extends Material {
  score: number;
  reasoning: string;
  risk: string;
}

export type AppView = 'home' | 'explorer' | 'optimizer' | 'simulation' | 'report';

export type AppContextType = {
  materials: Material[];
  setMaterials: (materials: Material[]) => void;
  designInput: DesignInput;
  setDesignInput: React.Dispatch<React.SetStateAction<DesignInput>>;
  weights: Weights;
  setWeights: React.Dispatch<React.SetStateAction<Weights>>;
  recommendations: Recommendation[];
  setRecommendations: React.Dispatch<React.SetStateAction<Recommendation[]>>;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  runOptimizer: () => Promise<void>;
};
