import { useState } from "react";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Shield, UserX, Eye, Activity } from "lucide-react";
import { Link } from "wouter";

const ToggleItem = ({ icon: Icon, title, description, defaultChecked = false }: any) => (
  <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-white/5">
    <div className="flex gap-3 items-start max-w-[80%]">
      <div className="mt-1 text-muted-foreground">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-medium text-sm text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
    <Switch defaultChecked={defaultChecked} />
  </div>
);

export default function PrivacySettings() {
  return (
    <MobileLayout showNav={false}>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 flex items-center justify-between border-b border-white/5">
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="font-heading font-bold text-lg">Privacy & Security</h1>
        <div className="w-9" />
      </div>

      <div className="p-4 space-y-4">
        <div className="px-2 py-1">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Communication</h3>
        </div>
        
        <ToggleItem 
            icon={Eye}
            title="Read Receipts"
            description="Let others see when you've read their messages."
            defaultChecked={true}
        />
        
        <ToggleItem 
            icon={Activity}
            title="Typing Indicators"
            description="Show when you are typing a message."
            defaultChecked={true}
        />

        <div className="px-2 py-1 mt-6">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Security</h3>
        </div>

        <ToggleItem 
            icon={Shield}
            title="Screen Security"
            description="Block screenshots and hide app content in recent apps list."
            defaultChecked={true}
        />

        <ToggleItem 
            icon={UserX}
            title="Incognito Keyboard"
            description="Request keyboard to disable personalized learning."
            defaultChecked={false}
        />

        <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/10 text-center">
            <p className="text-xs text-primary/80">
                All communications are end-to-end encrypted by default using the Session Protocol.
            </p>
        </div>
      </div>
    </MobileLayout>
  );
}
