/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Settings, 
  Activity, 
  Layers, 
  X,
  Zap,
  Bot,
  Mic,
  MicOff,
  MapPin
} from 'lucide-react';

import Orb from './components/Orb/Orb';
import Terminal from './components/Terminal/Terminal';
import TaskQueue from './components/Dashboard/TaskQueue';
import SystemStatus from './components/Dashboard/SystemStatus';
import AutomationPanel from './components/Dashboard/AutomationPanel';

import { Task } from './types';
import { parseIntent } from './services/gemini';
import { simulateAction } from './services/automation';
import { speak } from './services/voice';
import { WakeWordListener } from './services/wakeWord';

import WorkflowRegistry from './WorkflowRegistry.json';

export default function App() {
  const [status, setStatus] = useState<'idle' | 'thinking' | 'executing' | 'error'>('idle');
  const [logs, setLogs] = useState<string[]>(["[SYSTEM] MK-LIGHTBOT ULTRA initialized.", "[SYSTEM] Security Tier: 2 (Operator Mode)", "[SYSTEM] Waiting for wake-word: 'Sunday'"]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [securityTier] = useState<1 | 2 | 3>(2);
  const [isListening, setIsListening] = useState(false);
  const [isLearning, setIsLearning] = useState(false);
  const [learnedWorkflows, setLearnedWorkflows] = useState<any[]>(WorkflowRegistry.workflows);
  
  const listenerRef = useRef<WakeWordListener | null>(null);

  const addLog = useCallback((msg: string) => {
    setLogs(prev => [...prev.slice(-100), msg]);
  }, []);

  const executeTasks = async (newTasks: any[]) => {
    setIsProcessing(true);
    setStatus('executing');
    
    const initializedTasks: Task[] = newTasks.map(t => ({
      ...t,
      id: Math.random().toString(36).substring(7),
      status: 'queued',
      progress: 0,
      logs: [],
      createdAt: Date.now()
    }));

    setTasks(prev => [...initializedTasks, ...prev]);

    for (const task of initializedTasks) {
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'running' } : t));
      addLog(`[SYSTEM] Starting Task: ${task.title}`);
      speak(task.description);

      // Simulate sub-steps
      for (let i = 0; i < task.steps.length; i++) {
        const step = task.steps[i];
        addLog(`[TASK] ${task.title}: ${step}`);
        
        // Mock automation action based on step text
        if (step === 'learn') {
          setIsLearning(true);
          addLog("[LEARN] Recording started. Perform actions and say 'Sunday, stop' to save.");
          speak("Ji boss, dikhaiye kaise karna hai, hum ekdam dhyan se dekh rahe hain!");
          return; // Stop execution here, we are now in learning mode
        }

        await simulateAction({ 
          type: step.toLowerCase().includes('print') ? 'print' : 
                step.toLowerCase().includes('powershell') ? 'powershell' : 
                step.toLowerCase().includes('tile') ? 'tile' :
                step.toLowerCase().includes('watch') ? 'watch' :
                step.toLowerCase().includes('aadhaar') ? 'aadhaar-format' :
                step.toLowerCase().includes('ask') ? 'ask-input' :
                step.toLowerCase().includes('focus') ? 'focus' : 'type',
          payload: step 
        }, addLog);

        setTasks(prev => prev.map(t => t.id === task.id ? { 
          ...t, 
          progress: Math.round(((i + 1) / task.steps.length) * 100) 
        } : t));
      }

      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'completed', progress: 100 } : t));
      addLog(`[SYSTEM] Task Completed: ${task.title}`);
    }

    setStatus('idle');
    setIsProcessing(false);
  };

  const handleCommand = async (cmd: string) => {
    addLog(`[USER] ${cmd}`);

    if (isLearning && cmd.toLowerCase().includes('stop')) {
      setIsLearning(false);
      addLog("[LEARN] Recording stopped. Workflow saved to Registry.");
      speak("Ekdam mast boss! Humne seekh liya hai. Agli baar bas bol dijiyega, hum kar denge.");
      
      // Simulate saving to registry
      const newWorkflow = {
        id: Math.random().toString(36).substring(7),
        name: "Custom Workflow " + (learnedWorkflows.length + 1),
        steps: [
          { type: 'open', payload: 'https://uidai.gov.in' },
          { type: 'click', target: 'Download Aadhaar' },
          { type: 'ask-input', payload: 'Aadhaar Number' },
          { type: 'ask-input', payload: 'OTP' },
          { type: 'print' }
        ]
      };
      setLearnedWorkflows(prev => [...prev, newWorkflow]);
      return;
    }

    setStatus('thinking');
    setIsProcessing(true);

    try {
      const parsedTasks = await parseIntent(cmd);
      if (parsedTasks && parsedTasks.length > 0) {
        addLog(`[SYSTEM] Intent parsed. Orchestrating ${parsedTasks.length} tasks.`);
        await executeTasks(parsedTasks);
      } else {
        addLog(`[ERROR] Could not parse intent. Please clarify.`);
        speak("Babu, samajh nahi aaya, phir se bolo!");
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      addLog(`[ERROR] Reasoning engine failure.`);
      setStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    listenerRef.current = new WakeWordListener((cmd) => {
      if (!isProcessing) {
        handleCommand(cmd);
      }
    });
    
    return () => {
      listenerRef.current?.stop();
    };
  }, [isProcessing]);

  const toggleListener = () => {
    if (isListening) {
      listenerRef.current?.stop();
      setIsListening(false);
      addLog("[SYSTEM] Wake-word listener disabled.");
    } else {
      listenerRef.current?.start();
      setIsListening(true);
      addLog("[SYSTEM] Wake-word listener enabled. Say 'Sunday' to activate.");
      speak("Ji Boss, Sunday sunne ke liye taiyar hoon!");
    }
  };

  const handleWorkflowSelect = async (id: string) => {
    if (isProcessing) return;

    if (id === 'print-shop') {
      addLog(`[SYSTEM] Initializing Passport 8-Up Mode...`);
      const printTasks = [
        { title: "Passport Tiling", description: "Babu, 8 photo ekdam mast tile kar rahe hain 4x6 sheet pe!", priority: "high", steps: ["tile", "print"] }
      ];
      await executeTasks(printTasks);
    } else if (id === 'learn-trigger') {
      addLog(`[SYSTEM] Initializing Seekho Mode...`);
      await executeTasks([{ title: "Learning Mode", description: "Ji boss, dikhaiye kaise karna hai, hum ekdam dhyan se dekh rahe hain!", priority: "high", steps: ["learn"] }]);
    } else if (id === 'aadhaar') {
      addLog(`[SYSTEM] Initializing Aadhaar Formatter...`);
      const aadhaarTasks = [
        { title: "Aadhaar Format", description: "Ji Sunil bhai, Aadhaar card ekdam perfect print ke liye set kar rahe hain!", priority: "high", steps: ["aadhaar-format", "print"] }
      ];
      await executeTasks(aadhaarTasks);
    } else if (id === 'whatsapp') {
      addLog(`[SYSTEM] Initializing WhatsApp Ghost Printer...`);
      const whatsappTasks = [
        { title: "WhatsApp Monitor", description: "Boss, WhatsApp wala file aate hi turant print ho jayega, Garda macha denge!", priority: "medium", steps: ["watch", "auto-print"] }
      ];
      await executeTasks(whatsappTasks);
    } else if (id === 'coding') {
      addLog(`[SYSTEM] Initializing Coding Agent...`);
      const codingTasks = [
        { title: "Inspect VS Code", description: "Babu, code check kar rahe hain, error ka ilaaj turant hoga!", priority: "high", steps: ["focus VS Code", "ocr"] },
        { title: "Apply Patch", description: "Error fix kar diya hai boss, ekdam mast chalega!", priority: "medium", steps: ["powershell"] }
      ];
      await executeTasks(codingTasks);
    } else {
      // Check if it's a learned workflow
      const learned = learnedWorkflows.find(wf => wf.id === id);
      if (learned) {
        addLog(`[SYSTEM] Executing Learned Workflow: ${learned.name}`);
        speak(`Ji boss, ${learned.name} wala kaam turant kar rahe hain!`);
        
        const tasks = [{
          title: learned.name,
          description: "Babu, humne jo seekha tha wahi kar rahe hain!",
          priority: "high",
          steps: learned.steps.map((s: any) => s.type === 'ask-input' ? `ask ${s.payload}` : s.type)
        }];
        await executeTasks(tasks);
      } else {
        addLog(`[SYSTEM] Triggering workflow: ${id}`);
        await executeTasks([{ title: `Workflow: ${id}`, description: "Ji boss, kaam ho raha hai!", priority: "medium", steps: ["Execute sequence"] }]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Main Layout */}
      <div className="relative h-screen flex flex-col p-6 gap-6">
        
        {/* Header */}
        <header className="flex items-center justify-between bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <Bot className="text-cyan-400" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tighter flex items-center gap-2">
                MK-LIGHTBOT <span className="text-cyan-400 text-xs font-mono px-1.5 py-0.5 bg-cyan-400/10 rounded">ULTRA</span>
              </h1>
              <div className="flex items-center gap-2">
                <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Vikash Mobile Center, Prayagraj</p>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="flex items-center gap-1 text-[10px] text-emerald-400/60 font-mono">
                  <MapPin size={10} /> Live
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={toggleListener}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all ${
                isListening ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-white/5 border-white/10 text-white/40'
              }`}
            >
              {isListening ? <Mic size={14} /> : <MicOff size={14} />}
              <span className="text-[10px] font-mono uppercase">{isListening ? 'Listening: Sunday' : 'Mic Off'}</span>
            </button>

            {isLearning && (
              <motion.div 
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/40 bg-red-500/20 text-red-400"
              >
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-mono uppercase">Seekho Mode Active</span>
              </motion.div>
            )}

            <div className="flex items-center gap-4 px-4 py-1.5 bg-black/40 rounded-full border border-white/5">
              <div className="flex items-center gap-2">
                <Shield size={14} className={securityTier === 3 ? 'text-red-400' : 'text-emerald-400'} />
                <span className="text-[10px] font-mono uppercase text-white/60">Tier {securityTier}</span>
              </div>
              <div className="w-px h-3 bg-white/10" />
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-cyan-400" />
                <span className="text-[10px] font-mono uppercase text-white/60">Stable</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white">
                <Settings size={20} />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white">
                <X size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <main className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          
          {/* Left Column: Assistant & Controls */}
          <div className="col-span-4 flex flex-col gap-6 min-h-0">
            {/* Orb Section */}
            <section className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <Orb status={status} />
              
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] text-cyan-400/60 font-mono uppercase">
                    <Zap size={10} /> Neural Link Active
                  </div>
                  <div className="text-xs text-white/40 font-mono">Latency: 42ms</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={toggleListener}
                    className={`px-3 py-1.5 text-[10px] font-mono uppercase rounded border transition-all ${
                      isListening ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                    }`}
                  >
                    {isListening ? 'Stop Listening' : 'Start Listening'}
                  </button>
                </div>
              </div>
            </section>

            {/* Automation Quick Actions */}
            <section className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl">
              <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-mono mb-4 flex items-center gap-2">
                <Layers size={14} /> Workflow Engines
              </h3>
              <AutomationPanel 
                onWorkflowSelect={handleWorkflowSelect} 
                learnedWorkflows={learnedWorkflows}
              />
            </section>
          </div>

          {/* Center Column: Tasks & System */}
          <div className="col-span-4 flex flex-col gap-6 min-h-0">
            <section className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl flex flex-col min-h-0">
              <TaskQueue tasks={tasks} />
            </section>
            
            <section>
              <SystemStatus />
            </section>
          </div>

          {/* Right Column: Console */}
          <div className="col-span-4 flex flex-col min-h-0">
            <section className="flex-1 min-h-0">
              <Terminal 
                logs={logs} 
                onCommand={handleCommand} 
                isProcessing={isProcessing} 
              />
            </section>
          </div>

        </main>

        {/* Footer / Status Bar */}
        <footer className="flex items-center justify-between text-[10px] font-mono text-white/30 px-2">
          <div className="flex gap-4">
            <span>OS: WINDOWS_NT_10.0.19045</span>
            <span>ARCH: X64</span>
            <span>UPTIME: 14:22:05</span>
          </div>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              REMOTE_BRIDGE_CONNECTED
            </span>
            <span>ENCRYPTION: AES-256-GCM</span>
          </div>
        </footer>
      </div>

      {/* Screen Edge Glow (Active during execution) */}
      <AnimatePresence>
        {status === 'executing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none border-[4px] border-cyan-500/20 shadow-[inset_0_0_100px_rgba(6,182,212,0.1)] z-50"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
