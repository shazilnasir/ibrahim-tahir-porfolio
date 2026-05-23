import { motion } from 'motion/react';
import { Microscope, Code2, FlaskConical, Database, Laptop, Shield } from 'lucide-react';

const skillCategories = [
  {
    title: "Laboratory Expertise",
    icon: <FlaskConical size={20} />,
    skills: ["Molecular Biology", "Genetic Engineering", "Microbiology", "Biochemistry", "Pathogen Diagnosis"]
  },
  {
    title: "Computational Analysis",
    icon: <Code2 size={20} />,
    skills: ["Bioinformatics", "Sequence Alignment", "Data Analytics (R/Python)", "Clinical Data Systems"]
  },
  {
    title: "Project & Research",
    icon: <Shield size={20} />,
    skills: ["Experimental Design", "Grant Writing", "Quality Control", "Research Methodology", "Compliance"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-bg-deep">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-8 sticky top-32">
            <div className="space-y-4">
              <h2 className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase">Technical Stack</h2>
              <h3 className="text-5xl md:text-6xl font-bold tracking-tight">VERSATILE <br /><span className="text-white/20 italic">CAPABILITIES.</span></h3>
            </div>
            <p className="text-white/50 text-base md:text-lg font-light leading-relaxed max-w-sm">
              Bridging the gap between empirical laboratory research and specialized computational data analysis.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-bold text-white">95%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Research Precision</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">88%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Digital Integration</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-10 space-y-8 group hover:border-white/10"
              >
                <div className="flex items-center gap-4 text-blue-400">
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center border-white/5">
                    {cat.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-tight">{cat.title}</h4>
                </div>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-4 py-2 glass rounded-lg text-sm text-white/60 font-medium group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
