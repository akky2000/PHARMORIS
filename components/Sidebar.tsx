"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, BarChart3, Package, Settings } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", icon: Home },
    { name: "Insights", icon: BarChart3 },
    { name: "Supply", icon: Package },
    { name: "Settings", icon: Settings },
  ];

  return (
    <>
      {/*  MOBILE HEADER */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[#262626] bg-[#0A0A0B]">
        <h1 className="font-semibold text-sm tracking-wide">PHARMORIS</h1>
        <button onClick={() => setOpen(true)}>
          <Menu size={22} />
        </button>
      </div>

      {/*  DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-60 bg-[#0A0A0B] border-r border-[#262626] p-4">

        
        <h1 className="text-lg text-blue-500 font-semibold mb-8 tracking-wide ">
          PHARMORIS
        </h1>

        {/* Nav */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all
                ${
                  i === 0
                    ? "bg-[#1A1A1A] text-white border-l-2 border-blue-500"
                    : "text-gray-400 hover:bg-[#1A1A1A] hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm">{item.name}</span>
              </div>
            );
          })}
        </nav>

        {/* CTA */}
        <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 transition-all text-white py-2.5 rounded-xl text-sm">
          Upgrade Plan
        </button>
      </aside>

      {/*  MOBILE DRAWER */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setOpen(false)}
            />

            
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-[280px] bg-[#0A0A0B] border-r border-[#262626] p-4 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-semibold tracking-wide">
                  PHARMORIS
                </h1>
                <button onClick={() => setOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              {/* Nav */}
              <nav className="flex-1 space-y-2">
                {navItems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-lg
                      ${
                        i === 0
                          ? "bg-[#1A1A1A] text-white"
                          : "text-gray-400 hover:bg-[#1A1A1A] hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm">{item.name}</span>
                    </div>
                  );
                })}
              </nav>

              
              <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 transition text-white py-2.5 rounded-xl text-sm">
                Upgrade Plan
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}