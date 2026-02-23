import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const STATS = [
  { value: 8,   suffix: '',  label: 'Core Modules',        sub: 'Full feature scope',        gradient: 'from-sky-500 to-cyan-500' },
  { value: 12,  suffix: '+', label: 'REST API Endpoints',  sub: 'CRUD + business logic',     gradient: 'from-indigo-500 to-violet-500' },
  { value: 4,   suffix: '',  label: 'User Roles',          sub: 'Admin · Doctor · Nurse · FD', gradient: 'from-violet-500 to-pink-500' },
  { value: 100, suffix: '%', label: 'TypeScript-Ready',    sub: 'Typed from day one',        gradient: 'from-emerald-500 to-teal-500' },
  { value: 10,  suffix: '%', label: 'Project Complete',    sub: 'Foundation is solid',       gradient: 'from-amber-500 to-orange-500' },
  { value: 0,   suffix: '$', label: 'External Services',   sub: 'Zero vendor lock-in',       gradient: 'from-rose-500 to-pink-500' },
]

function StatCard({ stat, index }) {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative glass-card p-6 text-center overflow-hidden hover:-translate-y-1 transition-transform duration-300"
    >
      {/* Background gradient reveal on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500`} />

      <div className="relative z-10">
        {inView && (
          <div className={`text-4xl sm:text-5xl font-black mb-1 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
            {stat.value === 0 ? (
              <span>0{stat.suffix}</span>
            ) : (
              <>
                <CountUp end={stat.value} duration={2} delay={index * 0.1} />
                {stat.suffix}
              </>
            )}
          </div>
        )}
        <p className="text-sm font-bold text-slate-300 mb-1">{stat.label}</p>
        <p className="text-xs text-slate-600">{stat.sub}</p>
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section id="stats" className="relative py-28">
      {/* Top + bottom gradient lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/30 to-surface-900 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-sky-500/5 via-indigo-500/5 to-violet-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4"
          >
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">By the Numbers</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
          >
            Built to{' '}
            <span className="gradient-text">scale.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
