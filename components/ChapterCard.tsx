import Link from 'next/link';
import type { Chapter } from '@/types';
import { getMetafieldValue } from '@/types';

export default function ChapterCard({ chapter }: { chapter: Chapter }) {
  const cover = chapter.metadata?.cover_image;
  const chapterTitle = getMetafieldValue(chapter.metadata?.chapter_title) || chapter.title;
  const chapterNumber = chapter.metadata?.chapter_number;
  const summary = getMetafieldValue(chapter.metadata?.summary);
  
  return (
    <Link href={`/chapters/${chapter.slug}`} className="cyber-card rounded-xl overflow-hidden block group">
      <div className="relative aspect-video overflow-hidden bg-cyber-dark">
        {cover ? (
          <img 
            src={`${cover.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
            alt={chapterTitle}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-cyber-purple/20 to-cyber-blue/20">📑</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent" />
        {chapterNumber !== undefined && (
          <div className="absolute top-3 right-3 w-12 h-12 rounded-full bg-gradient-to-br from-cyber-purple to-cyber-blue flex items-center justify-center font-display font-black text-lg shadow-lg">
            {chapterNumber}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="text-xs font-display uppercase tracking-widest text-cyber-glow mb-2">
          Chapter {chapterNumber || '—'}
        </div>
        <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-cyber-glow transition-colors line-clamp-2">
          {chapterTitle}
        </h3>
        {summary && (
          <p className="text-white/60 text-sm line-clamp-3">{summary}</p>
        )}
      </div>
    </Link>
  );
}