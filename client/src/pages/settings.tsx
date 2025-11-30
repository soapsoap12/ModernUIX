import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight, Shield, Bell, Moon, LogOut, Key, User, Lock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

const SettingItem = ({ icon: Icon, label, value, href, isDestructive = false }: any) => (
  <Link href={href || "#"}>
    <button className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center ${isDestructive ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-foreground'}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 text-left">
        <p className={`font-medium ${isDestructive ? 'text-destructive' : 'text-foreground'}`}>{label}</p>
      </div>
      {value && <span className="text-sm text-muted-foreground mr-2">{value}</span>}
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </button>
  </Link>
);

export default function Settings() {
  return (
    <MobileLayout>
      <div className="p-6 pb-0">
        <h1 className="text-2xl font-heading font-bold text-foreground mb-6">Settings</h1>
        
        <Link href="/settings/profile">
          <div className="flex items-center gap-4 mb-8 bg-card p-4 rounded-2xl border border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
            <Avatar className="w-16 h-16 border-2 border-primary/20">
              <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=Me&backgroundColor=1a1a1a&textColor=10b981`} />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <h2 className="text-lg font-bold font-heading truncate">Anonymous User</h2>
              <p className="text-xs font-mono text-muted-foreground truncate">ID: 05f8...3k92</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs rounded-full border-primary/20 text-primary hover:bg-primary/10">
              Edit
            </Button>
          </div>
        </Link>
      </div>

      <div className="space-y-1">
        <div className="px-4 py-2">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-2">Account</h3>
        </div>
        <SettingItem icon={User} label="Display Name" value="Alice" href="/settings/profile" />
        <SettingItem icon={Key} label="Recovery Phrase" href="/settings/recovery" />
        <SettingItem icon={Shield} label="Privacy & Security" href="/settings/privacy" />
      </div>

      <Separator className="my-4 bg-white/5" />

      <div className="space-y-1">
        <div className="px-4 py-2">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-2">App Settings</h3>
        </div>
        <SettingItem icon={Bell} label="Notifications" value="On" href="/settings/notifications" />
        <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-secondary text-foreground flex items-center justify-center">
              <Moon className="w-5 h-5" />
            </div>
            <span className="font-medium">Dark Mode</span>
          </div>
          <Switch checked={true} />
        </div>
      </div>

      <Separator className="my-4 bg-white/5" />

      <div className="space-y-1 pb-8">
         <SettingItem icon={Lock} label="Lock App" href="/settings/lock" />
         <button className="w-full flex items-center gap-4 p-4 hover:bg-destructive/10 transition-colors group">
            <div className="w-9 h-9 rounded-full flex items-center justify-center bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-white transition-colors">
                <LogOut className="w-5 h-5" />
            </div>
            <div className="flex-1 text-left">
                <p className="font-medium text-destructive">Delete Account</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
         </button>
      </div>
      
      <div className="text-center pb-8">
        <p className="text-xs text-muted-foreground/30 font-mono">Silent v1.0.0 (Build 290)</p>
      </div>
    </MobileLayout>
  );
}
