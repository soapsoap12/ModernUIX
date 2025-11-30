import { useState } from "react";
import { Link } from "wouter";
import { MobileLayout } from "@/components/mobile-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Search, Plus, Lock, QrCode, UserPlus, MessageSquarePlus, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const mockChats = [
  { id: 1, name: "Alice (Work)", lastMessage: "Did you send the encrypted file?", time: "2m", unread: 2, online: true },
  { id: 2, name: "Bob", lastMessage: "See you at the meeting point.", time: "1h", unread: 0, online: false },
  { id: 3, name: "Unknown ID 8f3a...", lastMessage: "Identity verified.", time: "3h", unread: 0, online: true },
  { id: 4, name: "Project Alpha", lastMessage: "Sarah: The code is deployed.", time: "1d", unread: 5, isGroup: true },
  { id: 5, name: "Charlie", lastMessage: "Ok, sounds good.", time: "2d", unread: 0, online: false },
];

const mockContacts = [
  { id: 1, name: "Alice (Work)", accountId: "05f8...3k92", online: true },
  { id: 2, name: "Bob", accountId: "05ab...9921", online: false },
  { id: 3, name: "Charlie", accountId: "05cc...1122", online: false },
];

export default function ChatList() {
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);

  return (
    <MobileLayout>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 space-y-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">Chats</h1>
          
          <Dialog open={isNewChatOpen} onOpenChange={setIsNewChatOpen}>
            <DialogTrigger asChild>
              <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors active:scale-95">
                <Plus className="w-5 h-5" />
              </button>
            </DialogTrigger>
            <DialogContent className="bg-card border-white/10 text-foreground w-[90%] rounded-2xl max-w-md p-0 overflow-hidden gap-0 max-h-[80vh] flex flex-col">
              <div className="p-6 pb-4 border-b border-white/5 flex justify-between items-center bg-secondary/20 shrink-0">
                <DialogTitle className="font-heading text-xl">New Chat</DialogTitle>
                <DialogDescription className="sr-only">Start a new encrypted conversation</DialogDescription>
                <button onClick={() => setIsNewChatOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="overflow-y-auto">
                <div className="p-6 pb-2 space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Recipient ID</label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Paste Account ID..." 
                        className="bg-background border-white/10 focus-visible:ring-primary/50 font-mono text-sm"
                      />
                      <Button size="icon" variant="outline" className="border-white/10 hover:bg-white/5 shrink-0">
                        <QrCode className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                      <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                        <UserPlus className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium">Add Contact</span>
                    </button>
                    <button className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <MessageSquarePlus className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium">New Group</span>
                    </button>
                  </div>
                </div>
                
                <div className="px-6 pb-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Saved Contacts</label>
                </div>
                
                <div className="pb-6">
                  {mockContacts.map((contact) => (
                    <Link key={contact.id} href={`/chat/${contact.id}`}>
                      <div 
                        onClick={() => setIsNewChatOpen(false)}
                        className="flex items-center gap-4 px-6 py-3 hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <Avatar className="w-10 h-10 border border-white/10">
                          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}&backgroundColor=1a1a1a&textColor=10b981`} />
                          <AvatarFallback>{contact.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm text-foreground truncate">{contact.name}</h4>
                          <p className="text-xs font-mono text-muted-foreground truncate">{contact.accountId}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              
              <div className="p-4 bg-secondary/20 flex justify-end shrink-0 border-t border-white/5">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Chatting
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by ID or Alias..." 
            className="pl-9 bg-card border-white/5 focus-visible:ring-primary/50 h-10 rounded-xl"
          />
        </div>
      </div>

      <div className="p-2 pb-24">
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
