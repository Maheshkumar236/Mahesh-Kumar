import { Printer, Code, FileText, Zap, Mic } from 'lucide-react';

interface AutomationPanelProps {
  onWorkflowSelect: (id: string) => void;
  learnedWorkflows?: any[];
}

export default function AutomationPanel({ onWorkflowSelect, learnedWorkflows = [] }: AutomationPanelProps) {
  const workflows = [
    { id: 'print-shop', name: 'Passport 8-Up', icon: Printer, color: 'text-emerald-400', desc: 'Auto-tile 8 photos on 4x6' },
    { id: 'aadhaar', name: 'Aadhaar/PAN', icon: FileText, color: 'text-purple-400', desc: 'Auto-format ID for print' },
    { id: 'whatsapp', name: 'WhatsApp Print', icon: Zap, color: 'text-emerald-400', desc: 'Ghost Printer (Auto-detect)' },
    { id: 'coding', name: 'Coding Agent', icon: Code, color: 'text-blue-400', desc: 'VS Code Debug & Fix' },
    { id: 'learn-trigger', name: 'Seekho Mode', icon: Mic, color: 'text-red-400', desc: 'Teach me a new workflow' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {workflows.map((wf) => (
          <button
            key={wf.id}
            onClick={() => onWorkflowSelect(wf.id)}
            className="flex flex-col items-start p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all group text-left"
          >
            <wf.icon size={18} className={`${wf.color} mb-2 group-hover:scale-110 transition-transform`} />
            <span className="text-xs font-bold text-white mb-0.5">{wf.name}</span>
            <span className="text-[10px] text-white/40 font-mono leading-tight">{wf.desc}</span>
          </button>
        ))}
      </div>

      {learnedWorkflows.length > 0 && (
        <div className="space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-white/20 font-mono">Learned Memory</div>
          <div className="grid grid-cols-2 gap-2">
            {learnedWorkflows.map((wf) => (
              <button
                key={wf.id}
                onClick={() => onWorkflowSelect(wf.id)}
                className="flex flex-col items-start p-3 bg-cyan-500/5 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/10 transition-all group text-left"
              >
                <Zap size={18} className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-cyan-400 mb-0.5">{wf.name}</span>
                <span className="text-[10px] text-white/40 font-mono leading-tight">{wf.steps.length} steps</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
