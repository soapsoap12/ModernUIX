import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Loader2, Copy, ArrowRight } from "lucide-react";
import { MobileLayout } from "@/components/mobile-layout";
import { useToast } from "@/hooks/use-toast";

// Mock function to generate random ID
const generateId = () => "05" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('').substring(0, 64);
const generateMnemonic = () => "witch collapse practice feed shame open despair creek road again ice least";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<'generating' | 'display'>('generating');
  const [accountId, setAccountId] = useState("");
  const [mnemonic, setMnemonic] = useState("");

  useEffect(() => {
    if (step === 'generating') {
      const timer = setTimeout(() => {
        setAccountId(generateId());
        setMnemonic(generateMnemonic());
        setStep('display');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied safely.`,
    });
  };

  if (step === 'generating') {
    return (
      <MobileLayout showNav={false} className="flex flex-col items-center justify-center p-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-12 h-12 text-primary" />
        </motion.div>
        <h2 className="mt-8 text-xl font-heading font-medium text-foreground">Generating Identity...</h2>
        <p className="text-muted-foreground text-center mt-2 text-sm">Creating your cryptographic keys locally on this device.</p>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showNav={false} className="p-6 flex flex-col">
      <div className="flex-1 space-y-8 pt-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-bold text-primary">Identity Created</h1>
          <p className="text-muted-foreground text-sm">
            This is your permanent identity. Save your recovery phrase securely. We cannot recover it for you.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold ml-1">Your Account ID</label>
            <div 
              onClick={() => copyToClipboard(accountId, "Account ID")}
              className="bg-card border border-white/5 rounded-xl p-4 relative group cursor-pointer active:scale-[0.99] transition-transform"
            >
              <p className="font-mono text-xs text-foreground/80 break-all leading-relaxed">{accountId}</p>
              <div className="absolute top-2 right-2 bg-background/80 p-1.5 rounded-md text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <Copy className="w-3 h-3" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold ml-1">Recovery Phrase</label>
            <div 
              onClick={() => copyToClipboard(mnemonic, "Recovery Phrase")}
              className="bg-primary/5 border border-primary/20 rounded-xl p-4 relative group cursor-pointer active:scale-[0.99] transition-transform"
            >
              <p className="font-mono text-sm text-primary break-words leading-relaxed">{mnemonic}</p>
              <div className="absolute top-2 right-2 bg-background/80 p-1.5 rounded-md text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <Copy className="w-3 h-3" />
              </div>
            </div>
            <p className="text-[10px] text-destructive text-right flex items-center justify-end gap-1">
               Do not share this phrase.
            </p>
          </div>
        </div>
      </div>

      <div className="pb-8 pt-4">
        <Button 
          onClick={() => setLocation('/chats')}
          size="lg" 
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          I have saved my phrase <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </MobileLayout>
  );
}
