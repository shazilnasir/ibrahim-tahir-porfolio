import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    title: 'Genomic Analysis Platform',
    category: 'Bioinformatics / Genetics',
    image: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=800&auto=format&fit=crop',
    problem: 'Identifying hereditary disease markers in massive DNA sequence datasets was slow and manual.',
    solution: 'Engineered a Python-based analysis tool using symmetry-pattern algorithms to automate marker detection.',
    tags: ['Python', 'R', 'Biopython', 'Sequence Alignment'],
    live: '#',
    github: '#'
  },
  {
    title: 'Metabolic Optimization Study',
    category: 'Biosynthesis / Bio-engineering',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop',
    problem: 'Current microbial agents had low production efficiency for critical antibiotic precursors.',
    solution: 'Researched and redesigned E. coli metabolic pathways, increasing pharmaceutical precursor yield by 15%.',
    tags: ['Microbiology', 'Pathway Engineering', 'Fermentation'],
    live: '#',
    github: '#'
  },
  {
    title: 'Microbial Fuel Cell Prototype',
    category: 'Renewable Energy',
    image: 'https://images.unsplash.com/photo-1532187875605-1ef63426be0e?q=80&w=800&auto=format&fit=crop',
    problem: 'Waste treatment facilities consume massive amounts of energy without recovery.',
    solution: 'Designed a sustainable waste-to-energy prototype using localized microbial populations to generate voltage.',
    tags: ['Sustainability', 'Bio-electrics', 'Cell Topology'],
    live: '#',
    github: '#'
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-bg-deep">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-20">
          <div className="space-y-4">
            <h2 className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase">Architecture of Impact</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight">
              SELECTED <span className="text-white/20 italic">WORKS</span>
            </h3>
          </div>
          <p className="max-w-md text-white/50 text-sm md:text-base leading-relaxed">
            A focused look at research initiatives and technical implementations solving complex biological challenges.
          </p>
        </div>

        <div className="space-y-32">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col lg:items-center gap-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
            >
              {/* Project Image Panel */}
              <div className="lg:w-1/2 group relative">
                <div className="relative z-10 glass-card p-3 rounded-[32px] overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden rounded-[24px]">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="absolute -inset-4 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Project Info Panel */}
              <div className="lg:w-1/2 space-y-8">
                <div className="space-y-2">
                  <span className="text-blue-400 font-bold text-[10px] tracking-widest uppercase">{project.category}</span>
                  <h4 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{project.title}</h4>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="mt-1.5"><CheckCircle2 size={16} className="text-blue-400" /></div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Problem</p>
                      <p className="text-sm text-white/60 leading-relaxed">{project.problem}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1.5"><CheckCircle2 size={16} className="text-cyan-400" /></div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Solution</p>
                      <p className="text-sm text-white/60 leading-relaxed">{project.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 glass rounded-full text-[10px] text-white/40 font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-6 font-bold text-xs tracking-widest uppercase">
                  <a href={project.github} className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
                    <Github size={16} /> REPO
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
                    <ArrowUpRight size={16} /> LIVE DEMO
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
