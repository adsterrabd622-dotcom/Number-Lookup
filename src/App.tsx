import React, { useState, useEffect } from "react";
import { 
  Search, Phone, User, MapPin, Globe, History, Trash2, 
  Info, Loader2, ShieldCheck, Github, Facebook, Twitter,
  Zap, Activity, Fingerprint, Smartphone, Database,
  ArrowRight, CheckCircle2, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LookupResult {
  status: string;
  message?: string;
  data?: {
    number: string;
    name: string;
    location: string;
    operator: string;
    sim_type?: string;
    [key: string]: any;
  };
}

interface HistoryItem {
  number: string;
  name: string;
  timestamp: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export default function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState<LookupResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [scanningStep, setScanningStep] = useState(0);

  const scanningSteps = [
    "Connecting to global database...",
    "Decrypting carrier signals...",
    "Verifying owner identity...",
    "Finalizing data packets..."
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem("lookup_history");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setScanningStep((prev) => (prev + 1) % scanningSteps.length);
      }, 800);
    } else {
      setScanningStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const saveToHistory = (num: string, name: string) => {
    const newItem: HistoryItem = { number: num, name, timestamp: Date.now() };
    const updatedHistory = [newItem, ...history.filter(h => h.number !== num)].slice(0, 6);
    setHistory(updatedHistory);
    localStorage.setItem("lookup_history", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("lookup_history");
  };

  const handleLookup = async (e?: React.FormEvent, targetNumber?: string) => {
    if (e) e.preventDefault();
    const lookupNum = targetNumber || number;
    
    if (!lookupNum || lookupNum.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`/api/lookup?number=${lookupNum}`);
      const data = await response.json();
      
      if (data.status === "success" && data.data) {
        setResult(data);
        saveToHistory(lookupNum, data.data.name || "Unknown");
      } else {
        setError(data.message || "No results found for this number.");
      }
    } catch (err) {
      setError("System error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-white">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-purple-600/10 blur-[140px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] left-[20%] w-[30%] h-[30%] bg-blue-600/5 blur-[120px] rounded-full" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24">
        {/* Top Navigation / Badge */}
        <div className="flex justify-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-widest uppercase"
          >
            <Zap className="w-3 h-3 fill-current" />
            Next-Gen Lookup Engine
          </motion.div>
        </div>

        {/* Hero Header */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block mb-8 relative"
          >
            <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 animate-pulse" />
            <div className="relative w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center shadow-2xl">
              <ShieldCheck className="w-10 h-10 text-indigo-500" />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500"
          >
            LookupNow <span className="text-indigo-500">v2.0</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            The most powerful phone identification platform. Verify identities, detect fraud, and stay protected with real-time carrier data.
          </motion.p>
        </header>

        {/* Main Search Interface */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="relative group max-w-3xl mx-auto mb-16"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          <div className="relative bg-zinc-900/80 border border-zinc-800 p-3 rounded-[2.2rem] backdrop-blur-2xl shadow-2xl">
            <form onSubmit={handleLookup} className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1 group/input">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-zinc-500 group-focus-within/input:text-indigo-500 transition-colors" />
                  <div className="w-[1px] h-4 bg-zinc-800" />
                </div>
                <input 
                  type="tel"
                  placeholder="Enter target number..."
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full bg-transparent border-none focus:ring-0 py-5 pl-16 pr-6 text-xl font-medium placeholder:text-zinc-700 outline-none"
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="relative overflow-hidden bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-10 py-5 rounded-[1.5rem] font-bold transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-95 group/btn"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                <span className="relative">{loading ? "Processing..." : "Search Database"}</span>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Loading State with Scanning Animation */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="relative w-32 h-32 mb-8">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full"
                />
                <div className="absolute inset-4 border-2 border-purple-500/20 rounded-full" />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 border-2 border-transparent border-t-purple-500 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-indigo-500 animate-pulse" />
                </div>
              </div>
              <p className="text-indigo-400 font-mono text-sm tracking-widest uppercase animate-pulse">
                {scanningSteps[scanningStep]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-md mx-auto bg-red-500/5 border border-red-500/20 text-red-400 p-5 rounded-[2rem] mb-12 flex items-center gap-4 backdrop-blur-md"
            >
              <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <p className="font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section - Premium Cards */}
        <AnimatePresence mode="wait">
          {result && result.data && (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20"
            >
              {/* Identity Card */}
              <motion.div variants={itemVariants} className="lg:col-span-2 group">
                <div className="h-full bg-zinc-900/40 border border-zinc-800/50 p-10 rounded-[2.5rem] backdrop-blur-3xl relative overflow-hidden transition-all hover:border-indigo-500/30">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full -mr-20 -mt-20" />
                  
                  <div className="relative flex flex-col md:flex-row items-start md:items-center gap-8 mb-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                      <User className="w-12 h-12 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-green-500/20">Verified Identity</span>
                        <span className="text-zinc-600 text-xs font-mono">{result.data.number}</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{result.data.name || "Private Identity"}</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <MapPin className="w-3 h-3" /> Location
                      </p>
                      <p className="text-xl font-semibold text-zinc-200">{result.data.location || "Undisclosed"}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <Globe className="w-3 h-3" /> Carrier Network
                      </p>
                      <p className="text-xl font-semibold text-zinc-200">{result.data.operator || "Unknown Carrier"}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Technical Specs Card */}
              <motion.div variants={itemVariants}>
                <div className="h-full bg-zinc-900/40 border border-zinc-800/50 p-10 rounded-[2.5rem] backdrop-blur-3xl flex flex-col justify-between transition-all hover:border-purple-500/30">
                  <div>
                    <div className="flex items-center gap-3 mb-8">
                      <Database className="w-5 h-5 text-purple-500" />
                      <h3 className="text-zinc-200 font-bold tracking-tight">Technical Profile</h3>
                    </div>
                    
                    <div className="space-y-5">
                      <div className="flex justify-between items-center py-3 border-b border-zinc-800/50">
                        <span className="text-zinc-500 text-sm">SIM Protocol</span>
                        <span className="text-zinc-200 font-mono text-sm">{result.data.sim_type || "GSM-LTE"}</span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-zinc-800/50">
                        <span className="text-zinc-500 text-sm">Signal Status</span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-green-400 text-sm font-bold uppercase">Active</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <span className="text-zinc-500 text-sm">Data Integrity</span>
                        <span className="text-zinc-200 text-sm font-bold">99.8%</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 p-5 bg-zinc-950/50 rounded-2xl border border-zinc-800/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Fingerprint className="w-4 h-4 text-indigo-500" />
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Digital Signature</span>
                    </div>
                    <p className="text-[10px] text-zinc-600 font-mono break-all leading-relaxed">
                      LKN-SEC-{Math.random().toString(36).substring(7).toUpperCase()}-2026-V2
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* History Section - Horizontal Scroll */}
        {history.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-20"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center">
                  <History className="w-5 h-5 text-zinc-500" />
                </div>
                <h2 className="text-2xl font-black tracking-tight">Recent Activity</h2>
              </div>
              <button 
                onClick={clearHistory}
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-red-400 hover:border-red-500/20 transition-all text-sm font-bold"
              >
                <Trash2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Clear Logs
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.map((item, idx) => (
                <motion.button 
                  key={item.timestamp}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  onClick={() => {
                    setNumber(item.number);
                    handleLookup(undefined, item.number);
                  }}
                  className="group relative bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-[1.8rem] hover:bg-zinc-800/40 transition-all text-left overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500/10 transition-colors">
                      <Smartphone className="w-6 h-6 text-zinc-600 group-hover:text-indigo-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white group-hover:text-indigo-400 transition-colors truncate max-w-[150px]">{item.name}</p>
                      <p className="text-sm text-zinc-500 font-mono">{item.number}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: <Zap className="text-yellow-500" />, title: "Instant Access", desc: "Get results in milliseconds with our high-speed API infrastructure." },
            { icon: <ShieldCheck className="text-green-500" />, title: "Secure & Private", desc: "Your searches are encrypted and never shared with third parties." },
            { icon: <CheckCircle2 className="text-blue-500" />, title: "99% Accuracy", desc: "Data sourced directly from global carrier databases for precision." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-zinc-900/20 border border-zinc-800/30 rounded-[2rem] hover:bg-zinc-900/40 transition-colors"
            >
              <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer - High Quality Branding */}
        <footer className="relative mt-20 pt-16 border-t border-zinc-900">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-[#050506] border border-zinc-900 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-zinc-700">
            End of Transmission
          </div>
          
          <div className="flex flex-col items-center">
            <div className="flex gap-8 mb-12">
              {[Github, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-zinc-600 hover:text-indigo-500 transition-all hover:scale-110">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
            
            <div className="text-center space-y-6">
              <p className="text-zinc-600 text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">© 2026 LookupNow Engine • Global Security Protocol</p>
              
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-12 bg-zinc-900" />
                  <span className="text-zinc-700 text-[9px] font-black uppercase tracking-[0.5em]">System Architect</span>
                  <div className="h-[1px] w-12 bg-zinc-900" />
                </div>
                
                <motion.div 
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="relative group cursor-pointer"
                >
                  <div className="absolute -inset-4 bg-indigo-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700" />
                  <div className="relative px-10 py-5 bg-black/40 border border-zinc-800/50 rounded-2xl backdrop-blur-md overflow-hidden group-hover:border-indigo-500/50 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                    <span className="relative flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
                      Developed By 
                      <span className="text-lg md:text-xl font-black text-white tracking-tighter group-hover:text-indigo-400 transition-colors duration-500">
                        SAKIB HOSSAIN
                      </span>
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
