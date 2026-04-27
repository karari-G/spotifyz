import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  Download, 
  Search, 
  ListMusic, 
  ChevronRight, 
  Github, 
  Settings, 
  Activity,
  HardDrive,
  Cpu
} from 'lucide-react';

export default function App() {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStart = () => {
    if (!url) return;
    setIsProcessing(true);
    // Simulation for plan visualization
    setTimeout(() => setIsProcessing(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-obsidian-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-spotify rounded flex items-center justify-center shadow-lg shadow-spotify/20">
            <Music className="w-5 h-5 text-black" strokeWidth={2.5} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">SonicStream</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#roadmap" className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors">Roadmap</a>
          <button className="p-2 text-white/40 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center pt-24 px-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-spotify/10 blur-[120px] rounded-full -z-10" />

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mb-16"
        >
          <h1 className="font-display text-7xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
            Digital Audio<br />
            <span className="text-spotify">Archiver.</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto">
            High-fidelity metadata extraction and audio matching engine for your Spotify library.
          </p>
        </motion.div>

        {/* Input Terminal */}
        <div className="w-full max-w-2xl">
          <div className="hardware-input-group glass-card p-2 flex gap-2 neon-glow">
            <div className="flex-1 relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20">
                <Search className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                placeholder="Paste Spotify track or playlist URL..."
                className="w-full bg-transparent pl-12 pr-4 py-4 font-mono text-sm text-spotify focus:outline-none placeholder:text-white/20"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <button 
              onClick={handleStart}
              disabled={isProcessing}
              className="px-8 bg-spotify text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isProcessing ? (
                <Activity className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Connect <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          
          <div className="mt-4 flex justify-between items-center px-2">
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/30">
                <span className="w-1.5 h-1.5 rounded-full bg-spotify animate-pulse" />
                SYSTEM READY
              </div>
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/30">
                <HardDrive className="w-3 h-3" />
                LOCAL ID3 ENGINE
              </div>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-white/20">
              V1.0.0-ALPHA
            </div>
          </div>
        </div>

        {/* Plan Visualization Section */}
        <div id="roadmap" className="mt-32 w-full max-w-5xl mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PhaseCard 
              num="01"
              title="Branding & UI"
              desc="Hardware-inspired design language with sub-pixel perfection."
              status="current"
              icon={<Cpu className="w-5 h-5" />}
            />
            <PhaseCard 
              num="02"
              title="Spotify OAuth"
              desc="Secure connection to your library with real-time metadata syncing."
              status="next"
              icon={<Github className="w-5 h-5" />}
            />
            <PhaseCard 
              num="03"
              title="Match Engine"
              desc="Multi-source audio matching with ISRC verification for 1:1 accuracy."
              status="scheduled"
              icon={<Activity className="w-5 h-5" />}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale brightness-50">
            <Music className="w-6 h-6" />
            <span className="font-display font-bold text-lg italic">SonicStream</span>
          </div>
          <div className="flex gap-8 text-xs text-white/40 uppercase tracking-tighter">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
          </div>
          <div className="text-[10px] text-white/20 font-mono">
            BUILD_ID: 0X7F4B2A
          </div>
        </div>
      </footer>
    </div>
  );
}

function PhaseCard({ num, title, desc, status, icon }: { num: string, title: string, desc: string, status: 'current' | 'next' | 'scheduled', icon: ReactNode }) {
  const borderColor = status === 'current' ? 'border-spotify/50' : 'border-white/5';
  const labelColor = status === 'current' ? 'text-spotify' : 'text-white/40';

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`glass-card p-8 relative overflow-hidden group ${borderColor} bg-gradient-to-br from-white/[0.02] to-transparent`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="font-display text-6xl font-bold italic tracking-tighter">{num}</span>
      </div>
      
      <div className={`mb-6 flex items-center justify-between`}>
        <div className={`p-2.5 rounded-lg bg-white/5 ${status === 'current' ? 'text-spotify' : 'text-white/30'}`}>
          {icon}
        </div>
        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-0.5 rounded border border-current ${labelColor}`}>
          {status}
        </span>
      </div>
      
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
