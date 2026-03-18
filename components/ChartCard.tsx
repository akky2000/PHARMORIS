"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
 
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

const lineData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 800 },
  { name: "Mar", value: 1200 },
  { name: "Apr", value: 1600 },
];

const barData = [
  { name: "Drugs", value: 120 },
  { name: "Pharma", value: 90 },
  { name: "Orders", value: 60 },
];

const pieData = [
  { name: "In Stock", value: 60 },
  { name: "Low", value: 25 },
  { name: "Out", value: 15 },
];

const COLORS = ["#22C55E", "#FACC15", "#EF4444"];

export default function ChartCard() {
  return (
    <div className="bg-[#111111] p-6 rounded-2xl border border-[#262626] space-y-8">

      {/* 🔹 TITLE */}
      <h2 className="font-semibold text-white text-sm tracking-wide">
        Analytics Overview
      </h2>

      {/*  line chart */}
    <ResponsiveContainer width="100%" height={250}>
  <AreaChart data={lineData}>
    
   
    <defs>
      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
      </linearGradient>
    </defs>

    {/* GRID */}
    <CartesianGrid strokeDasharray="3 3" stroke="#222" />

    {/* AXIS */}
    <XAxis dataKey="name" stroke="#666" />

    {/* TOOLTIP */}
    <Tooltip
      contentStyle={{
        background: "#111",
        border: "1px solid #333",
        borderRadius: "8px",
        color: "#fff",
      }}
    />

    
    <Area
      type="monotone"
      dataKey="value"
      stroke="none"
      fill="url(#colorValue)"
    />

    
    <Line
      type="monotone"
      dataKey="value"
      stroke="#3B82F6"
      strokeWidth={3}
      dot={{
        r: 4,
        stroke: "#3B82F6",
        strokeWidth: 2,
        fill: "#0A0A0B",
      }}
      activeDot={{
        r: 6,
        stroke: "#fff",
        strokeWidth: 2,
        fill: "#3B82F6",
      }}
    />
  </AreaChart>
</ResponsiveContainer>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/*  BAR CHART */}
        <div className="bg-[#0F0F0F] p-4 rounded-xl border border-[#262626]">
          <p className="text-xs text-gray-400 mb-3">Category Performance</p>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#666" />
              <Tooltip />
              <Bar dataKey="value" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/*  PIE CHART */}
        <div className="bg-[#0F0F0F] p-4 rounded-xl border border-[#262626]">
          <p className="text-xs text-gray-400 mb-3">Stock Distribution</p>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={50}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          
          <div className="flex justify-between mt-3 text-xs">
            <span className="text-green-400">● In Stock</span>
            <span className="text-yellow-400">● Low</span>
            <span className="text-red-400">● Out</span>
          </div>
        </div>

      </div>
    </div>
  );
}