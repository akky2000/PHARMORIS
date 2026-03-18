
//data table now it sorted always

"use client";

import { useState } from "react";
import { tableData } from "@/data/mockData";
import { ArrowUpDown } from "lucide-react";
import { TableRow } from "@/types"; 

export default function DataTable() {

  //  state ko type-safe bana diya (no any)
  const [data, setData] = useState<TableRow[]>(tableData);

  //  sorting ke liye direction state
  const [asc, setAsc] = useState(true);

  //  type-safe sorting function (key must be TableRow ka key)
  const sortData = (key: keyof TableRow) => {
    const sorted = [...data].sort((a, b) => {

      //  compare values (string compare)
      if (a[key] < b[key]) return asc ? -1 : 1;
      if (a[key] > b[key]) return asc ? 1 : -1;
      return 0;
    });

    setData(sorted);
    setAsc(!asc); // it is toggle
  };

  
  const getStatusStyle = (status: TableRow["status"]) => {
    if (status === "In Stock")
      return "bg-green-500/10 text-green-400 border border-green-500/20";

    if (status === "Low")
      return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";

    return "bg-red-500/10 text-red-400 border border-red-500/20";
  };

  return (
    <div className="bg-[#111111] border border-[#262626] rounded-2xl overflow-hidden">

      {/* HEADER */}
      <div className="px-6 py-5 border-b border-[#262626]">
        <h2 className="text-sm font-semibold text-white tracking-wide">
          Medicine Supply Data
        </h2>
      </div>

      
      <div className="overflow-x-auto">
        <table className="min-w-[800px] w-full text-sm">

          
          <thead className="text-gray-400 bg-[#0F0F0F] text-xs uppercase tracking-wider">
            <tr>
              {[
                { label: "Drug", key: "name" },
                { label: "Manufacturer", key: "manufacturer" },
                { label: "Status", key: "status" },
                { label: "Price", key: "price" },
                { label: "Updated", key: "updated" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => sortData(col.key as keyof TableRow)} // 🔥 type cast
                  className="px-6 py-4 text-left cursor-pointer hover:text-white transition"
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    <ArrowUpDown size={12} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="border-t border-[#1A1A1A] hover:bg-[#1A1A1A]/60 transition duration-200"
              >
                
                <td className="px-6 py-5 font-medium text-white">
                  {row.name}
                </td>

                
                <td className="px-6 py-5 text-gray-300">
                  {row.manufacturer}
                </td>

                
                <td className="px-6 py-5">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                      row.status
                    )}`}
                  >
                    {row.status}
                  </span>
                </td>

                
                <td className="px-6 py-5 text-blue-400 font-medium">
                  {row.price}
                </td>

                
                <td className="px-6 py-5 text-gray-400">
                  {row.updated}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}