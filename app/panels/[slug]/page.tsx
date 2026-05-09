// app/panels/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPanel } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';

export default async function PanelDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const panel = await getPanel(slug);
  
  if (!panel) {
    notFound();
  }

  const image = panel.metadata?.panel_image;
  const panelTitle = getMetafieldValue(panel.metadata?.panel_title) || panel.title;
  const order = panel.metadata?.panel_order;
  const dialogue = getMetafieldValue(panel.metadata?.dialogue);
  const sceneDesc = getMetafieldValue(panel.metadata?.scene_description);
  const chapter = panel.metadata?.chapter;

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/panels" className="text-cyber-glow hover:text-cyber-purple-light text-sm mb-6 inline-block">
        ← Back to Panels
      </Link>
      
      <div className="max-w-5xl mx-auto">
        {chapter && (
          <Link 
            href={`/chapters/${chapter.slug}`} 
            className="text-cyber-purple-light hover:text-cyber-glow text-sm font-medium mb-3 inline-block"
          >
            📑 {chapter.title}
          </Link>
        )}
        
        <div className="flex items-center gap-3 mb-4">
          {order !== undefined && (
            <div className="px-4 py-2 bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full font-display font-bold text-sm">
              Panel #{order}
            </div>
          )}
        </div>
        
        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-8">
          {panelTitle}
        </h1>

        {image && (
          <div className="cyber-card rounded-2xl overflow-hidden mb-8">
            <img 
              src={`${image.imgix_url}?w=2000&h=2000&fit=max&auto=format,compress`}
              alt={panelTitle}
              className="w-full h-auto"
            />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {dialogue && (
            <div className="cyber-card rounded-xl p-6 border-l-4 border-cyber-purple">
              <div className="text-cyber-glow font-display text-xs uppercase tracking-widest mb-3">💬 Dialogue</div>
              <p className="text-white text-lg italic leading-relaxed">"{dialogue}"</p>
            </div>
          )}
          
          {sceneDesc && (
            <div className="cyber-card rounded-xl p-6 border-l-4 border-cyber-blue">
              <div className="text-cyber-glow font-display text-xs uppercase tracking-widest mb-3">🎬 Scene</div>
              <p className="text-white/80 leading-relaxed">{sceneDesc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}