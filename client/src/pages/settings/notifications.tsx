import { useState } from "react";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Bell, MessageSquare, User, Volume2 } from "lucide-react";
import { Link } from "wouter";

const ToggleItem = ({ icon: Icon, title, defaultChecked = false }: any) => (
  <div className="flex items-center justify-between p-4 border-b border-white/5 last:border-0">
    <div className="flex items-center gap-3">
      <div className="text-muted-foreground">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-medium text-sm text-foreground">{title}</h3>
    </div>
    <Switch defaultChecked={defaultChecked} />
  </div>
);

export default function NotificationSettings() {
  return (
    <MobileLayout showNav={false}>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 flex items-center justify-between border-b border-white/5">
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="font-heading font-bold text-lg">Notifications</h1>
        <div className="w-9" />
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-card rounded-xl border border-white/5 overflow-hidden">
            <div className="bg-secondary/30 px-4 py-2 border-b border-white/5">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Global</h3>
            </div>
            <ToggleItem icon={Bell} title="Enable Notifications" defaultChecked={true} />
            <ToggleItem icon={Volume2} title="Sound" defaultChecked={true} />
            <ToggleItem icon={Volume2} title="Vibrate" defaultChecked={true} />
        </div>

        <div className="bg-card rounded-xl border border-white/5 overflow-hidden">
            <div className="bg-secondary/30 px-4 py-2 border-b border-white/5">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Events</h3>
            </div>
            <ToggleItem icon={MessageSquare} title="New Messages" defaultChecked={true} />
            <ToggleItem icon={User} title="New Contact Requests" defaultChecked={true} />
        </div>
      </div>
    </MobileLayout>
  );
}
