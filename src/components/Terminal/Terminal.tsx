import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TerminalProps {
  logs: string[];
  onCommand: (cmd: string) => void;
  isProcessing: boolean;
}

export default function Terminal({ logs, onCommand, isProcessing }: TerminalProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onCommand(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden font-mono text-sm">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-bottom border-white/10">
        <TerminalIcon size={14} className="text-cyan-400" />
        <span className="text-xs uppercase tracking-widest text-white/60">System Console</span>
        <div className="ml-auto flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
      </div>

      {/* Logs */}
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-1 custom-scrollbar">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`
              ${log.startsWith('[ERROR]') ? 'text-red-400' : 
                log.startsWith('[SYSTEM]') ? 'text-cyan-400' : 
                log.startsWith('[VISION]') ? 'text-purple-400' :
                log.startsWith('[SHOP]') ? 'text-emerald-400' :
                'text-white/80'}
            `}
          >
            <span className="opacity-30 mr-2">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
            {log}
          </motion.div>
        ))}
        {isProcessing && (
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-cyan-400"
          >
            _
          </motion.div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 bg-white/5 border-t border-white/10 flex items-center gap-2">
        <ChevronRight size={16} className="text-cyan-400" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isProcessing}
          placeholder={isProcessing ? "Processing..." : "Enter command or natural language intent..."}
          className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/20"
        />
      </form>
    </div>
  );
}
