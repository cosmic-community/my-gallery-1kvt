// app/comics/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getComic, getChapters } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';
import ChapterCard from '@/components/ChapterCard';
import CharacterCard from '@/components/CharacterCard';

export default async function ComicDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const comic = await getComic(slug);
  
  if (!comic) {
    notFound();
  }

  const allChapters = await getChapters();
  const comicChapters = allChapters.filter(
    (c) => c.metadata?.comic?.id === comic.id
  );
  
  const cover = comic.metadata?.cover_image;
  const title = getMetafieldValue(comic.metadata?.title) || comic.title;
  const tagline = getMetafieldValue(comic.metadata?.tagline);
  const description = getMetafieldValue(comic.metadata?.description);
  const visualStyle = getMetafieldValue(comic.metadata?.visual_style);
  const characters = comic.metadata?.characters || [];

  return (
    <div>
      {/* Hero */}
      <div className="relative">
        {cover && (
          <div className="absolute inset-0 overflow-hidden">
            <img 
              src={`${cover.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress&blur=50`}
              alt=""
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-bg/70 via-cyber-bg/80 to-cyber-bg" />
          </div>
        )}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <Link href="/comics" className="text-cyber-glow hover:text-cyber-purple-light text-sm mb-6 inline-block">
            ← Back to Comics
          </Link>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {cover && (
              <div className="cyber-card rounded-2xl overflow-hidden aspect-[3/4] max-w-md mx-auto md:mx-0">
                <img 
                  src={`${cover.imgix_url}?w=1200&h=1600&fit=crop&auto=format,compress`}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-3">📖 Comic</div>
              <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-4 leading-tight">
                {title}
              </h1>
              {tagline && (
                <p className="text-xl text-cyber-purple-light italic mb-6">"{tagline}"</p>
              )}
              {description && (
                <p className="text-white/70 text-lg leading-relaxed mb-6">{description}</p>
              )}
              {visualStyle && (
                <div className="cyber-card rounded-lg p-4 mb-6">
                  <div className="text-cyber-glow font-display text-xs uppercase tracking-widest mb-2">Visual Style</div>
                  <p className="text-white/80 text-sm">{visualStyle}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chapters */}
      {comicChapters.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-6">
            📑 Chapters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comicChapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </section>
      )}

      {/* Characters */}
      {characters.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-6">
            👤 Characters
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}