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
    // Removed bg-black to allow aurora to show through
    <MobileLayout showNav={false} className="flex flex-col h-screen">
      {/* Header - Made more transparent */}
      <header className="bg-black/60 backdrop-blur-md border-b border-white/5 p-3 pt-4 flex items-center gap-3 sticky top-0 z-50">
        <Link href="/chats">
          <Button variant="ghost" size="icon" className="-ml-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        
        <div className="relative">
          <Avatar className="w-10 h-10 border border-white/10">
            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=Alice&backgroundColor=1a1a1a&textColor=10b981`} />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-black rounded-full"></span>
        </div>

        <div className="flex-1 overflow-hidden">
          <h3 className="font-bold text-base text-white truncate tracking-tight">Alice (Work)</h3>
          <p className="text-xs text-primary/90 font-medium flex items-center gap-1.5">
            Online
          </p>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-white/5 rounded-full">
            <MoreVertical className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 pb-32" // Increased bottom padding
        style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      >
        <div className="flex justify-center my-6">
          <div className="bg-black/40 border border-white/5 px-4 py-1.5 rounded-full flex items-center gap-2 text-[10px] text-gray-400 shadow-sm backdrop-blur-md">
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
                "max-w-[85%] p-3.5 rounded-2xl text-sm relative shadow-md transition-all",
                msg.sender === "me" 
                  ? "bg-gradient-to-br from-primary to-emerald-500 text-black font-semibold rounded-tr-sm" 
                  : "bg-zinc-800/90 backdrop-blur-sm border border-white/5 text-gray-100 rounded-tl-sm"
              )}
            >
              {msg.type === 'file' && (
                <div className={cn(
                  "flex items-center gap-3 mb-1 p-2.5 rounded-xl",
                  msg.sender === "me" ? "bg-black/10" : "bg-black/20"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    msg.sender === "me" ? "bg-black/10" : "bg-white/5"
                  )}>
                    <FileText className="w-5 h-5 opacity-80" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-xs truncate">{msg.text}</p>
                    <p className="text-[10px] opacity-70">{msg.size} • PDF</p>
                  </div>
                </div>
              )}

              {msg.type === 'image' && (
                 <div className="mb-1 rounded-xl overflow-hidden bg-black/20 relative border border-white/5">
                   <div className="aspect-video bg-black/20 animate-pulse flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 opacity-20" />
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
                      <Lock className="w-4 h-4 opacity-80" />
                   </div>
                 </div>
              )}

              {msg.type === 'text' && <p className="leading-relaxed tracking-wide text-[15px]">{msg.text}</p>}
              
              <div className={cn(
                "flex items-center justify-end gap-1 mt-1.5 text-[10px]",
                msg.sender === "me" ? "text-black/70" : "text-gray-400"
              )}>
                <span>{msg.time}</span>
                {msg.sender === "me" && (
                  <span>
                    {msg.status === "read" ? <CheckCheck className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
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
              <div className="bg-zinc-800/80 backdrop-blur-sm border border-white/5 p-4 rounded-2xl rounded-tl-sm flex gap-1.5 items-center shadow-md">
                <motion.div 
                  className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                />
                <motion.div 
                  className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                />
                <motion.div 
                  className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area - Floating Island Design */}
      <div className="fixed bottom-0 w-full p-4 safe-area-bottom z-50 pointer-events-none max-w-md mx-auto">
        <div className="pointer-events-auto flex items-end gap-2 bg-black/60 backdrop-blur-2xl border border-white/10 p-2 rounded-[2rem] shadow-2xl mb-2">
          <Drawer open={isAttachmentOpen} onOpenChange={setIsAttachmentOpen}>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-10 w-10 shrink-0 rounded-full hover:bg-white/10 transition-colors">
                <Paperclip className="w-5 h-5" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-zinc-900/90 backdrop-blur-2xl border-t border-white/10">
              <div className="mx-auto w-full max-w-sm">
                <DrawerHeader className="border-b border-white/5 pb-4">
                  <DrawerTitle className="font-heading text-center text-white">Share Content</DrawerTitle>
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
                      <span className="text-xs font-medium text-gray-400 group-hover:text-white transition-colors">{item.label}</span>
                    </button>
                  ))}
                </div>
                <div className="p-4 pt-0">
                  <Button variant="ghost" onClick={() => setIsAttachmentOpen(false)} className="w-full rounded-xl h-12 text-gray-400 hover:text-white hover:bg-white/5">
                    Cancel
                  </Button>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
          
          <div className="flex-1 flex items-center min-h-[2.5rem] py-1">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message..."
              className="w-full bg-transparent border-none focus:ring-0 p-1 text-[15px] resize-none max-h-24 min-h-[24px] outline-none placeholder:text-gray-500 text-white leading-relaxed"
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
              "h-10 w-10 shrink-0 rounded-full transition-all shadow-lg mb-0.5 mr-0.5",
              newMessage.trim() ? "bg-primary text-black hover:bg-primary/90" : "bg-zinc-800 text-gray-500"
            )}
          >
            <Send className="w-4 h-4 ml-0.5" />
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
