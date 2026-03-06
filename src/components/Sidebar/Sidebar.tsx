"use client"
import { useState } from "react";
import { LayoutDashboard, Wallet, CheckCircle, PieChart, Settings, Sparkles, ChevronRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const routes = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', color: "text-blue-400" },
  { label: 'Expenses', icon: Wallet, href: '/expenses', color: "text-emerald-400" },
  { label: 'To-Do List', icon: CheckCircle, href: '/tasks', color: "text-orange-400" },
  { label: 'Analytics', icon: PieChart, href: '/analytics', color: "text-purple-400" },
  { label: 'Settings', icon: Settings, href: '/settings', color: "text-zinc-400" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const [isCollapsed, setIsCollapsed] = useState(true); // Default collapsed
  const [isHovered, setIsHovered] = useState(false);

  // Sidebar ki width decide karna (Hover ya Click dono pe expand hoga)
  const activeExpand = !isCollapsed || isHovered;

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ width: activeExpand ? 280 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="border-r border-white/5 bg-[#05070a] h-screen p-4 flex flex-col fixed left-0 z-50 overflow-hidden shadow-2xl"
    >
      {/* Brand Logo & Toggle Button */}
      <div className="flex items-center justify-between mb-12 px-2">
        <AnimatePresence>
          {activeExpand && (
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent tracking-tighter"
            >
              NEXUS AI
            </motion.h1>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/10 rounded-xl transition-colors text-zinc-400"
        >
          {activeExpand ? <Menu className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
      
      {/* Navigation Links */}
      <nav className="space-y-2 flex-1">
        {routes.map((route) => (
          <Link 
            key={route.href}
            href={route.href} 
            className={cn(
              "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative",
              pathname === route.href ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white"
            )}
          >
            <route.icon className={cn("min-w-[20px] w-5 h-5", pathname === route.href ? route.color : "group-hover:text-white")} /> 
            
            <AnimatePresence>
              {activeExpand && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-medium text-sm whitespace-nowrap"
                >
                  {route.label}
                </motion.span>
              )}
            </AnimatePresence>

            {!activeExpand && pathname === route.href && (
              <div className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full" />
            )}
          </Link>
        ))}
      </nav>

      {/* AI Financial Coach Card */}
      <AnimatePresence>
        {activeExpand && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/5 rounded-2xl p-4 mb-6 overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400/80">AI Coach</span>
            </div>
            <p className="text-[10px] text-zinc-400 leading-tight">
              Shubham, you saved ₹2,500!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Section (Clerk) */}
      <div className={cn(
        "flex items-center gap-3 p-2 bg-white/5 rounded-2xl border border-white/5 transition-all",
        !activeExpand && "justify-center"
      )}>
        <UserButton afterSignOutUrl="/" />
        {activeExpand && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col overflow-hidden"
          >
            <span className="text-xs font-bold truncate text-zinc-200 uppercase">
              {user?.firstName || "Shubham"}
            </span>
            <span className="text-[8px] text-zinc-500 uppercase font-bold">Premium</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}