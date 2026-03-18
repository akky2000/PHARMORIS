// "use client";

// import { motion } from "framer-motion";
// import { TrendingUp, TrendingDown } from "lucide-react";

// export default function KpiCard({ title, value, change }: any) {
//   const isNegative = change.includes("-");

//   return (
//     <motion.div
//       initial={false}
//       whileHover={{ y: -4 }}
//       transition={{ duration: 0.2 }}
//       className="relative rounded-2xl border border-[#262626] 
//       bg-[#111111] p-5 cursor-pointer overflow-hidden group
//       transition-all duration-300 hover:border-yellow-400/40"
//     >

//       {/* 🔥 SAFE GLOW (NO ANIMATION SHIFT) */}
//       <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300
//       bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-400/10"></div>

//       {/* CONTENT */}
//       <div className="relative z-10">

//         {/* TOP */}
//         <div className="flex items-center justify-between">
//           <p className="text-xs text-gray-400 tracking-wide">
//             {title}
//           </p>

//           <div
//             className={`p-1.5 rounded-lg ${
//               isNegative
//                 ? "bg-red-500/10 text-red-400"
//                 : "bg-green-500/10 text-green-400"
//             }`}
//           >
//             {isNegative ? (
//               <TrendingDown size={14} />
//             ) : (
//               <TrendingUp size={14} />
//             )}
//           </div>
//         </div>

//         {/* VALUE */}
//         <h2 className="text-xl md:text-2xl font-bold mt-3 text-white">
//           {value}
//         </h2>

//         {/* CHANGE */}
//         <div className="flex items-center gap-2 mt-2">
//           <span
//             className={`text-xs font-medium ${
//               isNegative ? "text-red-400" : "text-green-400"
//             }`}
//           >
//             {change}
//           </span>

//           <span className="text-[11px] text-gray-500">
//             vs last month
//           </span>
//         </div>

//         {/* SUBTEXT */}
//         <p className="text-[11px] text-gray-500 mt-2">
//           Performance trend based on recent activity
//         </p>
//       </div>
//     </motion.div>
//   );
// }



"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { KPI } from "@/types"; // ✅ TYPE IMPORT

export default function KpiCard({ title, value, change }: KPI) { // ✅ TYPE APPLIED
  const isNegative = change.includes("-");

  return (
    <motion.div
      initial={false}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-2xl border border-[#262626] 
      bg-[#111111] p-5 cursor-pointer overflow-hidden group
      transition-all duration-300 hover:border-yellow-400/40"
    >

      {/* 🔥 SAFE GLOW (NO ANIMATION SHIFT) */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300
      bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-400/10"></div>

      {/* CONTENT */}
      <div className="relative z-10">

        {/* TOP */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400 tracking-wide">
            {title}
          </p>

          <div
            className={`p-1.5 rounded-lg ${
              isNegative
                ? "bg-red-500/10 text-red-400"
                : "bg-green-500/10 text-green-400"
            }`}
          >
            {isNegative ? (
              <TrendingDown size={14} />
            ) : (
              <TrendingUp size={14} />
            )}
          </div>
        </div>

        {/* VALUE */}
        <h2 className="text-xl md:text-2xl font-bold mt-3 text-white">
          {value}
        </h2>

        {/* CHANGE */}
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`text-xs font-medium ${
              isNegative ? "text-red-400" : "text-green-400"
            }`}
          >
            {change}
          </span>

          <span className="text-[11px] text-gray-500">
            vs last month
          </span>
        </div>

        {/* SUBTEXT */}
        <p className="text-[11px] text-gray-500 mt-2">
          Performance trend based on recent activity
        </p>
      </div>
    </motion.div>
  );
}