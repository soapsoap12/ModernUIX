import { Link } from "wouter";
import { MobileLayout } from "@/components/mobile-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, Plus, Lock } from "lucide-react";
import { motion } from "framer-motion";

const mockChats = [
  { id: 1, name: "Alice (Work)", lastMessage: "Did you send the encrypted file?", time: "2m", unread: 2, online: true },
  { id: 2, name: "Bob", lastMessage: "See you at the meeting point.", time: "1h", unread: 0, online: false },
  { id: 3, name: "Unknown ID 8f3a...", lastMessage: "Identity verified.", time: "3h", unread: 0, online: true },
  { id: 4, name: "Project Alpha", lastMessage: "Sarah: The code is deployed.", time: "1d", unread: 5, isGroup: true },
  { id: 5, name: "Charlie", lastMessage: "Ok, sounds good.", time: "2d", unread: 0, online: false },
];

export default function ChatList() {
  return (
    <MobileLayout>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 space-y-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">Chats</h1>
          <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by ID or Alias..." 
            className="pl-9 bg-card border-white/5 focus-visible:ring-primary/50 h-10 rounded-xl"
          />
        </div>
      </div>

      <div className="p-2">
        {mockChats.map((chat, i) => (
          <Link key={chat.id} href={`/chat/${chat.id}`}>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer"
            >
              <div className="relative">
                <Avatar className="w-12 h-12 border border-white/10">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${chat.name}&backgroundColor=1a1a1a&textColor=10b981`} />
                  <AvatarFallback className="bg-card text-primary font-heading">
                    {chat.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-background rounded-full"></span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-medium text-foreground truncate">{chat.name}</h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-muted-foreground truncate pr-2 group-hover:text-foreground/80 transition-colors">
                    {chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <span className="min-w-[1.25rem] h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
        
        <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground/40">
          <Lock className="w-3 h-3" />
          <span className="text-[10px] uppercase tracking-widest">End-to-End Encrypted</span>
        </div>
      </div>
    </MobileLayout>
  );
}
