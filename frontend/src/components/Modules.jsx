import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  CheckCircle2, Clock, Circle, Server, Users, CalendarDays,
  ShieldCheck, CreditCard, BarChart3, Layers
} from 'lucide-react'

const MODULES = [
  {
    phase: 'Phase 1',
    status: 'done',
    icon: <Server size={16} />,
    title: 'Project Setup & API Foundation',
    desc: 'Express server, routing, middleware (helmet, cors, morgan), health check, error handling',
    progress: 100,
    items: ['REST API scaffold', 'Route structure', 'Error handling', 'CORS + helmet'],
  },
  {
    phase: 'Phase 2',
    status: 'progress',
    icon: <Users size={16} />,
    title: 'Patient Management',
    desc: 'Admission, discharge, ward assignment, condition tracking, patient history',
    progress: 40,
    items: ['CRUD endpoints ✓', 'Ward filter ✓', 'DB integration', 'Medical history'],
  },
  {
    phase: 'Phase 2',
    status: 'progress',
    icon: <CalendarDays size={16} />,
    title: 'Doctor & Appointment Module',
    desc: 'Doctor profiles, OPD schedule, appointment booking, cancellation, status tracking',
    progress: 30,
    items: ['Doctor CRUD ✓', 'Appt booking ✓', 'Calendar view', 'Conflict detect'],
  },
  {
    phase: 'Phase 3',
    status: 'planned',
    icon: <ShieldCheck size={16} />,
    title: 'Authentication & Role-Based Access',
    desc: 'JWT auth, refresh tokens, role guards for Admin / Doctor / Nurse / Front Desk',
    progress: 0,
    items: ['JWT auth', 'Refresh tokens', 'Role guards', 'Audit logs'],
  },
  {
    phase: 'Phase 4',
    status: 'planned',
    icon: <CreditCard size={16} />,
    title: 'Billing, Pharmacy & Insurance',
    desc: 'Invoice generation, payment tracking, pharmacy stock management, insurance claims',
    progress: 0,
    items: ['Invoice gen', 'Medicine stock', 'Insurance claims', 'Payment gw'],
  },
  {
    phase: 'Phase 5',
    status: 'planned',
    icon: <BarChart3 size={16} />,
    title: 'Analytics & Reporting Dashboard',
    desc: 'KPI charts, occupancy trends, revenue reports, exportable PDFs',
    progress: 0,
    items: ['KPI charts', 'Revenue reports', 'Occupancy heat', 'PDF export'],
  },
  {
    phase: 'Phase 6',
    status: 'planned',
    icon: <Layers size={16} />,
    title: 'React Frontend & Mobile App',
    desc: 'Full React.js frontend, component library, mobile-responsive, PWA support',
    progress: 10,
    items: ['Landing page ✓', 'React SPA', 'Auth flows', 'Mobile PWA'],
  },
]

const STATUS_MAP = {
  done:     { label: 'Done',        cls: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25', icon: <CheckCircle2 size={12} /> },
  progress: { label: 'In Progress', cls: 'bg-amber-500/10 text-amber-400 border border-amber-500/25',      icon: <Clock size={12} /> },
  planned:  { label: 'Planned',     cls: 'bg-slate-700/50 text-slate-500 border border-slate-700/80',      icon: <Circle size={12} /> },
}

const BAR_COLORS = {
  done:     'from-emerald-500 to-teal-500',
  progress: 'from-sky-500 to-indigo-500',
  planned:  'from-slate-700 to-slate-600',
}

function ModuleRow({ module, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const barRef = useRef(null)
  const s = STATUS_MAP[module.status]

  useEffect(() => {
    if (inView && barRef.current) {
      setTimeout(() => {
        if (barRef.current) barRef.current.style.width = `${module.progress}%`
      }, 150 + index * 80)
    }
  }, [inView])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-card p-5 sm:p-6 hover:border-white/[0.1] transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        {/* Phase + Icon */}
        <div className="flex-shrink-0 flex flex-col items-center gap-2">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            module.status === 'done'     ? 'bg-emerald-500/15 text-emerald-400' :
            module.status === 'progress' ? 'bg-sky-500/15 text-sky-400' :
                                           'bg-slate-700/50 text-slate-500'
          }`}>
            {module.icon}
          </div>
          <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{module.phase}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1.5 flex-wrap">
            <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{module.title}</h3>
            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full flex-shrink-0 ${s.cls}`}>
              {s.icon} {s.label}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mb-3 leading-relaxed">{module.desc}</p>

          {/* Sub-tasks */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {module.items.map((item) => (
              <span
                key={item}
                className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                  item.endsWith('✓')
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-white/[0.03] text-slate-500 border-white/[0.06]'
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                ref={barRef}
                className={`h-full rounded-full bg-gradient-to-r ${BAR_COLORS[module.status]} transition-all duration-1000 ease-out`}
                style={{ width: '0%' }}
              />
            </div>
            <span className={`text-xs font-bold flex-shrink-0 ${
              module.status === 'done' ? 'text-emerald-400' :
              module.status === 'progress' ? 'text-sky-400' : 'text-slate-600'
            }`}>{module.progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Modules() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section id="modules" className="relative py-28 bg-surface-800/20">
      {/* Faint top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4"
          >
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Roadmap</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4"
          >
            What's built,<br />
            <span className="gradient-text">what's coming.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base max-w-xl mx-auto"
          >
            Transparent module-by-module progress. Each sprint delivers real, working functionality.
          </motion.p>

          {/* Summary counts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-6 mt-6"
          >
            {[
              { label: 'Completed', count: 1, color: 'text-emerald-400' },
              { label: 'In Progress', count: 2, color: 'text-amber-400' },
              { label: 'Planned', count: 4, color: 'text-slate-500' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className={`text-2xl font-black ${s.color}`}>{s.count}</p>
                <p className="text-xs text-slate-600 font-medium">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Module list */}
        <div className="flex flex-col gap-4">
          {MODULES.map((module, i) => (
            <ModuleRow key={module.title} module={module} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
