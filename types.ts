
export enum ProductionStage {
  RAW_MATERIAL = 'Raw Material Preparation',
  MIXING = 'Mixing',
  BAKING = 'Baking (Heat Zone)',
  COOLING = 'Cooling (Cold Zone)',
  DECORATION = 'Decoration & Cream Filling',
  QUALITY_CHECK = 'Quality Checking',
  DISPATCH = 'Packaging / Dispatch'
}

export enum ZoneType {
  AMBIENT = 'Ambient',
  HEAT = 'Heat',
  COLD = 'Cold'
}

export interface StageConfig {
  id: ProductionStage;
  minTime: number; // minutes
  maxTime: number; // minutes
  zone: ZoneType;
  order: number;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  currentLoad: number; // kg
  stepsToday: number;
  currentZone: ZoneType;
  isAvailable: boolean;
  shiftStart: string;
  shiftEnd: string;
  status: 'active' | 'break' | 'off-duty';
}

export interface Batch {
  id: string;
  name: string;
  startTime: string;
  currentStage: ProductionStage;
  stageStartTime: string;
  status: 'active' | 'paused' | 'completed' | 'delayed';
  history: {
    stage: ProductionStage;
    startTime: string;
    endTime: string | null;
  }[];
}

export interface Alert {
  id: string;
  timestamp: string;
  type: 'safety' | 'process' | 'zone' | 'inventory';
  severity: 'low' | 'medium' | 'high';
  message: string;
  isResolved: boolean;
}

export interface RawMaterial {
  id: string;
  name: string;
  category: 'Dry' | 'Liquid' | 'Perishable' | 'Toppings';
  currentStock: number;
  maxStock: number;
  unit: string;
  lowStockThreshold: number;
  color: string;
}
