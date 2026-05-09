import Link from 'next/link';
import { getComics, getChapters, getCharacters, getPanels } from '@/lib/cosmic';
import ComicCard from '@/components/ComicCard';
import ChapterCard from '@/components/ChapterCard';
import CharacterCard from '@/components/CharacterCard';

export default async function HomePage() {
  const [comics, chapters, characters, panels] = await Promise.all([
    getComics(),
    getChapters(),
    getCharacters(),
    getPanels(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-bg/50 via-transparent to-cyber-bg" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 mb-6 rounded-full bg-cyber-purple/20 border border-cyber-purple/50 backdrop-blur-sm">
              <span className="text-cyber-glow font-display text-sm uppercase tracking-widest">⚡ Welcome to the Digital City</span>
            </div>
            <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
              <span className="bg-gradient-to-r from-cyber-purple-light via-cyber-pink to-cyber-glow bg-clip-text text-transparent">
                MY GALLERY
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl mx-auto">
              A neon-soaked journey through AI-generated comics. Where pixels dream, characters live, and stories are forged.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link 
                href="/comics" 
                className="cyber-button px-8 py-4 rounded-lg font-display font-bold uppercase tracking-wider text-white"
              >
                Explore Comics →
              </Link>
              <Link 
                href="/characters" 
                className="px-8 py-4 rounded-lg font-display font-bold uppercase tracking-wider border border-cyber-purple/50 text-white hover:bg-cyber-purple/20 transition-colors"
              >
                Meet Characters
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
              <div className="cyber-card p-6 rounded-xl text-center">
                <div className="text-4xl font-display font-black bg-gradient-to-r from-cyber-purple-light to-cyber-glow bg-clip-text text-transparent">
                  {comics.length}
                </div>
                <div className="text-white/60 text-sm uppercase tracking-wider mt-2">Comics</div>
              </div>
              <div className="cyber-card p-6 rounded-xl text-center">
                <div className="text-4xl font-display font-black bg-gradient-to-r from-cyber-blue-light to-cyber-glow bg-clip-text text-transparent">
                  {chapters.length}
                </div>
                <div className="text-white/60 text-sm uppercase tracking-wider mt-2">Chapters</div>
              </div>
              <div className="cyber-card p-6 rounded-xl text-center">
                <div className="text-4xl font-display font-black bg-gradient-to-r from-cyber-pink to-cyber-purple-light bg-clip-text text-transparent">
                  {panels.length}
                </div>
                <div className="text-white/60 text-sm uppercase tracking-wider mt-2">Panels</div>
              </div>
              <div className="cyber-card p-6 rounded-xl text-center">
                <div className="text-4xl font-display font-black bg-gradient-to-r from-cyber-glow to-cyber-blue-light bg-clip-text text-transparent">
                  {characters.length}
                </div>
                <div className="text-white/60 text-sm uppercase tracking-wider mt-2">Characters</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Comics */}
      {comics.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">📖 Featured</div>
              <h2 className="font-display font-black text-4xl md:text-5xl text-white">Comics</h2>
            </div>
            <Link href="/comics" className="text-cyber-glow hover:text-cyber-purple-light font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {comics.slice(0, 3).map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        </section>
      )}

      {/* Chapters */}
      {chapters.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">📑 Story</div>
              <h2 className="font-display font-black text-4xl md:text-5xl text-white">Chapters</h2>
            </div>
            <Link href="/chapters" className="text-cyber-glow hover:text-cyber-purple-light font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.slice(0, 6).map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </section>
      )}

      {/* Characters */}
      {characters.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">👤 Cast</div>
              <h2 className="font-display font-black text-4xl md:text-5xl text-white">Characters</h2>
            </div>
            <Link href="/characters" className="text-cyber-glow hover:text-cyber-purple-light font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.slice(0, 4).map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}