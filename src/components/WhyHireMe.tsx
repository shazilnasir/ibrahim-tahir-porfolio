import { motion } from 'motion/react';
import { Target, Zap, ShieldCheck, Microscope } from 'lucide-react';

const reasons = [
  {
    icon: <Microscope size={24} />,
    title: "Domain Expertise",
    text: "Deep theoretical and practical grounding in Molecular Biology and Genetic Engineering, enabling nuanced technical decisions."
  },
  {
    icon: <Zap size={24} />,
    title: "Digital Integration",
    text: "Unlike traditional researchers, I integrate computational tools and biological data analysis to accelerate discovery timelines."
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Rigor & Precision",
    text: "Experience in high-stakes lab environments translates to meticulous attention to detail in code and process documentation."
  },
  {
    icon: <Target size={24} />,
    title: "Mission Driven",
    text: "Every project is attacked with a focus on its real-world impact, whether it's health outcomes or environmental sustainability."
  }
];

export default function WhyHireMe() {
  return (
    <section className="section-padding bg-bg-deep relative overflow-hidden">
      {/* Background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase">The Competitive Edge</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">WHY COLLABORATE <span className="text-white/20 italic">WITH ME?</span></h3>
          <p className="text-white/50 text-sm md:text-lg font-light leading-relaxed">
            I don't just execute tasks; I bridge the gap between biological complexity and technological systems to build meaningful solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 space-y-6 hover:border-blue-500/30 group"
            >
              <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <div className="space-y-3">
                <h4 className="text-lg font-bold tracking-tight">{item.title}</h4>
                <p className="text-sm text-white/40 font-light leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
