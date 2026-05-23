import { motion } from 'motion/react';
import { Mail, Send, MapPin, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-bg-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase">Start a Conversation</h2>
              <h3 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.05]">
                LET'S BUILD <br />
                <span className="text-white/20 italic">SOMETHING.</span>
              </h3>
              <p className="text-white/50 text-lg font-light leading-relaxed max-w-md">
                Available for collaborative research studies, technical consultation, and innovative bio-tech initiatives.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-white/40 group-hover:text-blue-400 transition-all border-white/5">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Email me</p>
                  <p className="text-lg font-medium text-white italic">shazilnasir5@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-white/40 group-hover:text-cyan-400 transition-all border-white/5">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Location</p>
                  <p className="text-lg font-medium text-white italic">Lahore, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pt-4">
              <a href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all border-white/5">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all border-white/5">
                <Github size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[40px] border-white/5"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/30 ml-1">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/[0.03] border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-blue-500 transition-all text-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/30 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/[0.03] border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-blue-500 transition-all text-sm"
                    placeholder="example@company.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/30 ml-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/[0.03] border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-blue-500 transition-all text-sm resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                type="submit"
                className="group relative w-full h-16 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-2xl overflow-hidden active:scale-95 transition-all shadow-xl shadow-white/5"
              >
                <span className="relative z-10 flex items-center justify-center gap-3 group-hover:gap-5 transition-all">
                  Send Message <Send size={16} />
                </span>
                <div className="absolute inset-0 bg-blue-500 translate-y-full group-hover:translate-y-0 text-white flex items-center justify-center transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
