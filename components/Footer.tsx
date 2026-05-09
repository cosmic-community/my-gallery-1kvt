export default function Footer() {
  return (
    <footer className="mt-20 border-t border-cyber-purple/30 bg-cyber-dark/50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="font-display text-lg bg-gradient-to-r from-cyber-purple-light to-cyber-glow bg-clip-text text-transparent font-bold mb-2">
            "Stories aren't created by machines. They're created by people."
          </p>
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} My Gallery. A cyberpunk journey through AI comics.
          </p>
        </div>
      </div>
    </footer>
  );
}