import { useState, useRef, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Phone, MoreVertical, Send, Paperclip, Lock, Check, CheckCheck } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const mockMessages = [
  { id: 1, text: "Hey, is this connection secure?", sender: "me", time: "10:30 AM", status: "read" },
  { id: 2, text: "Yes, fully end-to-end encrypted. No metadata stored.", sender: "them", time: "10:31 AM", status: "read" },
  { id: 3, text: "Perfect. I'm sending the files now.", sender: "me", time: "10:32 AM", status: "read" },
  { id: 4, text: "Got it. Decrypting...", sender: "them", time: "10:32 AM", status: "read" },
  { id: 5, text: "Looks good. Thanks!", sender: "them", time: "10:33 AM", status: "read" },
];

export default function ChatRoom() {
  const [, params] = useRoute("/chat/:id");
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent"
    }]);
    setNewMessage("");
  };

  return (
    <MobileLayout showNav={false} className="flex flex-col h-screen bg-black">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-xl border-b border-white/5 p-3 flex items-center gap-3 sticky top-0 z-50">
        <Link href="/chats">
          <Button variant="ghost" size="icon" className="-ml-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        
        <Avatar className="w-9 h-9 border border-white/10">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=Alice&backgroundColor=1a1a1a&textColor=10b981`} />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>

        <div className="flex-1 overflow-hidden">
          <h3 className="font-medium text-sm truncate">Alice (Work)</h3>
          <p className="text-xs text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            Online
          </p>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
        style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      >
        <div className="flex justify-center my-4">
          <div className="bg-card/50 border border-white/5 px-3 py-1 rounded-full flex items-center gap-2 text-[10px] text-muted-foreground">
            <Lock className="w-3 h-3" />
            Messages are end-to-end encrypted
          </div>
        </div>

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={cn(
              "flex w-full",
              msg.sender === "me" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] p-3 rounded-2xl text-sm relative shadow-sm",
                msg.sender === "me" 
                  ? "bg-primary text-primary-foreground rounded-tr-sm" 
                  : "bg-card border border-white/5 text-foreground rounded-tl-sm"
              )}
            >
              <p className="leading-relaxed">{msg.text}</p>
              <div className={cn(
                "flex items-center justify-end gap-1 mt-1 text-[10px]",
                msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
              )}>
                <span>{msg.time}</span>
                {msg.sender === "me" && (
                  <span>
                    {msg.status === "read" ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-background border-t border-white/5 safe-area-bottom">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-10 w-10 shrink-0 rounded-full">
            <Paperclip className="w-5 h-5" />
          </Button>
          
          <div className="flex-1 bg-card border border-white/10 rounded-2xl flex items-center min-h-[2.5rem] px-3 py-1 focus-within:border-primary/50 transition-colors">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message..."
              className="w-full bg-transparent border-none focus:ring-0 p-1 text-sm resize-none max-h-24 min-h-[24px] outline-none placeholder:text-muted-foreground/50"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
          </div>

          <Button 
            onClick={handleSend}
            disabled={!newMessage.trim()}
            size="icon" 
            className={cn(
              "h-10 w-10 shrink-0 rounded-full transition-all",
              newMessage.trim() ? "bg-primary text-primary-foreground shadow-[0_0_10px_rgba(var(--primary),0.4)]" : "bg-card text-muted-foreground"
            )}
          >
            <Send className="w-4 h-4 ml-0.5" />
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
