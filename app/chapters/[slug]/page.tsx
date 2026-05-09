// app/chapters/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getChapter, getPanelsByChapter } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';

export default async function ChapterDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const chapter = await getChapter(slug);
  
  if (!chapter) {
    notFound();
  }

  const panels = await getPanelsByChapter(chapter.id);
  
  const cover = chapter.metadata?.cover_image;
  const chapterTitle = getMetafieldValue(chapter.metadata?.chapter_title) || chapter.title;
  const chapterNumber = chapter.metadata?.chapter_number;
  const summary = getMetafieldValue(chapter.metadata?.summary);
  const comic = chapter.metadata?.comic;

  return (
    <div>
      {/* Hero */}
      <div className="relative">
        {cover && (
          <div className="absolute inset-0 overflow-hidden">
            <img 
              src={`${cover.imgix_url}?w=2400&h=1000&fit=crop&auto=format,compress`}
              alt=""
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-bg/60 via-cyber-bg/80 to-cyber-bg" />
          </div>
        )}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <Link href="/chapters" className="text-cyber-glow hover:text-cyber-purple-light text-sm mb-6 inline-block">
            ← Back to Chapters
          </Link>
          <div className="max-w-4xl">
            {comic && (
              <Link 
                href={`/comics/${comic.slug}`} 
                className="text-cyber-purple-light hover:text-cyber-glow text-sm font-medium mb-3 inline-block"
              >
                📖 {comic.title}
              </Link>
            )}
            <div className="flex items-center gap-4 mb-4">
              {chapterNumber !== undefined && (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyber-purple to-cyber-blue flex items-center justify-center font-display font-black text-2xl shadow-lg">
                  {chapterNumber}
                </div>
              )}
              <div className="text-cyber-glow font-display text-sm uppercase tracking-widest">
                Chapter {chapterNumber || '—'}
              </div>
            </div>
            <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-6 leading-tight">
              {chapterTitle}
            </h1>
            {summary && (
              <p className="text-white/70 text-lg leading-relaxed max-w-3xl">{summary}</p>
            )}
          </div>
        </div>
      </div>

      {/* Panels - Comic Reader Style */}
      {panels.length > 0 ? (
        <section className="container mx-auto px-4 py-12">
          <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-8 text-center">
            🎬 Panels
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {panels.map((panel, index) => {
              const image = panel.metadata?.panel_image;
              const panelTitle = getMetafieldValue(panel.metadata?.panel_title) || panel.title;
              const dialogue = getMetafieldValue(panel.metadata?.dialogue);
              const sceneDesc = getMetafieldValue(panel.metadata?.scene_description);
              const order = panel.metadata?.panel_order;
              
              return (
                <Link 
                  key={panel.id} 
                  href={`/panels/${panel.slug}`}
                  className="cyber-card rounded-2xl overflow-hidden block group"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative aspect-square md:aspect-auto bg-cyber-dark overflow-hidden">
                      {image ? (
                        <img 
                          src={`${image.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                          alt={panelTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl">🎬</div>
                      )}
                      <div className="absolute top-4 left-4 px-4 py-2 bg-cyber-bg/80 backdrop-blur-sm border border-cyber-purple/50 rounded-full font-display font-bold text-sm">
                        Panel {order ?? index + 1}
                      </div>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col justify-center">
                      <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-cyber-glow transition-colors">
                        {panelTitle}
                      </h3>
                      {dialogue && (
                        <div className="cyber-card rounded-lg p-4 mb-4 border-l-4 border-cyber-purple">
                          <div className="text-cyber-glow font-display text-xs uppercase tracking-widest mb-1">Dialogue</div>
                          <p className="text-white/90 italic">"{dialogue}"</p>
                        </div>
                      )}
                      {sceneDesc && (
                        <p className="text-white/60 text-sm leading-relaxed">{sceneDesc}</p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-white/60">No panels in this chapter yet.</p>
        </section>
      )}
    </div>
  );
}