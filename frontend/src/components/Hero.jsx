import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, Play, Stethoscope, Heart, Activity, Users,
  Calendar, Shield, TrendingUp, ChevronDown
} from 'lucide-react'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

const floatVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6 } },
}

const BADGES = [
  { icon: <Stethoscope size={14} />, text: 'Patient Records',   color: 'from-sky-500/20 to-sky-600/20',    border: 'border-sky-500/20',   text_c: 'text-sky-400' },
  { icon: <Heart size={14} />,       text: 'ICU Monitoring',    color: 'from-rose-500/20 to-rose-600/20',  border: 'border-rose-500/20',  text_c: 'text-rose-400' },
  { icon: <Shield size={14} />,      text: 'Role-Based Access', color: 'from-violet-500/20 to-violet-600/20', border: 'border-violet-500/20', text_c: 'text-violet-400' },
  { icon: <TrendingUp size={14} />,  text: 'Analytics',         color: 'from-emerald-500/20 to-emerald-600/20', border: 'border-emerald-500/20', text_c: 'text-emerald-400' },
]

function MiniStatCard({ label, value, color, icon, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.4, ease: 'backOut' }}
      className="glass-card px-4 py-3 flex items-center gap-3 min-w-[130px]"
    >
      <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <div className="text-xl font-bold text-white leading-none">
          {inView ? <CountUp end={value} duration={2} /> : '0'}
        </div>
        <div className="text-[11px] text-slate-500 mt-0.5">{label}</div>
      </div>
    </motion.div>
  )
}

