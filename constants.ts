
import { ProductionStage, ZoneType, StageConfig, Worker, Batch, RawMaterial } from './types';

export const STAGE_CONFIGS: Record<ProductionStage, StageConfig> = {
  [ProductionStage.RAW_MATERIAL]: { id: ProductionStage.RAW_MATERIAL, minTime: 10, maxTime: 15, zone: ZoneType.AMBIENT, order: 0 },
  [ProductionStage.MIXING]: { id: ProductionStage.MIXING, minTime: 15, maxTime: 20, zone: ZoneType.AMBIENT, order: 1 },
  [ProductionStage.BAKING]: { id: ProductionStage.BAKING, minTime: 25, maxTime: 35, zone: ZoneType.HEAT, order: 2 },
  [ProductionStage.COOLING]: { id: ProductionStage.COOLING, minTime: 20, maxTime: 30, zone: ZoneType.COLD, order: 3 },
  [ProductionStage.DECORATION]: { id: ProductionStage.DECORATION, minTime: 15, maxTime: 25, zone: ZoneType.AMBIENT, order: 4 },
  [ProductionStage.QUALITY_CHECK]: { id: ProductionStage.QUALITY_CHECK, minTime: 5, maxTime: 10, zone: ZoneType.AMBIENT, order: 5 },
  [ProductionStage.DISPATCH]: { id: ProductionStage.DISPATCH, minTime: 5, maxTime: 10, zone: ZoneType.AMBIENT, order: 6 },
};

export const INITIAL_WORKERS: Worker[] = [
  { id: 'W001', name: 'John Doe', role: 'Mixer Specialist', currentLoad: 2, stepsToday: 1850, currentZone: ZoneType.AMBIENT, isAvailable: true, shiftStart: '06:00', shiftEnd: '14:00', status: 'active' },
  { id: 'W002', name: 'Jane Smith', role: 'Baking Operator', currentLoad: 0, stepsToday: 1200, currentZone: ZoneType.HEAT, isAvailable: true, shiftStart: '08:00', shiftEnd: '16:00', status: 'active' },
  { id: 'W003', name: 'Mike Ross', role: 'Cooling Supervisor', currentLoad: 0, stepsToday: 2100, currentZone: ZoneType.COLD, isAvailable: true, shiftStart: '08:00', shiftEnd: '16:00', status: 'break' },
  { id: 'W004', name: 'Sarah Connor', role: 'QC Specialist', currentLoad: 1, stepsToday: 900, currentZone: ZoneType.AMBIENT, isAvailable: true, shiftStart: '09:00', shiftEnd: '17:00', status: 'active' },
  { id: 'W005', name: 'James Gordon', role: 'Packaging', currentLoad: 4, stepsToday: 1980, currentZone: ZoneType.AMBIENT, isAvailable: true, shiftStart: '06:00', shiftEnd: '14:00', status: 'active' },
  { id: 'W006', name: 'Arthur Curry', role: 'Storage Hand', currentLoad: 0, stepsToday: 400, currentZone: ZoneType.AMBIENT, isAvailable: false, shiftStart: '14:00', shiftEnd: '22:00', status: 'off-duty' },
];

export const INITIAL_BATCHES: Batch[] = [
  {
    id: 'B-2024-001',
    name: 'Chocolate Fudge Cake 2kg',
    startTime: new Date(Date.now() - 3600000).toISOString(),
    currentStage: ProductionStage.BAKING,
    stageStartTime: new Date(Date.now() - 1800000).toISOString(),
    status: 'active',
    history: [
      { stage: ProductionStage.RAW_MATERIAL, startTime: new Date(Date.now() - 3600000).toISOString(), endTime: new Date(Date.now() - 3000000).toISOString() },
      { stage: ProductionStage.MIXING, startTime: new Date(Date.now() - 3000000).toISOString(), endTime: new Date(Date.now() - 1800000).toISOString() }
    ]
  },
  {
    id: 'B-2024-002',
    name: 'Strawberry Velvet 1kg',
    startTime: new Date(Date.now() - 1200000).toISOString(),
    currentStage: ProductionStage.RAW_MATERIAL,
    stageStartTime: new Date(Date.now() - 1200000).toISOString(),
    status: 'active',
    history: []
  }
];

export const INITIAL_INVENTORY: RawMaterial[] = [
  { id: 'RM001', name: 'All-Purpose Flour', category: 'Dry', currentStock: 450, maxStock: 1000, unit: 'kg', lowStockThreshold: 200, color: 'bg-amber-500' },
  { id: 'RM002', name: 'Granulated Sugar', category: 'Dry', currentStock: 280, maxStock: 800, unit: 'kg', lowStockThreshold: 150, color: 'bg-slate-300' },
  { id: 'RM003', name: 'Cocoa Powder', category: 'Dry', currentStock: 45, maxStock: 150, unit: 'kg', lowStockThreshold: 50, color: 'bg-orange-900' },
  { id: 'RM004', name: 'Whole Milk', category: 'Liquid', currentStock: 120, maxStock: 200, unit: 'L', lowStockThreshold: 40, color: 'bg-sky-400' },
  { id: 'RM005', name: 'Fresh Cream', category: 'Liquid', currentStock: 85, maxStock: 100, unit: 'L', lowStockThreshold: 20, color: 'bg-pink-300' },
  { id: 'RM006', name: 'Butter (Unsalted)', category: 'Perishable', currentStock: 18, maxStock: 100, unit: 'kg', lowStockThreshold: 25, color: 'bg-yellow-400' },
  { id: 'RM007', name: 'Eggs (Dozen)', category: 'Perishable', currentStock: 140, maxStock: 500, unit: 'doz', lowStockThreshold: 100, color: 'bg-orange-200' },
];

export const SAFETY_LIMITS = {
  MAX_LOAD: 5, // kg
  MAX_STEPS: 2000,
  ALLOW_OVERSTEP_IF_LOW_AVAL: true,
};
