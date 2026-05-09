export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-cyber-purple/30 border-t-cyber-glow animate-spin" />
        <p className="font-display uppercase tracking-widest text-cyber-glow">Loading...</p>
      </div>
    </div>
  );
}