function DashboardPreview() {
  const bars = [90, 65, 80, 45, 72, 58, 88]
  const barVariants = {
    hidden: { scaleY: 0 },
    visible: (i) => ({
      scaleY: 1,
      transition: { delay: 0.8 + i * 0.08, duration: 0.5, ease: 'backOut' }
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, rotateY: -5 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-lg"
      style={{ perspective: '1000px' }}
    >
      {/* Glow backing */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-violet-500/20 rounded-3xl blur-2xl" />

      {/* Main card */}
      <div className="relative glass-card p-5 shadow-card-hover border-white/[0.09]">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Hospital Overview</p>
            <h3 className="text-base font-bold text-white mt-0.5">Live Dashboard</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
            <span className="text-[11px] font-semibold text-emerald-400">Live</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Patients', value: '248', change: '+12', up: true,  color: 'bg-sky-500/10 border-sky-500/20',     textColor: 'text-sky-400' },
            { label: 'Doctors',  value: '34',  change: '+2',  up: true,  color: 'bg-indigo-500/10 border-indigo-500/20', textColor: 'text-indigo-400' },
            { label: 'ICU',      value: '12',  change: '-3',  up: false, color: 'bg-rose-500/10 border-rose-500/20',    textColor: 'text-rose-400' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl border p-3 ${stat.color}`}>
              <p className="text-[10px] text-slate-500 font-medium">{stat.label}</p>
              <p className={`text-xl font-bold mt-0.5 ${stat.textColor}`}>{stat.value}</p>
              <p className={`text-[10px] font-semibold mt-0.5 ${stat.up ? 'text-emerald-400' : 'text-rose-400'}`}>{stat.change} today</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Weekly Admissions</p>
            <p className="text-[11px] text-emerald-400 font-semibold">↑ 23% vs last week</p>
          </div>
          <div className="flex items-end gap-2 h-20">
            {bars.map((height, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={barVariants}
                initial="hidden"
                animate="visible"
                className="flex-1 rounded-md origin-bottom"
                style={{
                  height: `${height}%`,
                  background: i === 4
                    ? 'linear-gradient(to top, #0ea5e9, #6366f1)'
                    : 'rgba(255,255,255,0.07)',
                }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1.5 text-[9px] text-slate-600 font-medium">
            {['M','T','W','T','F','S','S'].map((d,i) => <span key={i}>{d}</span>)}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Recent Activity</p>
          {[
            { dot: 'bg-sky-400',     text: 'Patient #P-248 admitted — Ward B',  time: '2m ago' },
            { dot: 'bg-emerald-400', text: 'Dr. Sharma OPD Schedule updated',   time: '8m ago' },
            { dot: 'bg-violet-400',  text: 'Appointment #A-319 completed',      time: '15m ago' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.12 }}
              className="flex items-center gap-2.5"
            >
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.dot}`} />
              <span className="text-[11px] text-slate-400 flex-1 truncate">{item.text}</span>
              <span className="text-[10px] text-slate-600 flex-shrink-0">{item.time}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating notification card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5, ease: 'backOut' }}
        className="absolute -bottom-5 -left-4 glass-card px-3.5 py-2.5 flex items-center gap-2.5 border-emerald-500/20 shadow-card animate-float"
      >
        <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <Activity size={12} className="text-emerald-400" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-white leading-none">All Systems Normal</p>
          <p className="text-[10px] text-slate-500 mt-0.5">API healthy · 23ms avg</p>
        </div>
      </motion.div>

      {/* Floating appointment badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.5, ease: 'backOut' }}
        className="absolute -top-4 -right-4 glass-card px-3 py-2 flex items-center gap-2 border-sky-500/20 shadow-card animate-float-delayed"
      >
        <Calendar size={12} className="text-sky-400" />
        <p className="text-[11px] font-semibold text-white">+12 today</p>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-surface-900">
        {/* Mesh gradient */}
        <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Blobs */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.2) 0%, transparent 70%)', transform: 'translate(-50%,-50%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)', transform: 'translate(50%,50%)' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* LEFT — Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-xs font-semibold text-sky-400 tracking-wide">Active Development — v1.0</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-sky-500/20 text-sky-300 rounded-full">~10%</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-black tracking-tight leading-[1.05] mb-6"
            >
              <span className="text-white">Modern </span>
              <span className="gradient-text">Hospital</span>
              <br />
              <span className="gradient-text">Management</span>
              <br />
              <span className="text-white">Done Right.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              An end-to-end platform for hospitals to manage patients, doctors, appointments, 
              billing and analytics — built for scale, speed, and security.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(14,165,233,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="glow-btn flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-xl shadow-glow-sm hover:shadow-glow transition-all duration-300"
              >
                Explore Features <ArrowRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('api-demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-6 py-3.5 border border-white/[0.12] text-slate-300 font-semibold rounded-xl hover:bg-white/[0.06] hover:border-white/20 hover:text-white transition-all duration-300"
              >
                <Play size={14} className="text-sky-400" fill="currentColor" />
                Live API Demo
              </motion.button>
            </motion.div>

            {/* Feature Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-2 justify-center lg:justify-start mb-10"
            >
              {BADGES.map((badge, i) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.07 }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${badge.color} border ${badge.border}`}
                >
                  <span className={badge.text_c}>{badge.icon}</span>
                  <span className={`text-xs font-medium ${badge.text_c}`}>{badge.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Mini Stats */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <MiniStatCard label="Patients (seed)" value={3}   color="bg-sky-500/10"     icon={<Users size={16} className="text-sky-400" />}    delay={0.6} />
              <MiniStatCard label="Doctors (seed)"  value={4}   color="bg-indigo-500/10"  icon={<Stethoscope size={16} className="text-indigo-400" />} delay={0.7} />
              <MiniStatCard label="Appts Today"     value={2}   color="bg-violet-500/10"  icon={<Calendar size={16} className="text-violet-400" />}  delay={0.8} />
              <MiniStatCard label="API Endpoints"   value={12}  color="bg-emerald-500/10" icon={<Activity size={16} className="text-emerald-400" />}  delay={0.9} />
            </div>
          </div>

          {/* RIGHT — Dashboard Preview */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <DashboardPreview />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={scrollToFeatures}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors group"
      >
        <span className="text-[11px] font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-6 rounded-full border border-slate-700 group-hover:border-slate-500 flex items-center justify-center transition-colors"
        >
          <ChevronDown size={12} />
        </motion.div>
      </motion.button>
    </section>
  )
}
