import { motion } from 'motion/react';
import { Task } from '../../types';
import { Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface TaskQueueProps {
  tasks: Task[];
}

export default function TaskQueue({ tasks }: TaskQueueProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-mono">Active Orchestration</h3>
        <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono">
          {tasks.filter(t => t.status !== 'completed').length} Pending
        </span>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-white/20 font-mono text-xs italic">
            Queue empty. Awaiting mission parameters.
          </div>
        ) : (
          tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg border backdrop-blur-md transition-colors ${
                task.status === 'running' ? 'bg-cyan-500/10 border-cyan-500/30' : 
                task.status === 'completed' ? 'bg-emerald-500/5 border-emerald-500/20' :
                'bg-white/5 border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-white truncate">{task.title}</h4>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${
                      task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                      task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-xs text-white/50 line-clamp-1 mb-2">{task.description}</p>
                  
                  {task.status === 'running' && (
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${task.progress}%` }}
                        className="h-full bg-cyan-500"
                      />
                    </div>
                  )}
                </div>

                <div className="shrink-0">
                  {task.status === 'queued' && <Clock size={16} className="text-white/30" />}
                  {task.status === 'running' && <Loader2 size={16} className="text-cyan-400 animate-spin" />}
                  {task.status === 'completed' && <CheckCircle2 size={16} className="text-emerald-400" />}
                  {task.status === 'failed' && <AlertCircle size={16} className="text-red-400" />}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
