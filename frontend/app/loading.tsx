export default function Loading() {
  return (
    <div className="min-h-screen bg-[#111008] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-9 h-9 rounded-full border-2 border-white/[0.08] border-t-[#D4A843] animate-spin" />
        <p className="font-mono text-xs text-[#B5AFA0] uppercase tracking-widest">
          Loading...
        </p>
      </div>
    </div>
  );
}
