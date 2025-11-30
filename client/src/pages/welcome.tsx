import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, Lock, EyeOff } from "lucide-react";
import logo from "@assets/generated_images/minimalist_neon_green_shield_lock_logo_on_black.png";

export default function Welcome() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-between p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
          <img src={logo} alt="Silent Logo" className="w-32 h-32 relative z-10 drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center space-y-2"
        >
          <h1 className="text-4xl font-heading font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            SILENT
          </h1>
          <p className="text-muted-foreground text-sm tracking-widest uppercase font-medium">
            Talk Freely. Stay Hidden.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-3 gap-4 w-full max-w-xs mt-8"
        >
          {[
            { icon: Shield, label: "Secure" },
            { icon: Lock, label: "Encrypted" },
            { icon: EyeOff, label: "Anonymous" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 text-muted-foreground/60">
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="w-full space-y-4 mb-8"
      >
        <Link href="/register">
          <Button size="lg" className="w-full h-14 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all hover:scale-[1.02]">
            Create Anonymous ID
          </Button>
        </Link>
        
        <Link href="/recover">
          <Button variant="ghost" className="w-full text-muted-foreground hover:text-foreground hover:bg-white/5">
            Recover Account
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
