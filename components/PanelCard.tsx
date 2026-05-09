import Link from 'next/link';
import type { Panel } from '@/types';
import { getMetafieldValue } from '@/types';

export default function PanelCard({ panel }: { panel: Panel }) {
  const image = panel.metadata?.panel_image;
  const panelTitle = getMetafieldValue(panel.metadata?.panel_title) || panel.title;
  const order = panel.metadata?.panel_order;
  const dialogue = getMetafieldValue(panel.metadata?.dialogue);
  
  return (
    <Link href={`/panels/${panel.slug}`} className="cyber-card rounded-xl overflow-hidden block group">
      <div className="relative aspect-square overflow-hidden bg-cyber-dark">
        {image ? (
          <img 
            src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={panelTitle}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20">🎬</div>
        )}
        {order !== undefined && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-cyber-bg/80 backdrop-blur-sm border border-cyber-purple/50 rounded-full text-xs font-display font-bold">
            #{order}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-base text-white mb-1 group-hover:text-cyber-glow transition-colors line-clamp-2">
          {panelTitle}
        </h3>
        {dialogue && (
          <p className="text-cyber-purple-light text-xs italic line-clamp-2">"{dialogue}"</p>
        )}
      </div>
    </Link>
  );
}