import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, ReferenceLine
} from 'recharts';
import { 
  Activity, Thermometer, Gauge, Zap, AlertTriangle, 
  Settings, Server, Wrench, ShieldCheck, CheckCircle,
  LayoutDashboard, FileText, Database, Radio, Anchor
} from 'lucide-react';

// Generates initial history
const generateHistory = () => {
  return Array.from({ length: 40 }, (_, i) => ({
    time: `-${40-i}s`,
    vibration: 2.1 + Math.sin(i * 0.5) * 0.5 + (Math.random() * 0.2),
    temperature: 88 + (i * 0.1) + (Math.random() * 1.5),
    pressure: 4.5 + (Math.random() * 0.1),
    rpm: 1450 + (Math.random() * 20 - 10)
  }));
};

export default function App() {
  const [data, setData] = useState(generateHistory());
  const [rul, setRul] = useState(87.4);
  const [status, setStatus] = useState('NOMINAL');
  const [currentTime, setCurrentTime] = useState(new Date().toISOString());
  
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date().toISOString());
    }, 1000);

    const dataInterval = setInterval(() => {
      setData(prevData => {
        const newData = [...prevData.slice(1)];
        const lastIdx = prevData.length;
        const lastTemp = prevData[prevData.length - 1].temperature;
        
        // Simulating a slight upward drift in temperature over time
        const newTemp = lastTemp + (Math.random() * 0.4 - 0.15);
        const newVib = 2.1 + Math.sin(lastIdx * 0.5) * 0.5 + (Math.random() * 0.3);
        const newRpm = 1450 + (Math.random() * 20 - 10);
        
        newData.push({
          time: new Date().toLocaleTimeString([], { hour12: false, second: '2-digit' }),
          vibration: newVib,
          temperature: newTemp,
          pressure: 4.5 + (Math.random() * 0.1),
          rpm: newRpm
        });
        
        if(newTemp > 94) {
          setStatus('WARNING');
          setRul(prev => Math.max(0, prev - 0.05)); // Accelerated degradation
        } else if (newTemp > 97) {
          setStatus('CRITICAL');
        } else {
          setStatus('NOMINAL');
        }
        
        return newData;
      });
    }, 2000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(dataInterval);
    };
  }, []);

  const currentMetrics = data[data.length - 1];
  const isWarning = status !== 'NOMINAL';

  return (
    <div className="flex h-screen bg-rr-navy text-slate-300 font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="w-16 md:w-64 border-r border-panel-border bg-panel-bg flex flex-col justify-between shrink-0 transition-all duration-300">
        <div>
          <div className="h-16 flex items-center justify-center md:justify-start px-4 md:px-6 border-b border-panel-border">
            <Anchor className="w-6 h-6 text-rr-light shrink-0" />
            <span className="hidden md:block ml-3 font-bold text-white tracking-widest text-sm whitespace-nowrap">MTU SYSTEM</span>
          </div>
          <nav className="p-4 space-y-2">
            <NavItem icon={<LayoutDashboard />} label="EHM Dashboard" active />
            <NavItem icon={<Activity />} label="Predictive Analytics" />
            <NavItem icon={<Wrench />} label="MRO Scheduling" />
            <NavItem icon={<Database />} label="Telemetry Logs" />
            <NavItem icon={<FileText />} label="Reports" />
          </nav>
        </div>
        <div className="p-4 border-t border-panel-border">
          <NavItem icon={<Settings />} label="Configuration" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        
        {/* Top Header Bar */}
        <header className="h-16 border-b border-panel-border bg-panel-bg flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center space-x-4 md:space-x-6 min-w-0 overflow-hidden">
            <div className="truncate">
              <h1 className="text-sm font-semibold text-white uppercase tracking-wider truncate">Engine: MTU-16V-4000-M90</h1>
              <div className="flex items-center text-xs mt-0.5 space-x-2 md:space-x-4 text-rr-silver">
                <span className="flex items-center shrink-0"><Radio className="w-3 h-3 mr-1 text-health-green shrink-0" /> LINK ACTIVE</span>
                <span className="mono-data truncate">{currentTime}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center ml-4 shrink-0">
            <div className={`px-3 py-1 rounded border text-xs font-bold tracking-widest ${
              status === 'NOMINAL' ? 'bg-health-green/10 border-health-green/50 text-health-green' : 
              status === 'WARNING' ? 'bg-mtu-orange/10 border-mtu-orange/50 text-mtu-orange animate-pulse' : 
              'bg-alert-red/10 border-alert-red/50 text-alert-red animate-pulse'
            }`}>
              SYS: {status}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          <div className="grid grid-cols-12 gap-4 md:gap-6 max-w-[1600px] mx-auto">
            
            {/* Top Row: KPIs */}
            <div className="col-span-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <DataBox title="RUL (PREDICTED)" value={`${rul.toFixed(1)}%`} subtext="Exp. Degradation Model" status={rul < 85 ? 'warn' : 'normal'} />
              <DataBox title="EXHAUST TEMP" value={`${currentMetrics.temperature.toFixed(1)}`} unit="°C" subtext="Threshold: 94.0°C" status={currentMetrics.temperature > 94 ? 'warn' : 'normal'} />
              <DataBox title="VIBRATION (RMS)" value={`${currentMetrics.vibration.toFixed(2)}`} unit="mm/s" subtext="Threshold: 2.80 mm/s" status={currentMetrics.vibration > 2.8 ? 'warn' : 'normal'} />
              <DataBox title="ENGINE SPEED" value={`${Math.round(currentMetrics.rpm)}`} unit="RPM" subtext="Target: 1450 RPM" status="normal" />
              <DataBox title="LUBE OIL PRESS" value={`${currentMetrics.pressure.toFixed(2)}`} unit="bar" subtext="Target: 4.50 bar" status="normal" />
            </div>

            {/* Middle Row: Primary Chart & Diagnostics */}
            <div className="col-span-12 lg:col-span-8 space-y-4 md:space-y-6">
              <div className="data-panel p-4 md:p-5 flex flex-col">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 border-b border-panel-border pb-2 gap-2">
                  <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Thermal & Vibration Telemetry</h2>
                  <span className="text-xs text-rr-silver mono-data">Real-time (2s interval)</span>
                </div>
                {/* Fixed height container for Recharts to properly render */}
                <div className="w-full h-64 md:h-80 mono-data text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#FF6B00" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="2 2" stroke="#1E324A" vertical={false} />
                      <XAxis dataKey="time" stroke="#8E9AA8" tick={{fontSize: 10}} tickMargin={10} minTickGap={30} />
                      <YAxis stroke="#8E9AA8" tick={{fontSize: 10}} domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0A1A2F', borderColor: '#1E324A', borderRadius: '4px', fontSize: '12px' }}
                        itemStyle={{ color: '#E2E8F0' }}
                        labelStyle={{ color: '#8E9AA8', marginBottom: '4px' }}
                      />
                      <ReferenceLine y={94} stroke="#EF4444" strokeDasharray="3 3" />
                      <Area type="monotone" dataKey="temperature" name="Temp °C" stroke="#FF6B00" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" isAnimationActive={false} />
                      <Line type="monotone" dataKey="vibration" name="Vib mm/s" stroke="#0066CC" strokeWidth={2} dot={false} yAxisId={1} isAnimationActive={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right Column: Alerts & MRO */}
            <div className="col-span-12 lg:col-span-4 space-y-4 md:space-y-6">
              
              {/* Actionable Intelligence / Diagnostics */}
              <div className="data-panel p-4 md:p-5">
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-panel-border pb-2 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-2 text-rr-light shrink-0" /> Actionable Intelligence
                </h2>
                
                {isWarning ? (
                  <div className="bg-mtu-orange/10 border border-mtu-orange/30 p-4 rounded text-sm">
                    <div className="flex items-center text-mtu-orange font-bold mb-3 uppercase">
                      <AlertTriangle className="w-4 h-4 mr-2 shrink-0" /> Thermal Anomaly
                    </div>
                    <p className="text-slate-300 mb-3 text-xs md:text-sm">Exhaust temperature exceeded optimal operational threshold (94.0°C). Accelerated degradation modeled.</p>
                    <div className="space-y-2">
                      <div className="flex items-center p-2 bg-rr-navy rounded border border-panel-border">
                        <span className="w-6 h-6 shrink-0 rounded bg-rr-blue text-white flex items-center justify-center text-xs mr-3">1</span>
                        <span className="text-xs text-slate-300">Reduce engine load index by 15%</span>
                      </div>
                      <div className="flex items-center p-2 bg-rr-navy rounded border border-panel-border">
                        <span className="w-6 h-6 shrink-0 rounded bg-rr-blue text-white flex items-center justify-center text-xs mr-3">2</span>
                        <span className="text-xs text-slate-300">Verify secondary cooling circuit flow</span>
                      </div>
                    </div>
                    <button className="mt-4 w-full bg-rr-light hover:bg-blue-600 text-white py-2 rounded text-xs font-bold tracking-wider transition-colors">
                      EXECUTE AUTOMATED MITIGATION
                    </button>
                  </div>
                ) : (
                  <div className="h-48 flex flex-col items-center justify-center text-center">
                    <CheckCircle className="w-10 h-10 text-health-green/50 mb-3" />
                    <p className="text-sm text-slate-400">All parameters within nominal operational limits.</p>
                    <p className="text-xs text-rr-silver mt-1">No immediate action required.</p>
                  </div>
                )}
              </div>

              {/* MRO Automation */}
              <div className="data-panel p-4 md:p-5">
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-panel-border pb-2 flex items-center">
                  <Wrench className="w-4 h-4 mr-2 text-rr-silver shrink-0" /> MRO Schedule
                </h2>
                <div className="space-y-3">
                  <MroTask task="Coolant System Inspection" status="DUE" time="48h (Predicted)" critical={true} />
                  <MroTask task="Lube Oil Filter Replacement" status="SCHED" time="14 Days" critical={false} />
                  <MroTask task="Vibration Sensor Calib." status="DONE" time="01 May 2026" critical={false} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Subcomponents

function NavItem({ icon, label, active }) {
  return (
    <a href="#" className={`flex items-center px-2 py-2.5 rounded group transition-colors ${active ? 'bg-rr-blue text-white' : 'text-slate-400 hover:bg-panel-border hover:text-white'}`}>
      <span className="w-5 h-5 flex shrink-0 items-center justify-center [&>svg]:w-5 [&>svg]:h-5">{icon}</span>
      <span className="ml-3 text-sm font-medium hidden md:block whitespace-nowrap">{label}</span>
    </a>
  );
}

function DataBox({ title, value, unit, subtext, status }) {
  const isWarn = status === 'warn';
  return (
    <div className={`data-panel p-3 md:p-4 border-t-2 ${isWarn ? 'border-t-mtu-orange bg-mtu-orange/5' : 'border-t-rr-light'}`}>
      <h3 className="text-[10px] md:text-xs font-semibold text-rr-silver uppercase tracking-wider mb-1 truncate">{title}</h3>
      <div className="flex items-baseline space-x-1 mb-1 md:mb-2 truncate">
        <span className={`text-xl md:text-2xl font-bold mono-data ${isWarn ? 'text-mtu-orange' : 'text-white'}`}>{value}</span>
        {unit && <span className="text-xs md:text-sm text-slate-500 font-medium">{unit}</span>}
      </div>
      <p className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-wide truncate">{subtext}</p>
    </div>
  );
}

function MroTask({ task, status, time, critical }) {
  return (
    <div className="flex flex-col p-2.5 bg-rr-navy rounded border border-panel-border">
      <div className="flex justify-between items-start mb-1.5 gap-2">
        <span className={`text-[11px] md:text-xs font-semibold leading-tight ${status === 'DONE' ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{task}</span>
        <span className={`shrink-0 text-[9px] md:text-[10px] px-1.5 py-0.5 rounded font-bold tracking-wider ${
          status === 'DUE' ? 'bg-mtu-orange/20 text-mtu-orange' : 
          status === 'DONE' ? 'bg-slate-800 text-slate-500' : 
          'bg-rr-blue/30 text-rr-light'
        }`}>{status}</span>
      </div>
      <div className="text-[10px] md:text-[11px] text-rr-silver mono-data">T: {time}</div>
    </div>
  );
}
