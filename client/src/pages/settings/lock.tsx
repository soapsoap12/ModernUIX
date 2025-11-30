import { useState } from "react";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Lock, Unlock } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function LockSettings() {
  const { toast } = useToast();
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [isSet, setIsSet] = useState(false);

  const handleSetPin = () => {
    if (pin.length < 4) {
        toast({ title: "Error", description: "PIN must be at least 4 digits", variant: "destructive" });
        return;
    }
    if (pin !== confirmPin) {
        toast({ title: "Error", description: "PINs do not match", variant: "destructive" });
        return;
    }
    setIsSet(true);
    toast({ title: "Success", description: "App lock enabled" });
  };

  return (
    <MobileLayout showNav={false}>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 flex items-center justify-between border-b border-white/5">
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="font-heading font-bold text-lg">App Lock</h1>
        <div className="w-9" />
      </div>

      <div className="p-6 flex flex-col items-center gap-8 mt-8">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isSet ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
            {isSet ? <Lock className="w-8 h-8" /> : <Unlock className="w-8 h-8" />}
        </div>

        {!isSet ? (
            <div className="w-full max-w-xs space-y-4">
                <div className="text-center mb-4">
                    <h2 className="font-medium">Set a PIN Code</h2>
                    <p className="text-sm text-muted-foreground">Protect your chats from unauthorized access.</p>
                </div>
                
                <Input 
                    type="password" 
                    placeholder="Enter PIN" 
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="text-center text-lg tracking-widest h-12 bg-card border-white/10"
                    maxLength={6}
                />
                
                <Input 
                    type="password" 
                    placeholder="Confirm PIN" 
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value)}
                    className="text-center text-lg tracking-widest h-12 bg-card border-white/10"
                    maxLength={6}
                />

                <Button onClick={handleSetPin} className="w-full bg-primary text-primary-foreground mt-4">
                    Enable App Lock
                </Button>
            </div>
        ) : (
            <div className="text-center space-y-6">
                <div>
                    <h2 className="font-medium text-primary">App Lock is Active</h2>
                    <p className="text-sm text-muted-foreground mt-1">You will be asked for your PIN when opening the app.</p>
                </div>
                <Button variant="destructive" onClick={() => { setIsSet(false); setPin(""); setConfirmPin(""); }} className="w-full max-w-xs">
                    Disable App Lock
                </Button>
            </div>
        )}
      </div>
    </MobileLayout>
  );
}
