import Link from 'next/link';
import type { Character } from '@/types';
import { getMetafieldValue } from '@/types';

export default function CharacterCard({ character }: { character: Character }) {
  const image = character.metadata?.character_image;
  const name = getMetafieldValue(character.metadata?.name) || character.title;
  const role = getMetafieldValue(character.metadata?.role);
  const description = getMetafieldValue(character.metadata?.description);
  
  return (
    <Link href={`/characters/${character.slug}`} className="cyber-card rounded-xl overflow-hidden block group">
      <div className="relative aspect-square overflow-hidden bg-cyber-dark">
        {image ? (
          <img 
            src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-cyber-purple/20 to-cyber-pink/20">👤</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-cyber-bg/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-display font-black text-2xl text-white group-hover:text-cyber-glow transition-colors">
            {name}
          </h3>
          {role && (
            <div className="inline-block mt-1 px-2 py-1 bg-cyber-purple/60 backdrop-blur-sm rounded text-xs font-medium uppercase tracking-wider">
              {role}
            </div>
          )}
        </div>
      </div>
      {description && (
        <div className="p-4">
          <p className="text-white/70 text-sm line-clamp-3">{description}</p>
        </div>
      )}
    </Link>
  );
}