import { getPanels } from '@/lib/cosmic';
import PanelCard from '@/components/PanelCard';

export default async function PanelsPage() {
  const panels = await getPanels();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">🎬 Frames</div>
        <h1 className="font-display font-black text-5xl md:text-6xl bg-gradient-to-r from-cyber-pink to-cyber-purple-light bg-clip-text text-transparent mb-4">
          All Panels
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Every frame tells a story. Browse all the panels that bring this neon world to life.
        </p>
      </div>

      {panels.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-white/60">No panels yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {panels.map((panel) => (
            <PanelCard key={panel.id} panel={panel} />
          ))}
        </div>
      )}
    </div>
  );
}