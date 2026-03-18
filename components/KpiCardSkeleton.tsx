// for fast loading we have build skeleton of kpi card...

export default function KpiCardSkeleton() {
  return (
    <div className="bg-[#111111] border border-[#262626] p-5 rounded-2xl animate-pulse space-y-3">
      <div className="h-3 w-24 bg-[#1A1A1A] rounded"></div>
      <div className="h-6 w-20 bg-[#1A1A1A] rounded"></div>
      <div className="h-3 w-16 bg-[#1A1A1A] rounded"></div>
    </div>
  );
}