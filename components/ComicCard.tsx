import Link from 'next/link';
import type { Comic } from '@/types';
import { getMetafieldValue } from '@/types';

export default function ComicCard({ comic }: { comic: Comic }) {
  const cover = comic.metadata?.cover_image;
  const title = getMetafieldValue(comic.metadata?.title) || comic.title;
  const tagline = getMetafieldValue(comic.metadata?.tagline);
  
  return (
    <Link href={`/comics/${comic.slug}`} className="cyber-card rounded-xl overflow-hidden block group">
      <div className="relative aspect-[3/4] overflow-hidden bg-cyber-dark">
        {cover ? (
          <img 
            src={`${cover.imgix_url}?w=800&h=1066&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">📖</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-cyber-bg/40 to-transparent" />
        <div className="absolute top-3 left-3 px-3 py-1 bg-cyber-purple/80 backdrop-blur-sm rounded-full text-xs font-display font-bold uppercase tracking-wider">
          Comic
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-cyber-glow transition-colors line-clamp-2">
          {title}
        </h3>
        {tagline && (
          <p className="text-cyber-purple-light text-sm italic line-clamp-2">{tagline}</p>
        )}
      </div>
    </Link>
  );
}