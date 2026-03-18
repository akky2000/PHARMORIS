"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { kpiData } from "@/data/mockData";
import KpiCardSkeleton from "@/components/KpiCardSkeleton";

//  client-side only components
const KpiCard = dynamic(() => import("@/components/KpiCard"), {
  ssr: false,
});

const ChartCard = dynamic(() => import("@/components/ChartCard"), {
  ssr: false,
});

const DataTable = dynamic(() => import("@/components/DataTable"), {
  ssr: false,
});

export default function Dashboard() {

  //  loading state properly inside component
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0B]">

      {/* Sidebar */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="md:ml-60 flex flex-col min-h-screen">

        {/* Navbar */}
        <Navbar />

        {/* Content */}
        <main className="flex-1 px-4 py-6 md:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">

          {/*  KPI SECTION */}
          <motion.div
            initial={false}
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            <h2 className="text-sm text-gray-400 mb-3">
              Overview
            </h2>

            {/*  SKELETON and DATA SWITCH */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <KpiCardSkeleton key={i} />
                ))
              ) : (
                kpiData.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <KpiCard {...item} />
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>

          {/*  CHART */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-sm text-gray-400 mb-3">
              Analytics
            </h2>

            <ChartCard />
          </motion.div>

          {/*  TABLE SECTION */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm text-gray-400 mb-3">
              Medicine Supply Data
            </h2>

            <DataTable />
          </motion.div>

        </main>
      </div>
    </div>
  );
}