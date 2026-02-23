import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black font-sans">
      <div className="glass-card max-w-md w-full text-center p-12 rounded-[2.5rem] border-white/10">
        <div className="flex justify-center mb-6">
          <AlertCircle className="h-16 w-16 text-primary drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-4 tracking-tighter">404</h1>
        <p className="text-white/60 text-lg mb-10 font-medium">
          The requested node could not be found in the network.
        </p>
        <a href="/">
          <button className="glass-button w-full h-14 rounded-2xl font-bold text-white tracking-widest hover:scale-[1.02] active:scale-[0.98]">
            RETURN TO ROOT
          </button>
        </a>
      </div>
    </div>
  );
}
