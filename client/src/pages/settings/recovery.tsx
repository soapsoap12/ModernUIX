import { useState } from "react";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, EyeOff, AlertTriangle, Copy } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_PHRASE = "witch collapse practice feed shame open despair creek road again ice least";

export default function RecoverySettings() {
  const { toast } = useToast();
  const [isRevealed, setIsRevealed] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(MOCK_PHRASE);
    toast({
      title: "Copied to clipboard",
      description: "Recovery phrase copied safely.",
    });
  };

  return (
    <MobileLayout showNav={false}>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 flex items-center justify-between border-b border-white/5">
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="font-heading font-bold text-lg">Recovery Phrase</h1>
        <div className="w-9" />
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl flex gap-3 items-start">
          <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-yellow-500">Warning</h3>
            <p className="text-xs text-yellow-500/80 leading-relaxed">
              Do not share this phrase with anyone. Anyone with this phrase can take over your account. We cannot recover it for you.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-xl bg-card border border-white/10 min-h-[200px] flex items-center justify-center p-6">
             <AnimatePresence mode="wait">
                {!isRevealed ? (
                    <motion.div 
                        key="hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center space-y-4"
                    >
                        <EyeOff className="w-10 h-10 text-muted-foreground mx-auto" />
                        <p className="text-sm text-muted-foreground">Tap below to reveal your recovery phrase</p>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="revealed"
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-3 gap-3 w-full"
                    >
                        {MOCK_PHRASE.split(" ").map((word, i) => (
                            <div key={i} className="bg-background/50 p-2 rounded text-center">
                                <span className="block text-[10px] text-muted-foreground mb-0.5">{i+1}</span>
                                <span className="text-xs font-mono font-medium">{word}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
             </AnimatePresence>
          </div>

          <Button 
            variant={isRevealed ? "secondary" : "destructive"} 
            onClick={() => setIsRevealed(!isRevealed)} 
            className="w-full"
          >
            {isRevealed ? "Hide Phrase" : "Reveal Phrase"}
          </Button>

          {isRevealed && (
            <Button variant="outline" onClick={copyToClipboard} className="w-full border-white/10">
                <Copy className="w-4 h-4 mr-2" /> Copy to Clipboard
            </Button>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
