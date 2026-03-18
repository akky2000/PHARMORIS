// for fast loading we have build skeleton of table...



export default function TableSkeleton() {
  return (
    <div className="bg-[#111111] border border-[#262626] rounded-2xl p-6 space-y-4 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-4 bg-[#1A1A1A] rounded"></div>
      ))}
    </div>
  );
}