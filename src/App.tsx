import React, { useState, useEffect, useRef } from "react";
import { 
  Search, Phone, User, MapPin, Globe, History, Trash2, 
  Info, Loader2, ShieldCheck, Github, Facebook, Twitter,
  Zap, Activity, Fingerprint, Smartphone, Database,
  ArrowRight, CheckCircle2, AlertCircle, Terminal,
  Cpu, Radar, Wifi, Lock, Unlock, Share2, Download,
  Menu, X, ChevronRight, BarChart3, Layers
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";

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
    transition: { staggerChildren: 0.1 }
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("lookup");
  
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: scrollRef });
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const scanningSteps = [
    "Initializing Secure Protocol...",
    "Bypassing Carrier Firewalls...",
    "Accessing Global HLR Database...",
    "Extracting Identity Packets...",
    "Verifying SIM Metadata...",
    "Finalizing Secure Handshake..."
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
      }, 600);
    } else {
      setScanningStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const saveToHistory = (num: string, name: string) => {
    const newItem: HistoryItem = { number: num, name, timestamp: Date.now() };
    const updatedHistory = [newItem, ...history.filter(h => h.number !== num)].slice(0, 8);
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
      setError("Invalid input. Please enter a valid phone number.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Try local API first
      const response = await fetch(`/api/lookup?number=${lookupNum}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === "success" && data.data) {
        setResult(data);
        saveToHistory(lookupNum, data.data.name || "Unknown");
      } else {
        setError(data.message || "No records found for this entry.");
      }
    } catch (err) {
      console.error("Lookup error:", err);
      setError("Connection failed. If you are on Vercel, ensure the backend is correctly configured.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={scrollRef} className="min-h-screen bg-[#020203] text-zinc-100 font-sans selection:bg-cyan-500/30 selection:text-white overflow-x-hidden">
      {/* Cyber Background Layers */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Animated Orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0], 
            y: [0, 100, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" 
        />
        
        {/* Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[size:100%_4px,3px_100%] pointer-events-none" />
        
        {/* Grid System */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
      </div>

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center">
              <Radar className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-xl font-display font-black tracking-tighter text-white">
              LOOKUP<span className="text-cyan-500">NOW</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Lookup", "Network", "Security", "History"].map((item) => (
              <button 
                key={item}
                onClick={() => setActiveTab(item.toLowerCase())}
                className={`text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-cyan-400 ${activeTab === item.toLowerCase() ? "text-cyan-400" : "text-zinc-500"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-500 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-zinc-500 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              System Active
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {["Lookup", "Network", "Security", "History"].map((item) => (
                <button 
                  key={item}
                  onClick={() => {
                    setActiveTab(item.toLowerCase());
                    setIsMenuOpen(false);
                  }}
                  className="text-2xl font-display font-bold text-left py-4 border-b border-white/5"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8"
          >
            <Cpu className="w-3 h-3 text-cyan-500" />
            Neural Network Engine v3.0.4
          </motion.div>
          
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-zinc-700"
          >
            IDENTIFY <span className="text-cyan-500">ANYONE.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Access the world's most advanced telecommunications intelligence platform. 
            Real-time identity verification powered by global carrier nodes.
          </motion.p>
        </section>

        {/* Search Console */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-4xl mx-auto mb-24"
        >
          {/* HUD Elements */}
          <div className="absolute -top-12 left-0 flex items-center gap-4 text-[10px] font-mono text-cyan-500/50 uppercase tracking-widest">
            <div className="flex items-center gap-1">
              <Wifi className="w-3 h-3" /> Signal: Stable
            </div>
            <div className="flex items-center gap-1">
              <Lock className="w-3 h-3" /> Encrypted: AES-256
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000" />
            <div className="relative bg-[#0a0a0c]/80 border border-white/10 p-4 rounded-[2.2rem] backdrop-blur-3xl shadow-2xl overflow-hidden">
              {/* Animated Border */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-[shimmer_3s_infinite]" />
              
              <form onSubmit={handleLookup} className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1 group/input">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                    <Terminal className="w-5 h-5 text-cyan-500/50 group-focus-within/input:text-cyan-400 transition-colors" />
                    <div className="w-[1px] h-6 bg-white/10" />
                  </div>
                  <input 
                    type="tel"
                    placeholder="ENTER TARGET MSISDN..."
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className="w-full bg-transparent border-none focus:ring-0 py-6 pl-20 pr-8 text-2xl font-display font-bold placeholder:text-zinc-800 outline-none tracking-tight"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={loading}
                  className="relative overflow-hidden bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black px-12 py-6 rounded-[1.8rem] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/20 active:scale-95 group/btn"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Zap className="w-6 h-6 fill-current" />}
                  <span>{loading ? "SCANNING..." : "EXECUTE"}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Console Output Simulation */}
          <AnimatePresence>
            {loading && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 bg-black/40 border border-white/5 rounded-2xl p-6 font-mono text-xs text-cyan-500/70 overflow-hidden"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-700">[SYSTEM]</span>
                    <span className="animate-pulse">{scanningSteps[scanningStep]}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4, ease: "linear" }}
                      className="h-full bg-cyan-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 opacity-50">
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase">Latency</span>
                      <span className="text-white">12ms</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase">Nodes</span>
                      <span className="text-white">1,204 Active</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase">Protocol</span>
                      <span className="text-white">X-HLR-9</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase">Uptime</span>
                      <span className="text-white">99.99%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Error HUD */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-2xl mx-auto bg-red-500/5 border border-red-500/20 p-6 rounded-3xl mb-12 backdrop-blur-xl flex items-start gap-5"
            >
              <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h4 className="text-red-500 font-bold uppercase tracking-widest text-xs mb-2">System Exception Detected</h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{error}</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleLookup()}
                    className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    Retry Handshake
                  </button>
                  <button className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                    View Logs
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results - Cyber Deck Design */}
        <AnimatePresence mode="wait">
          {result && result.data && (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24"
            >
              {/* Main Identity Deck */}
              <motion.div variants={itemVariants} className="lg:col-span-8">
                <div className="relative h-full bg-[#0a0a0c] border border-white/10 rounded-[3rem] p-10 md:p-16 overflow-hidden group">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 p-8">
                    <Fingerprint className="w-20 h-20 text-cyan-500/5 rotate-12" />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0" />
                  
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row items-start md:items-end gap-8 mb-16">
                      <div className="relative">
                        <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-20 animate-pulse" />
                        <div className="relative w-32 h-32 bg-zinc-900 border border-white/10 rounded-[2.5rem] flex items-center justify-center shadow-2xl">
                          <User className="w-16 h-16 text-cyan-500" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border border-cyan-500/20">
                            Identity Confirmed
                          </span>
                          <span className="text-zinc-600 font-mono text-xs tracking-widest">{result.data.number}</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-none">
                          {result.data.name || "UNIDENTIFIED"}
                        </h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                          <MapPin className="w-4 h-4 text-cyan-500" /> Geo-Location
                        </div>
                        <p className="text-3xl font-display font-bold text-zinc-200">{result.data.location || "UNKNOWN REGION"}</p>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-2/3 h-full bg-cyan-500/20" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                          <Globe className="w-4 h-4 text-cyan-500" /> Network Node
                        </div>
                        <p className="text-3xl font-display font-bold text-zinc-200">{result.data.operator || "UNKNOWN CARRIER"}</p>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-1/2 h-full bg-cyan-500/20" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Side Stats Deck */}
              <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col gap-8">
                <div className="flex-1 bg-[#0a0a0c] border border-white/10 rounded-[3rem] p-10 backdrop-blur-3xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.05),transparent_70%)]" />
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-10">
                      <h3 className="text-zinc-200 font-display font-black uppercase tracking-widest text-sm">Metadata</h3>
                      <BarChart3 className="w-5 h-5 text-cyan-500" />
                    </div>
                    
                    <div className="space-y-6">
                      {[
                        { label: "SIM Protocol", value: result.data.sim_type || "GSM-X", icon: <Smartphone className="w-4 h-4" /> },
                        { label: "Data Source", value: "HLR-GLOBAL", icon: <Database className="w-4 h-4" /> },
                        { label: "Security Level", value: "LEVEL-4", icon: <ShieldCheck className="w-4 h-4" /> },
                        { label: "Handshake", value: "SUCCESS", icon: <CheckCircle2 className="w-4 h-4 text-green-500" /> }
                      ].map((stat, i) => (
                        <div key={i} className="flex items-center justify-between group/stat">
                          <div className="flex items-center gap-3">
                            <div className="text-zinc-600 group-hover/stat:text-cyan-500 transition-colors">{stat.icon}</div>
                            <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">{stat.label}</span>
                          </div>
                          <span className="text-zinc-200 font-mono text-xs font-bold">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-500 p-10 rounded-[3rem] group cursor-pointer overflow-hidden relative">
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                  <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/20 blur-3xl rounded-full" />
                  <div className="relative flex items-center justify-between">
                    <div>
                      <p className="text-black/60 text-[10px] font-black uppercase tracking-widest mb-2">Action Required</p>
                      <h4 className="text-black text-2xl font-display font-black tracking-tighter">DOWNLOAD DOSSIER</h4>
                    </div>
                    <Download className="w-8 h-8 text-black group-hover:translate-y-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Intelligence Feed (History) */}
        {history.length > 0 && (
          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                  <Layers className="w-6 h-6 text-cyan-500" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-black tracking-tighter">INTELLIGENCE FEED</h2>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">Recent System Activity</p>
                </div>
              </div>
              <button 
                onClick={clearHistory}
                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-zinc-500 hover:text-red-500 hover:border-red-500/20 transition-all text-[10px] font-black uppercase tracking-widest"
              >
                <Trash2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Wipe Logs
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {history.map((item, idx) => (
                <motion.button 
                  key={item.timestamp}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * idx }}
                  onClick={() => {
                    setNumber(item.number);
                    handleLookup(undefined, item.number);
                  }}
                  className="group relative bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all text-left overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-4">
                    <ChevronRight className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="w-12 h-12 bg-black/40 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Smartphone className="w-6 h-6 text-zinc-600 group-hover:text-cyan-400" />
                    </div>
                    <div>
                      <p className="font-display font-black text-white text-lg group-hover:text-cyan-400 transition-colors truncate">{item.name}</p>
                      <p className="text-xs text-zinc-500 font-mono tracking-widest">{item.number}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.section>
        )}

        {/* System Stats Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32 border-y border-white/5 py-20">
          {[
            { label: "Global Nodes", value: "12,402", desc: "Distributed carrier access points" },
            { label: "Data Accuracy", value: "99.98%", desc: "Verified via multi-HLR handshake" },
            { label: "Total Queries", value: "1.2M+", desc: "Processed in the last 24 hours" }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <h5 className="text-cyan-500 font-display font-black text-4xl mb-2 tracking-tighter">{stat.value}</h5>
              <p className="text-white font-bold text-xs uppercase tracking-widest mb-2">{stat.label}</p>
              <p className="text-zinc-600 text-xs leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer - High Quality Branding */}
        <footer className="relative pt-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-3 bg-[#020203] border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.5em] text-zinc-700">
            SECURE TERMINAL
          </div>
          
          <div className="flex flex-col items-center">
            <div className="flex gap-12 mb-16">
              {[Github, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-zinc-700 hover:text-cyan-500 transition-all hover:scale-125">
                  <Icon className="w-7 h-7" />
                </a>
              ))}
            </div>
            
            <div className="text-center space-y-10 w-full">
              <div className="flex flex-col items-center gap-6">
                <div className="flex items-center gap-4 w-full max-w-md">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
                  <span className="text-zinc-800 text-[9px] font-black uppercase tracking-[0.8em]">Core Developer</span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
                </div>
                
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative group cursor-pointer"
                >
                  <div className="absolute -inset-8 bg-cyan-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000" />
                  <div className="relative px-16 py-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] backdrop-blur-3xl overflow-hidden group-hover:border-cyan-500/30 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent -translate-x-full group-hover:animate-[shimmer_3s_infinite]" />
                    
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase group-hover:text-cyan-500/50 transition-colors">
                        Architected By
                      </span>
                      <span className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter group-hover:text-cyan-400 transition-all duration-500">
                        SAKIB HOSSAIN
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              <p className="text-zinc-800 text-[9px] font-black tracking-[0.4em] uppercase">
                © 2026 LOOKUPNOW INTEL • ALL RIGHTS RESERVED
              </p>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #020203;
        }
        ::-webkit-scrollbar-thumb {
          background: #1a1a1c;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #2a2a2c;
        }
      `}</style>
    </div>
  );
}
