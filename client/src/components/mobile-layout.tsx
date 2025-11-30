import { Link, useLocation } from "wouter";
import { MessageSquare, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef } from "react";

interface MobileLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  className?: string;
}

export function MobileLayout({ children, showNav = true, className }: MobileLayoutProps) {
  const [location] = useLocation();
  
  // Swipe logic
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null; 
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    // Touch swipe logic removed
  };

  return (
    <div className="min-h-screen w-full bg-black flex justify-center relative overflow-hidden">

      <div 
        className="w-full max-w-md h-screen flex flex-col relative z-10 shadow-2xl border-x border-white/5 backdrop-blur-[0px]"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Main Content Area - Ensure transparency */}
        <main className={cn("flex-1 overflow-y-auto scrollbar-hide bg-transparent relative z-10", className)}>
          {children}
        </main>

        {/* Bottom Navigation */}
        {showNav && (
          <nav className="bg-black/80 backdrop-blur-xl border-t border-white/10 px-6 pt-3 pb-6 safe-area-bottom z-50">
            <ul className="flex justify-between items-center">
              <li>
                <Link href="/chats">
                  <a className={cn("flex flex-col items-center gap-1.5 transition-colors relative", location === "/chats" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <div className={cn("absolute -top-12 w-16 h-16 bg-primary/20 blur-2xl rounded-full transition-opacity duration-500", location === "/chats" ? "opacity-100" : "opacity-0")} />
                    <MessageSquare className="w-6 h-6 relative z-10" strokeWidth={location === "/chats" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide relative z-10">Chats</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contacts">
                  <a className={cn("flex flex-col items-center gap-1.5 transition-colors relative", location === "/contacts" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <div className={cn("absolute -top-12 w-16 h-16 bg-primary/20 blur-2xl rounded-full transition-opacity duration-500", location === "/contacts" ? "opacity-100" : "opacity-0")} />
                    <Users className="w-6 h-6 relative z-10" strokeWidth={location === "/contacts" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide relative z-10">Contacts</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/settings">
                  <a className={cn("flex flex-col items-center gap-1.5 transition-colors relative", location === "/settings" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <div className={cn("absolute -top-12 w-16 h-16 bg-primary/20 blur-2xl rounded-full transition-opacity duration-500", location === "/settings" ? "opacity-100" : "opacity-0")} />
                    <Settings className="w-6 h-6 relative z-10" strokeWidth={location === "/settings" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide relative z-10">Settings</span>
                  </a>
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
