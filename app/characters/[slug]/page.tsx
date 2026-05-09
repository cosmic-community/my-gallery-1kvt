// app/characters/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCharacter, getComics } from '@/lib/cosmic';
import { getMetafieldValue } from '@/types';
import ComicCard from '@/components/ComicCard';

export default async function CharacterDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const character = await getCharacter(slug);
  
  if (!character) {
    notFound();
  }

  const allComics = await getComics();
  const characterComics = allComics.filter((comic) => 
    comic.metadata?.characters?.some((c) => c.id === character.id)
  );

  const image = character.metadata?.character_image;
  const name = getMetafieldValue(character.metadata?.name) || character.title;
  const role = getMetafieldValue(character.metadata?.role);
  const description = getMetafieldValue(character.metadata?.description);

  return (
    <div>
      <div className="container mx-auto px-4 py-12">
        <Link href="/characters" className="text-cyber-glow hover:text-cyber-purple-light text-sm mb-6 inline-block">
          ← Back to Characters
        </Link>
        
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {image && (
            <div className="cyber-card rounded-2xl overflow-hidden aspect-square">
              <img 
                src={`${image.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="flex flex-col justify-center">
            <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-3">👤 Character</div>
            <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-4 leading-tight">
              {name}
            </h1>
            
            {role && (
              <div className="inline-block self-start mb-6 px-4 py-2 bg-gradient-to-r from-cyber-purple to-cyber-pink rounded-full font-display font-bold uppercase tracking-wider text-sm">
                {role}
              </div>
            )}
            
            {description && (
              <div className="cyber-card rounded-xl p-6">
                <p className="text-white/80 text-lg leading-relaxed">{description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {characterComics.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-6">
            📖 Featured In
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {characterComics.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}