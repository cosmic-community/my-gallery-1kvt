import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-32 text-center">
      <div className="text-8xl mb-6">⚠️</div>
      <h1 className="font-display font-black text-6xl md:text-8xl bg-gradient-to-r from-cyber-pink to-cyber-purple-light bg-clip-text text-transparent mb-4">
        404
      </h1>
      <p className="text-2xl text-white/70 mb-2">Signal lost in the digital city</p>
      <p className="text-white/50 mb-8">This page doesn't exist in the matrix.</p>
      <Link 
        href="/"
        className="cyber-button inline-block px-8 py-4 rounded-lg font-display font-bold uppercase tracking-wider text-white"
      >
        Return Home
      </Link>
    </div>
  );
}