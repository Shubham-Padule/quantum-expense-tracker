"use client"
import { useState } from "react";
import { CheckCircle2, Circle, Plus, Trash2, Target, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ToDoPage() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Master Next.js & TypeScript for career growth", completed: true }, //
    { id: 2, text: "Push Day: Lean physique workout", completed: false }, //
    { id: 3, text: "Nexus AI: Complete premium UI integration", completed: false }, 
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    // ml-72 ko hataya gaya taaki layout.tsx margin handle kare
    <div className="p-4 lg:p-12 min-h-screen bg-[#05070a] text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 text-orange-400">
            <Target className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-[0.3em]">Goal Tracker</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter italic uppercase">Milestones</h1>
          <p className="text-zinc-500 text-sm">Managing daily tasks for Spero Healthcare & Personal Growth.</p>
        </div>

        {/* Input Section */}
        <div className="flex gap-4 bg-white/5 p-2 rounded-[2rem] border border-white/10 backdrop-blur-xl">
          <input 
            type="text" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new milestone, Shubham..."
            className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-4 text-zinc-200 placeholder:text-zinc-600"
          />
          <button 
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-2xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-blue-600/20"
          >
            <Plus className="w-5 h-5" /> Add Task
          </button>
        </div>

        {/* Tasks List with Animations */}
        <div className="space-y-4">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div 
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => toggleTask(task.id)}
                className={`flex items-center gap-5 p-6 rounded-[2rem] border transition-all cursor-pointer group relative overflow-hidden ${
                  task.completed ? "bg-white/[0.02] border-white/5" : "bg-white/5 border-white/10 hover:border-blue-500/30"
                }`}
              >
                {/* Visual Accent */}
                {!task.completed && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />}

                {task.completed ? (
                  <CheckCircle2 className="w-7 h-7 text-blue-500 min-w-[28px]" />
                ) : (
                  <Circle className="w-7 h-7 text-zinc-700 min-w-[28px] group-hover:text-blue-400 transition-colors" />
                )}
                
                <span className={`flex-1 text-lg font-medium transition-all ${
                  task.completed ? "line-through text-zinc-600" : "text-zinc-200"
                }`}>
                  {task.text}
                </span>

                <button 
                  onClick={(e) => deleteTask(e, task.id)}
                  className="p-3 hover:bg-red-500/10 hover:text-red-400 text-zinc-700 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {tasks.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-[3rem]">
              <Zap className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
              <p className="text-zinc-600">No active milestones. Ready for a new challenge?</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}