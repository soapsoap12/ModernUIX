import { useState, useRef, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { MobileLayout } from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerDescription } from "@/components/ui/drawer";
import { ArrowLeft, MoreVertical, Send, Paperclip, Lock, Check, CheckCheck, Image as ImageIcon, Camera, File, MapPin, X, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const mockMessages = [
  { id: 1, text: "Hey, is this connection secure?", sender: "me", time: "10:30 AM", status: "read", type: "text" },
  { id: 2, text: "Yes, fully end-to-end encrypted. No metadata stored.", sender: "them", time: "10:31 AM", status: "read", type: "text" },
  { id: 3, text: "Perfect. I'm sending the files now.", sender: "me", time: "10:32 AM", status: "read", type: "text" },
  { id: 4, text: "project_specs_v2.pdf", sender: "me", time: "10:32 AM", status: "read", type: "file", size: "2.4 MB" },
  { id: 5, text: "Got it. Decrypting...", sender: "them", time: "10:32 AM", status: "read", type: "text" },
  { id: 6, text: "Looks good. Thanks!", sender: "them", time: "10:33 AM", status: "read", type: "text" },
];

export default function ChatRoom() {
  const [, params] = useRoute("/chat/:id");
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isAttachmentOpen, setIsAttachmentOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(true); // Simulated typing state
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Simulate typing stopping after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsTyping(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
      type: "text"
    }]);
    setNewMessage("");
  };

  const handleAttachment = (type: string) => {
    setIsAttachmentOpen(false);
    // Mock sending an attachment
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: type === 'image' ? 'Photo' : 'Document',
        sender: "me",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "sent",
        type: type,
        size: "1.2 MB"
      }]);
    }, 500);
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
          <div className="bg-card/50 border border-white/5 px-3 py-1 rounded-full flex items-center gap-2 text-[10px] text-muted-foreground shadow-sm backdrop-blur-sm">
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
                "max-w-[80%] p-3 rounded-2xl text-sm relative shadow-sm transition-all",
                msg.sender === "me" 
                  ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tr-sm" 
                  : "bg-card border border-white/5 text-foreground rounded-tl-sm hover:bg-white/5"
              )}
            >
              {msg.type === 'file' && (
                <div className="flex items-center gap-3 mb-1 bg-black/20 p-2 rounded-lg">
                  <div className="w-10 h-10 bg-background/40 rounded flex items-center justify-center">
                    <FileText className="w-5 h-5 opacity-80" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-xs truncate">{msg.text}</p>
                    <p className="text-[10px] opacity-70">{msg.size} • PDF</p>
                  </div>
                </div>
              )}

              {msg.type === 'image' && (
                 <div className="mb-1 rounded-lg overflow-hidden bg-black/20 relative">
                   <div className="aspect-video bg-muted animate-pulse flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 opacity-20" />
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                      <Lock className="w-4 h-4 opacity-80" />
                   </div>
                 </div>
              )}

              {msg.type === 'text' && <p className="leading-relaxed">{msg.text}</p>}
              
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

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex justify-start"
            >
              <div className="bg-card border border-white/5 p-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center shadow-sm">
                <motion.div 
                  className="w-2 h-2 bg-primary/50 rounded-full"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                />
                <motion.div 
                  className="w-2 h-2 bg-primary/50 rounded-full"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                />
                <motion.div 
                  className="w-2 h-2 bg-primary/50 rounded-full"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-3 bg-background border-t border-white/5 safe-area-bottom">
        <div className="flex items-end gap-2">
          <Drawer open={isAttachmentOpen} onOpenChange={setIsAttachmentOpen}>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-10 w-10 shrink-0 rounded-full">
                <Paperclip className="w-5 h-5" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-background/40 backdrop-blur-xl border-t border-white/10">
              <div className="mx-auto w-full max-w-sm">
                <DrawerHeader className="border-b border-white/5 pb-4">
                  <DrawerTitle className="font-heading text-center text-foreground">Share Content</DrawerTitle>
                  <DrawerDescription className="sr-only">Select attachment type</DrawerDescription>
                </DrawerHeader>
                <div className="p-6 grid grid-cols-4 gap-6">
                  {[
                    { icon: Camera, label: "Camera", color: "from-blue-500 to-blue-600", onClick: () => handleAttachment('image') },
                    { icon: ImageIcon, label: "Gallery", color: "from-purple-500 to-purple-600", onClick: () => handleAttachment('image') },
                    { icon: File, label: "File", color: "from-orange-500 to-orange-600", onClick: () => handleAttachment('file') },
                    { icon: MapPin, label: "Location", color: "from-green-500 to-green-600", onClick: () => handleAttachment('location') },
                  ].map((item, i) => (
                    <button 
                      key={i} 
                      onClick={item.onClick}
                      className="flex flex-col items-center gap-3 group"
                    >
                      <div className={cn("w-14 h-14 rounded-[1.25rem] flex items-center justify-center text-white shadow-lg transition-all active:scale-95 bg-gradient-to-br", item.color)}>
                        <item.icon className="w-7 h-7 drop-shadow-md" />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{item.label}</span>
                    </button>
                  ))}
                </div>
                <div className="p-4 pt-0">
                  <Button variant="ghost" onClick={() => setIsAttachmentOpen(false)} className="w-full rounded-xl h-12 text-muted-foreground hover:text-foreground hover:bg-white/5">
                    Cancel
                  </Button>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
          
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
