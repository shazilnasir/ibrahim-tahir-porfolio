
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const certificates = [
  { id: 1, title: 'Molecular Biology & Genetics', issuer: 'University of Punjab', image: 'https://images.unsplash.com/photo-1532187863486-abf9d3a01490?q=80&w=400&auto=format&fit=crop' },
  { id: 2, title: 'Clinical Trial Management', issuer: 'Johns Hopkins', image: 'https://images.unsplash.com/photo-1579152276508-8e6f1f46d5c6?q=80&w=400&auto=format&fit=crop' },
  { id: 3, title: 'Bioprocess Engineering', issuer: 'MIT Professional Education', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=400&auto=format&fit=crop' },
  { id: 4, title: 'Immunology Specialist', issuer: 'Harvard Medical School', image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=400&auto=format&fit=crop' },
  { id: 5, title: 'Bionanotechnology Certificate', issuer: 'Stanford University', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=400&auto=format&fit=crop' },
  { id: 6, title: 'Applied Bioinformatics', issuer: 'Swiss Institute of Bioinformatics', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop' },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="certificates" className="py-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass p-1 p-y-8 md:p-12 overflow-hidden">
          <div className="flex justify-between items-center mb-10 px-6">
            <div>
              <h2 className="text-sm uppercase tracking-[0.2em] text-white/60 font-bold mb-1">Certifications</h2>
              <p className="text-xs text-white/30 italic uppercase">Verified Professional Catalog</p>
            </div>
            <div className="hidden md:block h-px flex-1 mx-8 bg-white/5" />
            <span className="text-[10px] text-white/20 tracking-tighter">AUTO-SCROLLING</span>
          </div>

          <div className="relative flex overflow-x-hidden mask-fade">
            <div className="flex whitespace-nowrap gap-6 px-6 w-max animate-infinite-scroll">
              {[...certificates, ...certificates].map((cert, idx) => (
                <div 
                  key={`${cert.id}-${idx}`} 
                  onClick={() => setSelectedImage(cert.image)}
                  className="flex-none w-64 h-40 glass group cursor-pointer hover:border-white/20 transition-all relative overflow-hidden"
                >
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full glass p-2 rounded-xl overflow-hidden cursor-default"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 glass rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all z-10"
              >
                <X size={20} />
              </button>
              <img 
                src={selectedImage} 
                alt="Certificate Detail" 
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
