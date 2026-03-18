"use client";

import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <div className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-[#262626] bg-[#111111]/70 backdrop-blur">

      {/* left content */}
      <div className="flex items-center gap-4">
        <h2 className="text-sm md:text-base font-semibold text-white font-playfair">
          Dashboard
        </h2>
      </div>

      {/*right content hai */}
      <div className="flex items-center gap-3 md:gap-4">

        {/* SEARCH */}
        <div className="hidden md:flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 rounded-lg border border-[#262626] focus-within:border-blue-500 transition">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-white placeholder-gray-500 w-32 lg:w-40"
          />
        </div>

        {/* NOTIFICATION */}
        <button className="relative p-2 rounded-lg hover:bg-[#1A1A1A] transition">
          <Bell size={18} className="text-gray-300" />
          
          <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"></span>
        </button>

        
        <div className="flex items-center gap-2 bg-[#1A1A1A] px-2 py-1 rounded-lg border border-[#262626] hover:bg-[#222] transition cursor-pointer">

          {/* Avatar */}
          <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-xs font-semibold">
            AK
          </div>

          {/* Name in desktop only */}
          <span className="hidden md:block text-sm text-gray-300">
            Akash
          </span>
        </div>

      </div>
    </div>
  );
}