import { useState, useEffect } from 'react';
import { Cpu, Database, Globe, Layout } from 'lucide-react';
import { motion } from 'motion/react';
import { getMockSystemStats } from '../../services/automation';
import { SystemStats } from '../../types';

export default function SystemStatus() {
  const [stats, setStats] = useState<SystemStats>(getMockSystemStats());

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(getMockSystemStats());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const StatItem = ({ icon: Icon, label, value, unit, color }: any) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 text-white/40">
        <Icon size={12} />
        <span className="text-[10px] uppercase tracking-wider font-mono">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`text-lg font-mono font-bold ${color}`}>{value}</span>
        <span className="text-[10px] text-white/20 font-mono">{unit}</span>
      </div>
      <div className="w-full h-0.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          animate={{ width: `${value}%` }}
          className={`h-full ${color.replace('text-', 'bg-')}`}
        />
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 gap-4 p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md">
      <StatItem icon={Cpu} label="CPU Load" value={stats.cpu} unit="%" color="text-cyan-400" />
      <StatItem icon={Database} label="Memory" value={stats.ram} unit="%" color="text-purple-400" />
      <StatItem icon={Globe} label="Network" value={stats.network} unit="Mbps" color="text-blue-400" />
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-white/40">
          <Layout size={12} />
          <span className="text-[10px] uppercase tracking-wider font-mono">Active Windows</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-1">
          {stats.activeWindows.map((win, i) => (
            <span key={i} className="text-[9px] bg-white/10 text-white/60 px-1.5 py-0.5 rounded border border-white/5">
              {win}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
