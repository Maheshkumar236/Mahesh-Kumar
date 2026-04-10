import { motion } from "motion/react";

interface OrbProps {
  status: 'idle' | 'thinking' | 'executing' | 'error';
}

export default function Orb({ status }: OrbProps) {
  const variants = {
    idle: {
      scale: [1, 1.05, 1],
      rotate: [0, 90, 180, 270, 360],
      filter: "drop-shadow(0 0 20px rgba(0, 255, 255, 0.3))",
    },
    thinking: {
      scale: [1, 1.2, 1],
      rotate: [0, 360],
      filter: "drop-shadow(0 0 40px rgba(168, 85, 247, 0.6))",
    },
    executing: {
      scale: [1, 1.1, 1],
      rotate: [0, -360],
      filter: "drop-shadow(0 0 30px rgba(34, 211, 238, 0.5))",
    },
    error: {
      scale: [1, 1.3, 1],
      filter: "drop-shadow(0 0 50px rgba(239, 68, 68, 0.7))",
    }
  };

  const colors = {
    idle: "from-cyan-500 to-blue-600",
    thinking: "from-purple-500 to-pink-600",
    executing: "from-cyan-400 to-emerald-500",
    error: "from-red-500 to-orange-600"
  };

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      {/* Outer Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full border border-cyan-500/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-[80%] h-[80%] border border-blue-500/30 rounded-full border-dashed"
      />

      {/* Main Orb */}
      <motion.div
        variants={variants}
        animate={status}
        transition={{ 
          duration: status === 'thinking' ? 1 : 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className={`w-32 h-32 rounded-full bg-gradient-to-br ${colors[status]} relative overflow-hidden`}
      >
        {/* Inner Glow/Reflections */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]" />
        <motion.div 
          animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0 bg-white/10 blur-xl rounded-full" 
        />
      </motion.div>

      {/* Status Label */}
      <div className="absolute -bottom-8 font-mono text-xs tracking-[0.2em] uppercase text-cyan-400/80">
        {status}
      </div>
    </div>
  );
}
