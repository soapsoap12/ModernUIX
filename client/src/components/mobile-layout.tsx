import { Link, useLocation } from "wouter";
import { MessageSquare, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useState, useEffect } from "react";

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
    <div className="min-h-screen w-full bg-black flex justify-center">
      <div 
        className="w-full max-w-md bg-background h-screen flex flex-col relative overflow-hidden shadow-2xl border-x border-white/5"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Main Content Area */}
        <main className={cn("flex-1 overflow-y-auto scrollbar-hide", className)}>
          {children}
        </main>

        {/* Bottom Navigation */}
        {showNav && (
          <nav className="bg-background/80 backdrop-blur-lg border-t border-white/5 px-6 py-3 safe-area-bottom z-50">
            <ul className="flex justify-between items-center">
              <li>
                <Link href="/chats">
                  <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/chats" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <MessageSquare className="w-6 h-6" strokeWidth={location === "/chats" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide">Chats</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contacts">
                  <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/contacts" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <Users className="w-6 h-6" strokeWidth={location === "/contacts" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide">Contacts</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/settings">
                  <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/settings" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    <Settings className="w-6 h-6" strokeWidth={location === "/settings" ? 2.5 : 2} />
                    <span className="text-[10px] font-medium tracking-wide">Settings</span>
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
