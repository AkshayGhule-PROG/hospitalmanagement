import { motion } from 'framer-motion'
import { Activity, Github, ExternalLink, Heart } from 'lucide-react'

const LINKS = {
  Product: [
    { label: 'Features',   href: '#features' },
    { label: 'Modules',    href: '#modules'  },
    { label: 'API Demo',   href: '#api-demo' },
    { label: 'Tech Stack', href: '#stack'    },
  ],
  Progress: [
    { label: 'Phase 1: Foundation (Done)',  href: '#modules' },
    { label: 'Phase 2: Core Modules (WIP)', href: '#modules' },
    { label: 'Phase 3: Auth (Planned)',     href: '#modules' },
    { label: 'Roadmap',                     href: '#modules' },
  ],
  Resources: [
    { label: 'API Health Check', href: 'http://localhost:5000/api/health',          ext: true },
    { label: 'Dashboard Stats',  href: 'http://localhost:5000/api/dashboard/stats', ext: true },
    { label: 'Patients API',     href: 'http://localhost:5000/api/patients',         ext: true },
    { label: 'Backend Docs',     href: '#api-demo' },
  ],
}

export default function Footer() {
  const scrollTo = (href) => {
    if (href.startsWith('http')) { window.open(href, '_blank'); return }
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/[0.06] bg-surface-800/20">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-glow-sm">
                <Activity size={18} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-bold text-white tracking-tight">MediCore</span>
                <span className="text-[10px] font-semibold text-sky-400 tracking-widest uppercase">HMS</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs">
              A full-stack hospital management system being built from ground up — designed for real hospitals, real workflows.
            </p>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
              <span className="text-xs font-semibold text-emerald-400">Active Development</span>
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-4">{group}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-200 transition-colors duration-200 group"
                    >
                      {link.label}
                      {link.ext && <ExternalLink size={11} className="opacity-0 group-hover:opacity-60 transition-opacity" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            © 2026 MediCore HMS. Built with
            <Heart size={11} className="text-rose-500 fill-current" />
            for healthcare.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-700 font-mono">v1.0.0-alpha</span>
            <span className="text-xs text-sky-500 font-semibold">~10% complete</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
