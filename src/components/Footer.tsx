import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-20 pb-12 bg-bg-deep border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-xl font-bold tracking-tight text-white">IBRAHIM <span className="text-white/40">SINDHU</span></h2>
            <p className="text-xs text-white/30 max-w-xs leading-relaxed uppercase tracking-widest font-bold">
              Engineering the Biological Future.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-white transition-all"><Github size={18} /></a>
            <a href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-white transition-all"><Linkedin size={18} /></a>
            <a href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-white transition-all"><Twitter size={18} /></a>
          </div>

          <button 
            onClick={scrollToTop}
            className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold">
            © {new Date().getFullYear()} IBRAHIM TAHIR SINDHU — ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-[9px] text-white/20 hover:text-white/40 transition-colors uppercase tracking-[0.1em] font-bold">Project Archive</a>
            <a href="#" className="text-[9px] text-white/20 hover:text-white/40 transition-colors uppercase tracking-[0.1em] font-bold">Curriculum Vitae</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
