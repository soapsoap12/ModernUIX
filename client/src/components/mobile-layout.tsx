import { Link, useLocation } from "wouter";
import { MessageSquare, Users, Settings, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  className?: string;
}

export function MobileLayout({ children, showNav = true, className }: MobileLayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen w-full bg-black flex justify-center">
      <div className="w-full max-w-md bg-background h-screen flex flex-col relative overflow-hidden shadow-2xl border-x border-white/5">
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
