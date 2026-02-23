import { useCode } from "@/hooks/use-code";
import { GlassCard } from "@/components/GlassCard";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Button } from "@/components/ui/button";
import { Copy, Check, ShieldCheck, ExternalLink, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useToast } from "@/hooks/use-toast";

const LOADING_MESSAGES = [
  "Initializing secure connection...",
  "Syncing with Member Net nodes...",
  "Verifying Discord handshake...",
  "Generating unique verification hash...",
  "Securing your ephemeral session...",
  "Redirecting to vault..."
];

export default function VerificationPage() {
  const { data, isLoading: isDataLoading, error, refetch } = useCode();
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);
  const [showRedirect, setShowRedirect] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (loadingProgress < 100) {
      const timeout = setTimeout(() => {
        // Slower loading steps: 2-8% at a time
        const nextProgress = loadingProgress + Math.floor(Math.random() * 6) + 2;
        setLoadingProgress(Math.min(nextProgress, 100));
        
        // Randomly update message
        if (Math.random() > 0.8) {
          setLoadingMessage(LOADING_MESSAGES[Math.floor(Math.random() * (LOADING_MESSAGES.length - 1))]);
        }
      }, Math.random() * 600 + 400); // 400-1000ms intervals
      return () => clearTimeout(timeout);
    } else {
      setLoadingMessage(LOADING_MESSAGES[LOADING_MESSAGES.length - 1]);
      setShowRedirect(true);
      const timeout = setTimeout(() => {
        setIsFullyLoaded(true);
      }, 2500); // Wait longer at 100%
      return () => clearTimeout(timeout);
    }
  }, [loadingProgress]);

  const handleCopy = async () => {
    if (!data?.code) return;
    try {
      // Copy to clipboard
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      
      // Open the target website in a new tab
      window.open("https://fakecrime.bio/ui0", "_blank");

      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#F97316', '#FB923C', '#ffffff']
      });
      toast({
        title: "ACCESS KEY COPIED",
        description: "The key is now in your clipboard.",
        duration: 4000,
      });
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "SYSTEM ERROR",
        description: "Manual copy required.",
      });
    }
  };

  if (!isFullyLoaded || isDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-black overflow-hidden font-sans">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent animate-pulse" />
        <AnimatePresence mode="wait">
          {!isFullyLoaded && (
            <motion.div 
              key="loader"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
              className="flex flex-col items-center text-center max-w-sm w-full z-10"
            >
              <div className="relative mb-12">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
                <Loader2 className="w-24 h-24 text-primary animate-spin-slow" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-white font-mono tracking-widest">{loadingProgress}%</span>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold text-white mb-4 tracking-[0.2em]">MEMBER NET</h1>
              
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-6 border border-white/10 backdrop-blur-sm">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary via-blue-500 to-primary bg-[length:200%_100%]"
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${loadingProgress}%`,
                    backgroundPosition: ["0% 0%", "100% 0%"]
                  }}
                  transition={{ 
                    width: { ease: "linear", duration: 0.5 },
                    backgroundPosition: { repeat: Infinity, duration: 2, ease: "linear" }
                  }}
                />
              </div>

              <p className="text-primary/60 text-xs font-bold uppercase tracking-[0.3em] h-4 animate-slow-fade">
                {showRedirect ? "DECRYPTING VAULT..." : loadingMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-black">
        <GlassCard className="w-full max-w-md text-center border-red-500/20">
          <ShieldCheck className="w-16 h-16 text-red-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
          <h2 className="text-3xl font-bold text-white mb-3">SYSTEM ERROR</h2>
          <p className="text-muted-foreground mb-8">{(error as Error).message || "Verification node unreachable."}</p>
          <Button onClick={() => window.location.reload()} variant="outline" className="w-full h-14 font-bold border-white/10 hover:bg-white/5">
            RETRY HANDSHAKE
          </Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-primary/50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(139,92,246,0.1),_transparent_70%)]" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-xl z-10"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xs font-bold tracking-[0.5em] text-primary uppercase mb-4 opacity-70">Secured by Member Net</h2>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-6 drop-shadow-2xl italic">
              MEMBER<span className="text-primary">NET</span>
            </h1>
            <div className="h-1.5 w-32 bg-primary mx-auto rounded-full" />
          </motion.div>
        </div>

        <GlassCard className="text-center p-12 md:p-16 border-white/20">
          <p className="text-white/60 text-lg mb-10 font-medium font-sans uppercase tracking-widest">
            Access granted. Your encrypted session key is ready.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 mb-10 relative group transition-all duration-500 hover:border-primary/50">
            <div className="absolute inset-0 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
            <div className="relative">
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary/70 mb-6 block">Access Key Hash</span>
              <div className="font-mono text-5xl md:text-6xl font-bold text-white tracking-[0.2em] mb-8 text-glow select-all">
                {data?.code}
              </div>
              <div className="flex items-center justify-center">
                {data && <CountdownTimer expiresAt={data.expiresAt} />}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              size="lg"
              onClick={handleCopy}
              className={`h-16 text-xl font-black tracking-widest transition-all duration-500 rounded-2xl shadow-lg ${
                copied 
                ? "bg-green-500 hover:bg-green-600 shadow-green-500/20" 
                : "bg-primary hover:bg-primary/90 shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
              }`}
            >
              {copied ? (
                <><Check className="w-6 h-6 mr-3" /> COPIED</>
              ) : (
                <><Copy className="w-6 h-6 mr-3" /> COPY KEY</>
              )}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-16 text-lg font-bold border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
              onClick={() => window.open("https://discord.com", "_blank")}
            >
              <ExternalLink className="w-5 h-5 mr-3" /> DISCORD
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between opacity-30">
            <span className="text-[10px] font-bold uppercase tracking-widest">v2.4.0-SECURE</span>
            <div className="flex gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest">UPLINK ACTIVE</span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
