import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-cyber-bg/80 border-b border-cyber-purple/30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-purple to-cyber-blue flex items-center justify-center text-2xl group-hover:animate-glow">
            🎨
          </div>
          <span className="font-display font-bold text-xl bg-gradient-to-r from-cyber-purple-light to-cyber-glow bg-clip-text text-transparent">
            MY GALLERY
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white/80 hover:text-cyber-glow transition-colors font-medium">
            Home
          </Link>
          <Link href="/comics" className="text-white/80 hover:text-cyber-glow transition-colors font-medium">
            Comics
          </Link>
          <Link href="/chapters" className="text-white/80 hover:text-cyber-glow transition-colors font-medium">
            Chapters
          </Link>
          <Link href="/panels" className="text-white/80 hover:text-cyber-glow transition-colors font-medium">
            Panels
          </Link>
          <Link href="/characters" className="text-white/80 hover:text-cyber-glow transition-colors font-medium">
            Characters
          </Link>
        </nav>

        <Link href="/comics" className="md:hidden text-cyber-glow">
          Browse →
        </Link>
      </div>
    </header>
  );
}