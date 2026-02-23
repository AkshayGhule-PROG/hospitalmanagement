import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const STACK = [
  // Current
  { name: 'Node.js',     status: 'active',   color: 'from-green-500/20 to-green-600/20',   border: 'border-green-500/20',   text: 'text-green-400',   emoji: '🟢' },
  { name: 'Express.js',  status: 'active',   color: 'from-slate-500/15 to-slate-600/15',  border: 'border-slate-500/20',   text: 'text-slate-300',   emoji: '⚡' },
  { name: 'React 18',    status: 'active',   color: 'from-sky-500/20 to-sky-600/20',      border: 'border-sky-500/20',     text: 'text-sky-400',     emoji: '⚛️' },
  { name: 'Vite',        status: 'active',   color: 'from-violet-500/15 to-violet-600/15', border: 'border-violet-500/20', text: 'text-violet-400',  emoji: '⚡' },
  { name: 'Tailwind CSS',status: 'active',   color: 'from-cyan-500/20 to-cyan-600/20',    border: 'border-cyan-500/20',    text: 'text-cyan-400',    emoji: '🎨' },
  { name: 'Framer Motion',status:'active',   color: 'from-pink-500/15 to-pink-600/15',    border: 'border-pink-500/20',    text: 'text-pink-400',    emoji: '✨' },
  { name: 'Lucide Icons',status: 'active',   color: 'from-indigo-500/15 to-indigo-600/15',border: 'border-indigo-500/20',  text: 'text-indigo-400',  emoji: '🎯' },
  // Planned
  { name: 'MongoDB',     status: 'planned',  color: 'from-emerald-500/10 to-emerald-600/10', border: 'border-emerald-500/15', text: 'text-emerald-500/70', emoji: '🗄️' },
  { name: 'Mongoose',    status: 'planned',  color: 'from-red-500/10 to-red-600/10',      border: 'border-red-500/15',     text: 'text-red-500/70',  emoji: '🔗' },
  { name: 'JWT Auth',    status: 'planned',  color: 'from-amber-500/10 to-amber-600/10',  border: 'border-amber-500/15',   text: 'text-amber-500/70',emoji: '🔐' },
  { name: 'Docker',      status: 'planned',  color: 'from-blue-500/10 to-blue-600/10',    border: 'border-blue-500/15',    text: 'text-blue-500/70', emoji: '🐳' },
  { name: 'TypeScript',  status: 'planned',  color: 'from-sky-500/10 to-sky-600/10',      border: 'border-sky-500/15',     text: 'text-sky-500/70',  emoji: '📘' },
]

export default function TechStack() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section id="stack" className="relative py-28 bg-surface-800/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4"
          >
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Tech Stack</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4"
          >
            Powered by the<br />
            <span className="gradient-text">best in class.</span>
          </motion.h2>
        </div>

        <div className="mb-6">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest text-center mb-4">Currently Active</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {STACK.filter((s) => s.status === 'active').map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.05, duration: 0.35, ease: 'backOut' }}
                whileHover={{ scale: 1.06, y: -2 }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br ${tech.color} border ${tech.border} cursor-default transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]`}
              >
                <span className="text-base leading-none">{tech.emoji}</span>
                <span className={`text-sm font-semibold ${tech.text}`}>{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold text-slate-600 uppercase tracking-widest text-center mb-4">Coming Soon</p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {STACK.filter((s) => s.status === 'planned').map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.05, duration: 0.35, ease: 'backOut' }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-br ${tech.color} border ${tech.border} opacity-50 cursor-default`}
              >
                <span className="text-sm leading-none grayscale">{tech.emoji}</span>
                <span className={`text-xs font-medium ${tech.text}`}>{tech.name}</span>
                <span className="text-[9px] text-slate-600 font-bold ml-0.5">SOON</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
