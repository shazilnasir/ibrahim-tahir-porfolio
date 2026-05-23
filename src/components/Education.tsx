import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const education = [
  {
    degree: "Master of Science in Biotechnology",
    institution: "University of the Punjab",
    period: "2020 — 2022",
    location: "Lahore, Pakistan",
    description: "Specialized in Molecular Biology and Genetic Engineering. Conducted high-level research on microbial enzyme production with industrial application focus.",
    achievement: "Thesis Honors"
  },
  {
    degree: "Bachelor of Science in Biology",
    institution: "Government College University",
    period: "2016 — 2020",
    location: "Lahore, Pakistan",
    description: "Intensive foundation in biological sciences with focus on microbiology and biochemistry, completing multiple semester projects on ecosystem analysis.",
    achievement: "Gold Medal Mention"
  }
];

export default function Education() {
  return (
    <section id="education" className="section-padding bg-bg-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-20">
          <div className="space-y-4">
            <h2 className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase">Academic Roadmap</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
              EDUCATIONAL <span className="text-white/20 italic">JOURNEY.</span>
            </h3>
          </div>
          <p className="max-w-sm text-white/50 text-sm md:text-base leading-relaxed">
            A background rooted in rigorous scientific study and continuous learning at top-tier institutions.
          </p>
        </div>

        <div className="relative space-y-16">
          {education.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              <div className="grid md:grid-cols-12 md:gap-12 items-start">
                <div className="md:col-span-3 pb-4 md:pb-0">
                  <div className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
                    <div className="flex items-center gap-2 text-white/60 text-sm font-bold tracking-widest uppercase">
                      <Calendar size={14} className="text-blue-500" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mt-1">
                      <MapPin size={10} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-9">
                  <div className="glass p-8 md:p-10 hover:border-white/10 group transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div className="space-y-1">
                        <h4 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors uppercase italic">{item.degree}</h4>
                        <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
                          <GraduationCap size={16} />
                          <span>{item.institution}</span>
                        </div>
                      </div>
                      
                      {item.achievement && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                          <Award size={12} />
                          {item.achievement}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-white/40 text-sm md:text-base font-light leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
