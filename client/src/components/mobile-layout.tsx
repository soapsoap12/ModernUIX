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
  const [location, setLocation] = useLocation();
  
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
    if (!touchStart.current || !touchEnd.current) return;
    
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (showNav) {
      const tabs = ['/chats', '/contacts', '/settings'];
      const currentIndex = tabs.indexOf(location);
      
      if (currentIndex !== -1) {
        if (isLeftSwipe && currentIndex < tabs.length - 1) {
          setLocation(tabs[currentIndex + 1]);
        }
        if (isRightSwipe && currentIndex > 0) {
          setLocation(tabs[currentIndex - 1]);
        }
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-black flex justify-center relative overflow-hidden">
      {/* Galaxy Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#030014]">
        {/* Stars Layer */}
        <div className="absolute inset-0 opacity-70" 
             style={{ 
               backgroundImage: 'radial-gradient(1px 1px at 10% 10%, white, transparent), radial-gradient(1px 1px at 20% 30%, white, transparent), radial-gradient(2px 2px at 40% 70%, white, transparent), radial-gradient(1px 1px at 60% 40%, white, transparent), radial-gradient(2px 2px at 80% 10%, white, transparent), radial-gradient(1px 1px at 90% 80%, white, transparent)',
               backgroundSize: '400px 400px'
             }} 
        />
        
        {/* Nebula/Galaxy Spin Layer */}
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-galaxy-spin opacity-40">
           <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,#000000_0deg,#1a0b2e_60deg,#4c1d95_120deg,#000000_180deg,#1a0b2e_240deg,#4c1d95_300deg,#000000_360deg)] blur-[80px]" />
        </div>
        
        {/* Twinkling Stars Overlay */}
        <div className="absolute inset-0 animate-twinkle">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]" />
          <div className="absolute top-3/4 left-1/3 w-0.5 h-0.5 bg-blue-200 rounded-full shadow-[0_0_5px_cyan]" />
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-purple-200 rounded-full shadow-[0_0_8px_purple]" />
          <div className="absolute bottom-1/4 right-1/3 w-0.5 h-0.5 bg-white rounded-full" />
        </div>
        
        {/* Primary Color Accent (Subtle Green Glow) */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-primary/5 to-transparent blur-3xl" />
      </div>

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
