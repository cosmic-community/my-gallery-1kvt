import { getCharacters } from '@/lib/cosmic';
import CharacterCard from '@/components/CharacterCard';

export default async function CharactersPage() {
  const characters = await getCharacters();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">👤 Cast</div>
        <h1 className="font-display font-black text-5xl md:text-6xl bg-gradient-to-r from-cyber-glow to-cyber-pink bg-clip-text text-transparent mb-4">
          Characters
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Meet the heroes, villains, and digital souls that inhabit this neon-lit universe.
        </p>
      </div>

      {characters.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-white/60">No characters yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
}