import { getComics } from '@/lib/cosmic';
import ComicCard from '@/components/ComicCard';

export default async function ComicsPage() {
  const comics = await getComics();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">📖 Library</div>
        <h1 className="font-display font-black text-5xl md:text-6xl bg-gradient-to-r from-cyber-purple-light to-cyber-glow bg-clip-text text-transparent mb-4">
          All Comics
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Dive into worlds forged from pixels and imagination. Each comic is a journey through the digital frontier.
        </p>
      </div>

      {comics.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-white/60">No comics yet. The story begins soon...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {comics.map((comic) => (
            <ComicCard key={comic.id} comic={comic} />
          ))}
        </div>
      )}
    </div>
  );
}