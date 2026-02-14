
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  ClipboardList, 
  AlertTriangle, 
  History, 
  BarChart3,
  Flame,
  Snowflake,
  Package,
  Activity,
  LogOut,
  ChevronRight,
  ShieldAlert,
  Droplets,
  Zap,
  Box,
  TrendingDown,
  Warehouse,
  Clock,
  UserCheck,
  Coffee,
  Moon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area
} from 'recharts';

import { ProductionStage, ZoneType, Batch, Worker, Alert, RawMaterial } from './types';
import { STAGE_CONFIGS, INITIAL_WORKERS, INITIAL_BATCHES, SAFETY_LIMITS, INITIAL_INVENTORY } from './constants';

// --- Sub-components ---

const VibrantCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/50 backdrop-blur-sm transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${className}`}>
    {children}
  </div>
);

const StatCard: React.FC<{ title: string; value: string | number; subtitle?: string; icon: React.ReactNode; gradient: string }> = ({ 
  title, value, subtitle, icon, gradient 
}) => (
  <VibrantCard className="p-6 flex items-center gap-5 overflow-hidden relative group">
    <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-10 transition-transform group-hover:scale-110 ${gradient.split(' ')[1]}`}></div>
    <div className={`p-4 rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
      {icon}
    </div>
    <div className="relative z-10">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-black text-slate-800 tracking-tight">{value}</h3>
        {subtitle && <span className="text-[10px] font-bold text-slate-400">{subtitle}</span>}
      </div>
    </div>
  </VibrantCard>
);

const InventoryGauge: React.FC<{ material: RawMaterial }> = ({ material }) => {
  const stockRatio = (material.currentStock / material.maxStock) * 100;
  const isLow = material.currentStock <= material.lowStockThreshold;

  return (
    <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 group">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h5 className="text-sm font-bold text-slate-700">{material.name}</h5>
          <span className="text-[10px] text-slate-400 font-medium uppercase">{material.category}</span>
        </div>
        <div className={`p-1.5 rounded-lg ${material.color} bg-opacity-20`}>
          <Box size={14} className={material.color.replace('bg-', 'text-')} />
        </div>
      </div>
      
      <div className="flex justify-between items-end mb-2">
        <span className={`text-lg font-black ${isLow ? 'text-rose-500' : 'text-slate-800'}`}>
          {material.currentStock} 
          <span className="text-[10px] ml-1 text-slate-400 uppercase">{material.unit}</span>
        </span>
        <span className="text-[10px] font-bold text-slate-400">/ {material.maxStock} {material.unit}</span>
      </div>

      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ease-out rounded-full ${isLow ? 'bg-rose-500' : 'bg-indigo-500'}`}
          style={{ width: `${stockRatio}%` }}
        ></div>
      </div>
      
      {isLow && (
        <div className="mt-2 flex items-center gap-1 text-rose-500 animate-pulse">
          <TrendingDown size={10} strokeWidth={3} />
          <span className="text-[9px] font-black uppercase tracking-tighter">Low Stock Warning</span>
        </div>
      )}
    </div>
  );
};

