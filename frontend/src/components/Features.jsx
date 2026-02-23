import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  UserRound, Stethoscope, Calendar, BedDouble,
  Pill, BarChart3, ShieldCheck, FileText
} from 'lucide-react'

const FEATURES = [
  {
    icon: <UserRound size={22} />,
    title: 'Patient Management',
    desc: 'Admit, discharge, and track patients. Full medical history, ward assignments, and real-time condition monitoring.',
    gradient: 'from-sky-500/20 to-sky-600/20',
    border: 'group-hover:border-sky-500/40',
    icon_bg: 'bg-sky-500/15 text-sky-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(14,165,233,0.15)]',
    tag: 'Core Module',
  },
  {
    icon: <Stethoscope size={22} />,
    title: 'Doctor Directory',
    desc: 'Manage doctor profiles, specializations, OPD schedules, and live availability across all departments.',
    gradient: 'from-indigo-500/20 to-indigo-600/20',
    border: 'group-hover:border-indigo-500/40',
    icon_bg: 'bg-indigo-500/15 text-indigo-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]',
    tag: 'Core Module',
  },
  {
    icon: <Calendar size={22} />,
    title: 'Appointment System',
    desc: 'Book, reschedule, and cancel OPD appointments. Smart conflict detection and automated reminders.',
    gradient: 'from-violet-500/20 to-violet-600/20',
    border: 'group-hover:border-violet-500/40',
    icon_bg: 'bg-violet-500/15 text-violet-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]',
    tag: 'Core Module',
  },
  {
    icon: <BedDouble size={22} />,
    title: 'Ward & Bed Management',
    desc: 'Real-time bed availability with ICU, general, and emergency ward tracking. Instant admission routing.',
    gradient: 'from-rose-500/20 to-rose-600/20',
    border: 'group-hover:border-rose-500/40',
    icon_bg: 'bg-rose-500/15 text-rose-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]',
    tag: 'Planned',
  },
  {
    icon: <Pill size={22} />,
    title: 'Pharmacy & Billing',
    desc: 'Prescription tracking, medicine inventory, automated invoice generation and insurance claim management.',
    gradient: 'from-amber-500/20 to-amber-600/20',
    border: 'group-hover:border-amber-500/40',
    icon_bg: 'bg-amber-500/15 text-amber-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]',
    tag: 'Planned',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Analytics Dashboard',
    desc: 'Visual KPIs, revenue charts, occupancy heatmaps, and doctor performance reports — all exportable.',
    gradient: 'from-emerald-500/20 to-emerald-600/20',
    border: 'group-hover:border-emerald-500/40',
    icon_bg: 'bg-emerald-500/15 text-emerald-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
    tag: 'Planned',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Auth & Role Access',
    desc: 'JWT-based auth with role separation — Admin, Doctor, Nurse, Front Desk. Every route protected.',
    gradient: 'from-cyan-500/20 to-cyan-600/20',
    border: 'group-hover:border-cyan-500/40',
    icon_bg: 'bg-cyan-500/15 text-cyan-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
    tag: 'Planned',
  },
  {
    icon: <FileText size={22} />,
    title: 'Medical Records & EHR',
    desc: 'Structured electronic health records with lab reports, prescriptions, imaging and discharge summaries.',
    gradient: 'from-pink-500/20 to-pink-600/20',
    border: 'group-hover:border-pink-500/40',
    icon_bg: 'bg-pink-500/15 text-pink-400',
    glow: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]',
    tag: 'Planned',
  },
]

function FeatureCard({ feature, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 4) * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative glass-card p-6 transition-all duration-500 cursor-default ${feature.border} ${feature.glow} hover:-translate-y-1`}
    >
      {/* Top gradient shine */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${feature.icon_bg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
          {feature.icon}
        </div>

        {/* Tag */}
        <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-3 ${
          feature.tag === 'Core Module'
            ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
            : 'bg-slate-700/50 text-slate-500 border border-slate-700/80'
        }`}>
          {feature.tag}
        </span>

        <h3 className="text-base font-bold text-white mb-2 group-hover:text-white transition-colors">{feature.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-400 transition-colors">{feature.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section id="features" className="relative py-28 overflow-hidden">
      {/* Background divider */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/30 to-surface-900 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4"
          >
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Features</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4"
          >
            Everything hospitals need,<br />
            <span className="gradient-text">in one platform.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Designed for efficiency across all hospital departments — from front desk to ICU.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
