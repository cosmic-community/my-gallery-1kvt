import { getChapters } from '@/lib/cosmic';
import ChapterCard from '@/components/ChapterCard';

export default async function ChaptersPage() {
  const chapters = await getChapters();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <div className="text-cyber-glow font-display text-sm uppercase tracking-widest mb-2">📑 Story</div>
        <h1 className="font-display font-black text-5xl md:text-6xl bg-gradient-to-r from-cyber-blue-light to-cyber-glow bg-clip-text text-transparent mb-4">
          All Chapters
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Follow the story from chapter to chapter, frame by frame, into the heart of the digital world.
        </p>
      </div>

      {chapters.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-white/60">No chapters yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => (
            <ChapterCard key={chapter.id} chapter={chapter} />
          ))}
        </div>
      )}
    </div>
  );
}