const WorkerDetailCard: React.FC<{ worker: Worker }> = ({ worker }) => {
  const stepRatio = (worker.stepsToday / SAFETY_LIMITS.MAX_STEPS) * 100;
  const loadRatio = (worker.currentLoad / SAFETY_LIMITS.MAX_LOAD) * 100;

  const getStatusIcon = () => {
    switch (worker.status) {
      case 'active': return <UserCheck className="text-emerald-500" size={16} />;
      case 'break': return <Coffee className="text-amber-500" size={16} />;
      case 'off-duty': return <Moon className="text-slate-400" size={16} />;
    }
  };

  const getStatusBg = () => {
    switch (worker.status) {
      case 'active': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'break': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'off-duty': return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <VibrantCard className="p-6">
      <div className="flex justify-between items-start mb-6">
        <div className="flex gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border-2 border-white shadow-sm flex items-center justify-center font-black text-slate-500 text-lg">
            {worker.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h4 className="text-lg font-black text-slate-800 leading-none mb-1">{worker.name}</h4>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{worker.role}</p>
            <div className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest ${getStatusBg()}`}>
              {getStatusIcon()}
              {worker.status}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-1.5 text-slate-500 mb-1">
            <Clock size={12} />
            <span className="text-[11px] font-black tracking-tighter uppercase">Shift</span>
          </div>
          <p className="text-sm font-black text-slate-800">{worker.shiftStart} - {worker.shiftEnd}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Load Capacity</span>
            <span className={`text-xs font-black ${worker.currentLoad >= SAFETY_LIMITS.MAX_LOAD ? 'text-rose-500' : 'text-slate-700'}`}>{worker.currentLoad}kg / 5kg</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${worker.currentLoad >= SAFETY_LIMITS.MAX_LOAD ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]' : 'bg-indigo-500'}`} style={{ width: `${loadRatio}%` }}></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Movement (Steps)</span>
            <span className={`text-xs font-black ${worker.stepsToday > SAFETY_LIMITS.MAX_STEPS ? 'text-rose-500' : 'text-slate-700'}`}>{worker.stepsToday} / 2k</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${worker.stepsToday > SAFETY_LIMITS.MAX_STEPS ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]' : 'bg-emerald-500'}`} style={{ width: `${Math.min(stepRatio, 100)}%` }}></div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${worker.currentZone === ZoneType.HEAT ? 'bg-orange-500' : worker.currentZone === ZoneType.COLD ? 'bg-blue-500' : 'bg-slate-400'}`}></div>
          <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Current Zone: {worker.currentZone}</span>
        </div>
        <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-indigo-600">
          <Settings size={14} />
        </button>
      </div>
    </VibrantCard>
  );
};

const BatchTimeline: React.FC<{ batch: Batch }> = ({ batch }) => {
  return (
    <VibrantCard className="p-6 mb-6">
      <div className="flex justify-between items-start mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-xl font-black text-slate-800">{batch.name}</h4>
            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md font-bold uppercase tracking-wider">{batch.id}</span>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <Activity size={12} /> Last updated: {new Date(batch.stageStartTime).toLocaleTimeString()}
          </p>
        </div>
        <div className={`px-4 py-1.5 rounded-xl text-xs font-black tracking-widest ${
          batch.status === 'active' ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 
          batch.status === 'delayed' ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.3)]' : 'bg-slate-200 text-slate-600'
        }`}>
          {batch.status.toUpperCase()}
        </div>
      </div>

      <div className="relative pt-2 pb-8">
        <div className="absolute top-6 left-0 right-0 h-1.5 bg-slate-100 rounded-full -z-0"></div>
        <div className="flex justify-between relative z-10">
          {Object.values(STAGE_CONFIGS).sort((a, b) => a.order - b.order).map((stage) => {
            const isCompleted = STAGE_CONFIGS[batch.currentStage].order > stage.order;
            const isCurrent = batch.currentStage === stage.id;
            
            return (
              <div key={stage.id} className="flex flex-col items-center group flex-1">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border-4 transition-all duration-500 ${
                  isCompleted ? 'bg-emerald-500 border-emerald-100 text-white rotate-12' :
                  isCurrent ? 'bg-white border-indigo-500 text-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)] scale-125' :
                  'bg-white border-slate-100 text-slate-300'
                }`}>
                  {isCompleted ? <Activity size={18} /> : stage.order + 1}
                </div>
                <div className="mt-4 text-center px-2">
                  <p className={`text-[10px] font-black uppercase tracking-tighter ${
                    isCurrent ? 'text-indigo-600' : 'text-slate-400'
                  }`}>
                    {stage.id.split(' ')[0]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </VibrantCard>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'batches' | 'workers' | 'reports'>('dashboard');
  const [inventory, setInventory] = useState<RawMaterial[]>(INITIAL_INVENTORY);
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const isAdmin = true;

  // Mocked analytics data
  const storageCategoryData = useMemo(() => [
    { name: 'Dry Goods', value: inventory.filter(i => i.category === 'Dry').reduce((acc, curr) => acc + (curr.currentStock / curr.maxStock) * 100, 0) / inventory.filter(i => i.category === 'Dry').length },
    { name: 'Liquids', value: inventory.filter(i => i.category === 'Liquid').reduce((acc, curr) => acc + (curr.currentStock / curr.maxStock) * 100, 0) / inventory.filter(i => i.category === 'Liquid').length },
    { name: 'Perishable', value: inventory.filter(i => i.category === 'Perishable').reduce((acc, curr) => acc + (curr.currentStock / curr.maxStock) * 100, 0) / inventory.filter(i => i.category === 'Perishable').length },
  ], [inventory]);

  const productivityHistory = [
    { name: '08:00', cakes: 12, storage: 95 },
    { name: '10:00', cakes: 24, storage: 88 },
    { name: '12:00', cakes: 48, storage: 82 },
    { name: '14:00', cakes: 35, storage: 75 },
    { name: '16:00', cakes: 62, storage: 68 },
    { name: '18:00', cakes: 54, storage: 64 },
    { name: '20:00', cakes: 40, storage: 60 },
  ];

  // Safety & Inventory Alert Logic
  useEffect(() => {
    const checkSystems = () => {
      const newAlerts: Alert[] = [];
      
      // Inventory alerts
      inventory.forEach(item => {
        if (item.currentStock <= item.lowStockThreshold) {
          newAlerts.push({
            id: `inv-${item.id}-${Date.now()}`,
            timestamp: new Date().toISOString(),
            type: 'inventory',
            severity: item.currentStock === 0 ? 'high' : 'medium',
            message: `Critical Stock Level: ${item.name} (${item.currentStock}${item.unit})`,
            isResolved: false
          });
        }
      });

      // Worker safety
      workers.forEach(w => {
        if (w.stepsToday > SAFETY_LIMITS.MAX_STEPS) {
          newAlerts.push({
            id: `worker-${w.id}`,
            timestamp: new Date().toISOString(),
            type: 'safety',
            severity: 'high',
            message: `Safety Protocol: Worker ${w.name} exceeded daily step limit.`,
            isResolved: false
          });
        }
      });

      setAlerts(prev => [...newAlerts, ...prev].slice(0, 30));
    };

    const interval = setInterval(checkSystems, 15000);
    return () => clearInterval(interval);
  }, [inventory, workers]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#FBFBFF]">
      {/* Sidebar - Vibrant Gradient */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col relative overflow-hidden">
        {/* Background blobs for vibrancy */}
        <div className="absolute top-0 -left-20 w-64 h-64 bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 -right-20 w-64 h-64 bg-emerald-600 rounded-full blur-[120px] opacity-20"></div>

        <div className="p-8 relative z-10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 rotate-3">
              <Package className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none">CakeOS</h1>
              <span className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em]">Smart Industry</span>
            </div>
          </div>
          
          <nav className="space-y-2">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Control Tower' },
              { id: 'inventory', icon: Warehouse, label: 'Raw Materials' },
              { id: 'batches', icon: ClipboardList, label: 'Live Batches' },
              { id: 'workers', icon: Users, label: 'Workforce' },
              { id: 'reports', icon: BarChart3, label: 'Deep Analytics' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-black transition-all group ${
                  activeTab === item.id 
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-xl shadow-indigo-600/20' 
                    : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'group-hover:text-indigo-400 transition-colors'} />
                {item.label}
                {item.id === 'dashboard' && alerts.length > 0 && (
                  <span className="ml-auto bg-rose-500 text-[10px] px-2 py-0.5 rounded-lg animate-pulse">{alerts.length}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-800/50 relative z-10">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-sm font-black shadow-inner">AD</div>
              <div className="overflow-hidden">
                <p className="text-sm font-black truncate">Chief Engineer</p>
                <p className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase">Admin Verified</p>
              </div>
            </div>
            <button className="mt-4 w-full flex items-center justify-center gap-2 text-slate-500 hover:text-rose-400 text-xs font-black py-2 transition-colors">
              <LogOut size={14} /> SYSTEM LOGOUT
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-indigo-50/50 to-transparent -z-10"></div>

        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-10 flex items-center justify-between z-20">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-black text-slate-800 capitalize tracking-tight">
              {activeTab === 'dashboard' ? 'Control Tower' : activeTab === 'workers' ? 'Workforce Management' : activeTab}
            </h2>
            <div className="flex items-center gap-3 px-4 py-1.5 bg-emerald-50 rounded-2xl border border-emerald-100 shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse"></div>
              <span className="text-[10px] font-black text-emerald-600 tracking-widest uppercase">System Online</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-8 mr-6 pr-8 border-r border-slate-200">
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Shift Strength</span>
                <span className="text-lg font-black text-slate-800 leading-none">{workers.filter(w => w.status !== 'off-duty').length} Active</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Safety Compliance</span>
                <span className="text-lg font-black text-emerald-600 leading-none">99.2%</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Activity size={20} />
              </button>
              <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-200 transition-all relative">
                <AlertTriangle size={20} />
                {alerts.length > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-white text-[8px] font-bold text-white flex items-center justify-center">{alerts.length}</span>}
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 space-y-10">
          
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard title="Active Batches" value={batches.length} icon={<Zap size={24} />} gradient="from-indigo-500 to-indigo-700" />
                <StatCard title="Active Workers" value={workers.filter(w => w.status === 'active').length} icon={<Users size={24} />} gradient="from-emerald-500 to-emerald-700" />
                <StatCard title="Storage Health" value="72%" icon={<Warehouse size={24} />} gradient="from-amber-500 to-amber-600" />
                <StatCard title="System Alerts" value={alerts.length} icon={<AlertTriangle size={24} />} gradient="from-rose-500 to-rose-700" />
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                <div className="xl:col-span-2 space-y-8">
                  <div className="flex justify-between items-end px-2">
                    <h3 className="text-xl font-black text-slate-800">Production Pipeline</h3>
                    <button className="text-[10px] font-black uppercase text-indigo-600" onClick={() => setActiveTab('batches')}>View All Batches</button>
                  </div>
                  {batches.map(batch => <BatchTimeline key={batch.id} batch={batch} />)}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <VibrantCard className="p-8 border-l-8 border-l-rose-500">
                      <div className="flex justify-between mb-6">
                        <Flame size={24} className="text-rose-500" />
                        <span className="text-3xl font-black">182°C</span>
                      </div>
                      <h4 className="font-black text-slate-800">Heat Isolation: Active</h4>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">Safety locks engaged in Baking Zone. No unauthorized personnel crossover detected.</p>
                    </VibrantCard>
                    <VibrantCard className="p-8 border-l-8 border-l-blue-500">
                      <div className="flex justify-between mb-6">
                        <Snowflake size={24} className="text-blue-500" />
                        <span className="text-3xl font-black">4°C</span>
                      </div>
                      <h4 className="font-black text-slate-800">Cold Chain: Stable</h4>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">Cooling Section maintaining optimal frosting temperature. Automated humidity balancing active.</p>
                    </VibrantCard>
                  </div>
                </div>

                <div className="space-y-10">
                  <VibrantCard className="p-6">
                    <h3 className="text-lg font-black text-slate-800 mb-6">Live Shift Feed</h3>
                    <div className="space-y-4">
                      {workers.slice(0, 4).map(w => (
                        <div key={w.id} className="flex items-center justify-between group">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black">{w.name[0]}</div>
                            <div>
                              <p className="text-xs font-black text-slate-800">{w.name}</p>
                              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{w.shiftStart} - {w.shiftEnd}</p>
                            </div>
                          </div>
                          <div className={`w-1.5 h-1.5 rounded-full ${w.status === 'active' ? 'bg-emerald-500' : w.status === 'break' ? 'bg-amber-500' : 'bg-slate-300'}`}></div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setActiveTab('workers')} className="w-full mt-6 py-3 border-2 border-slate-50 rounded-xl text-[10px] font-black uppercase text-indigo-600 hover:bg-slate-50">Manage Workforce</button>
                  </VibrantCard>

                  <VibrantCard className="p-6">
                    <h3 className="text-lg font-black text-slate-800 mb-6">Inventory Health</h3>
                    <div className="space-y-4">
                      {inventory.slice(0, 3).map(item => (
                        <InventoryGauge key={item.id} material={item} />
                      ))}
                    </div>
                  </VibrantCard>
                </div>
              </div>
            </>
          )}

          {activeTab === 'workers' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-3xl font-black text-slate-800">Shift Management</h3>
                  <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Real-time Safety & Attendance Tracking</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white border border-slate-200 px-6 py-3 rounded-2xl flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total On-Shift</span>
                      <span className="text-lg font-black text-slate-800 leading-none">{workers.filter(w => w.status !== 'off-duty').length} Personnel</span>
                    </div>
                    <div className="w-px h-8 bg-slate-100"></div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Availability</span>
                      <span className="text-lg font-black text-emerald-600 leading-none">94%</span>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-indigo-600 rounded-2xl font-black text-xs text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-700">ASSIGN NEW TASK</button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {workers.map(worker => (
                  <WorkerDetailCard key={worker.id} worker={worker} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-3xl font-black text-slate-800">Storage & Logistics</h3>
                  <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Stock Monitoring & Procurement Analytics</p>
                </div>
                <button className="px-6 py-3 bg-indigo-600 rounded-2xl font-black text-xs text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-700">+ ADD MATERIAL</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {inventory.map(item => <VibrantCard key={item.id} className="p-6"><InventoryGauge material={item} /></VibrantCard>)}
              </div>
            </div>
          )}

          {activeTab === 'batches' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h3 className="text-3xl font-black text-slate-800">Production Queue</h3>
               {batches.map(batch => <BatchTimeline key={batch.id} batch={batch} />)}
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-pulse">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-6"><Activity size={48} /></div>
              <h3 className="text-3xl font-black text-slate-800 mb-2 uppercase tracking-tight">Accessing Secure Analytics</h3>
              <p className="text-slate-500 font-bold max-w-sm">Decrypting high-level performance data and factory output metadata for the Industrial Cloud.</p>
            </div>
          )}

        </div>
      </main>

      {/* Global Alert Overlay */}
      {alerts.some(a => !a.isResolved) && (
        <div className="fixed bottom-10 right-10 z-50 animate-in slide-in-from-right-10">
          <div className="p-6 bg-slate-900 border-2 border-rose-500/50 rounded-[2rem] shadow-[0_20px_50px_rgba(244,63,94,0.3)] text-white flex items-center gap-6 backdrop-blur-xl">
            <div className="w-12 h-12 bg-rose-500 rounded-2xl flex items-center justify-center animate-bounce shadow-lg shadow-rose-500/20">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-widest text-rose-500 mb-0.5">Critical System Alert</p>
              <p className="text-xs font-medium text-slate-300">Safety thresholds or stock levels breached.</p>
            </div>
            <button onClick={() => setActiveTab('dashboard')} className="px-6 py-2 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase hover:bg-rose-500 hover:text-white transition-all">INVESTIGATE</button>
          </div>
        </div>
      )}
    </div>
  );
}
