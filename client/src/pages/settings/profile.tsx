import { useState } from "react";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, User } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function ProfileSettings() {
  const { toast } = useToast();
  const [name, setName] = useState("Anonymous User");

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your display name has been updated locally.",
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
        <h1 className="font-heading font-bold text-lg">Edit Profile</h1>
        <div className="w-9" /> {/* Spacer */}
      </div>

      <div className="p-6 space-y-8">
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-card border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors relative group">
            <User className="w-8 h-8 text-muted-foreground group-hover:text-primary" />
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-[10px] text-white font-medium">Change</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Tap to change avatar</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold ml-1">Display Name</label>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="bg-card border-white/10 h-12" 
            />
            <p className="text-[10px] text-muted-foreground ml-1">
              This name is only visible to people you chat with. It is not linked to your identity key.
            </p>
          </div>

          <Button onClick={handleSave} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
