import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, ArrowRight, Microscope, Dna, FileText } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Column: Content */}
          <div className="space-y-10">
            {/* Circular Profile Box */}
            <motion.div 
              variants={itemVariants}
              className="relative w-24 h-24 md:w-32 md:h-32 mb-4"
            >
              <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full animate-pulse" />
              <div className="relative w-full h-full glass rounded-full p-2 border-white/10 group overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden border border-white/5 relative z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" 
                    alt="PFP" 
                    className="w-full h-full object-cover grayscale brightness-110 group-hover:grayscale-0 transition-all duration-700 hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400">Available for Innovation</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-white italic"
              >
                IBRAHIM TAHIR <br />
                <span className="text-white/40">SINDHU</span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-lg md:text-xl text-white/50 font-light max-w-lg leading-relaxed"
              >
                Bridging the gap between <span className="text-white">Molecular Biotechnology</span> and <span className="text-white">Digital Research</span> to engineer sustainable global solutions.
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-white/70 border-white/5">
                <Dna size={16} className="text-blue-400" />
                <span className="text-xs font-semibold tracking-wider">BIO-TECHNOLOGIST</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-white/70 border-white/5">
                <Microscope size={16} className="text-cyan-400" />
                <span className="text-xs font-semibold tracking-wider">RESEARCHER</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-5 pt-4">
              <a href="#projects" className="px-8 py-4 bg-white text-black font-bold text-sm tracking-wide rounded-full hover:bg-white/90 transition-all flex items-center gap-2 shadow-xl shadow-white/5 group">
                VIEW PROJECTS
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-8 py-4 glass text-white font-bold text-sm tracking-wide rounded-full hover:glass-hover transition-all border-white/10 flex items-center gap-2">
                LET'S TALK
              </a>
            </motion.div>
          </div>

          {/* Right Column: Visual Element */}
          <motion.div 
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <div className="relative z-20 glass-card p-4 rounded-[40px] transform hover:rotate-2 transition-all duration-700">
              <div className="overflow-hidden rounded-[30px] aspect-[4/5] relative group">
                <img 
                  src="https://images.unsplash.com/photo-1541339905195-03f444a1b6ad?q=80&w=800&auto=format&fit=crop" 
                  alt="Ibrahim Tahir Sindhu" 
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 p-6 glass backdrop-blur-xl border-white/10 rounded-2xl max-w-[200px]">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2 font-bold">Latest Publication</p>
                  <p className="text-sm font-semibold text-white leading-snug">Advancements in Microbial Enzyme Synthesis</p>
                  <a href="#" className="mt-3 text-xs text-blue-400 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    Read Paper <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>

            {/* Floaties */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 glass rounded-3xl flex items-center justify-center border-white/10"
            >
              <FileText className="text-white/40" size={32} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
