import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Terminal, RefreshCw, CheckCircle, XCircle, Wifi, WifiOff, Copy, Check } from 'lucide-react'

const ENDPOINTS = [
  { method: 'GET', path: '/api/health',          label: 'Health Check',   color: 'text-emerald-400' },
  { method: 'GET', path: '/api/dashboard/stats', label: 'Dashboard Stats',color: 'text-sky-400'     },
  { method: 'GET', path: '/api/patients',         label: 'All Patients',  color: 'text-violet-400'  },
  { method: 'GET', path: '/api/doctors',          label: 'Doctors',       color: 'text-indigo-400'  },
  { method: 'GET', path: '/api/appointments',     label: 'Appointments',  color: 'text-amber-400'   },
  { method: 'GET', path: '/api/patients/p-001',   label: 'Patient by ID', color: 'text-pink-400'    },
]

const METHOD_COLORS = {
  GET:    'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  POST:   'text-sky-400    bg-sky-500/10    border-sky-500/20',
  PUT:    'text-amber-400  bg-amber-500/10  border-amber-500/20',
  DELETE: 'text-rose-400   bg-rose-500/10   border-rose-500/20',
  PATCH:  'text-violet-400 bg-violet-500/10 border-violet-500/20',
}

function syntaxHighlight(json) {
  return json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'json-number'
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? 'json-key' : 'json-string'
        } else if (/true|false/.test(match)) {
          cls = 'json-boolean'
        } else if (/null/.test(match)) {
          cls = 'json-null'
        }
        return `<span class="${cls}">${match}</span>`
      }
    )
}

export default function ApiDemo() {
  const [active, setActive] = useState(ENDPOINTS[0])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [ms, setMs] = useState(null)
  const [copied, setCopied] = useState(false)

  const { ref, inView } = useInView({ triggerOnce: true })

  const runEndpoint = useCallback(async (ep) => {
    setActive(ep)
    setLoading(true)
    setResult(null)
    setError(null)
    setMs(null)

    const t0 = performance.now()
    try {
      const res = await fetch(`http://localhost:5000${ep.path}`)
      const elapsed = Math.round(performance.now() - t0)
      setMs(elapsed)
      const data = await res.json()
      setResult({ status: res.status, ok: res.ok, data })
    } catch {
      const elapsed = Math.round(performance.now() - t0)
      setMs(elapsed)
      setError('Cannot connect to backend.\nMake sure the server is running:\n\n  cd backend\n  npm run dev\n\nServer should be at http://localhost:5000')
    } finally {
      setLoading(false)
    }
  }, [])

  const copy = async () => {
    if (!result) return
    await navigator.clipboard.writeText(JSON.stringify(result.data, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="api-demo" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/20 to-surface-900 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4"
          >
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">Live Demo</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4"
          >
            Test the API,
            <br />
            <span className="gradient-text">right here.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base max-w-xl mx-auto"
          >
            Hit the backend live. Start the server with{' '}
            <code className="text-sky-400 font-mono bg-sky-500/10 px-1.5 py-0.5 rounded text-sm">npm run dev</code>{' '}
            in the backend directory.
          </motion.p>
        </div>

        {/* Terminal UI */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card overflow-hidden border-white/[0.09] shadow-card-hover"
        >
          {/* Window bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-surface-700/50 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/60" />
              <div className="w-3 h-3 rounded-full bg-amber-500/60" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <Terminal size={11} />
              medicore-hms / api-tester
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                <Wifi size={10} />
                localhost:5000
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar — Endpoints */}
            <div className="lg:w-64 border-b lg:border-b-0 lg:border-r border-white/[0.06] p-3 flex flex-col gap-1">
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest px-2 py-1">Endpoints</p>
              {ENDPOINTS.map((ep) => (
                <button
                  key={ep.path}
                  onClick={() => runEndpoint(ep)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                    active.path === ep.path
                      ? 'bg-sky-500/10 border border-sky-500/20'
                      : 'hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <span className={`text-[10px] font-black font-mono px-1.5 py-0.5 rounded border flex-shrink-0 ${METHOD_COLORS[ep.method]}`}>
                    {ep.method}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-300 truncate">{ep.label}</p>
                    <p className="text-[10px] text-slate-600 font-mono truncate">{ep.path}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Main output */}
            <div className="flex-1 flex flex-col">
              {/* Request bar */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
                <span className={`text-[11px] font-black font-mono px-2 py-1 rounded border ${METHOD_COLORS[active.method]}`}>
                  {active.method}
                </span>
                <span className="flex-1 text-sm font-mono text-slate-300 truncate">
                  http://localhost:5000
                  <span className={active.color}>{active.path}</span>
                </span>
                <div className="flex items-center gap-2">
                  {/* Status */}
                  {result && (
                    <span className={`flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg ${
                      result.ok
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      {result.ok ? <CheckCircle size={10} /> : <XCircle size={10} />}
                      {result.status} {ms && `· ${ms}ms`}
                    </span>
                  )}
                  {error && (
                    <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      <WifiOff size={10} /> Error
                    </span>
                  )}
                  {/* Copy */}
                  {result && (
                    <button
                      onClick={copy}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.05] transition-colors"
                    >
                      {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    </button>
                  )}
                  {/* Send */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => runEndpoint(active)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-lg shadow-glow-sm hover:shadow-glow transition-all"
                  >
                    {loading ? (
                      <RefreshCw size={12} className="animate-spin" />
                    ) : (
                      <>Send</>
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Output */}
              <div className="flex-1 p-4 min-h-[280px] max-h-[400px] overflow-y-auto font-mono text-sm">
                <AnimatePresence mode="wait">
                  {loading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 text-slate-500"
                    >
                      <RefreshCw size={14} className="animate-spin text-sky-400" />
                      <span>Waiting for response...</span>
                    </motion.div>
                  )}
                  {!loading && error && (
                    <motion.pre
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-rose-400/80 text-xs leading-relaxed whitespace-pre-wrap"
                    >
                      {error}
                    </motion.pre>
                  )}
                  {!loading && result && (
                    <motion.pre
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs leading-relaxed whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{
                        __html: syntaxHighlight(JSON.stringify(result.data, null, 2))
                      }}
                    />
                  )}
                  {!loading && !result && !error && (
                    <motion.div
                      key="idle"
                      className="flex flex-col items-center justify-center h-full py-12 text-slate-600"
                    >
                      <Terminal size={32} className="mb-3 opacity-30" />
                      <p className="text-sm">Click <span className="text-sky-500">Send</span> or select an endpoint to test it.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
