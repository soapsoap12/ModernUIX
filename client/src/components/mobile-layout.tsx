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
      {/* Cinematic Aurora Background - Optimized for visibility */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-black">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-primary/20 rounded-full blur-[150px] animate-float opacity-70 mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-blue-600/20 rounded-full blur-[150px] animate-float opacity-70 mix-blend-screen" style={{ animationDelay: "-4s" }} />
        <div className="absolute top-[40%] left-[20%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse opacity-50" />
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
