import { Link } from "wouter";
import { MobileLayout } from "@/components/mobile-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, UserPlus, MoreVertical } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const mockContacts = [
  { id: 1, name: "Alice (Work)", accountId: "05f8...3k92", online: true },
  { id: 2, name: "Bob", accountId: "05ab...9921", online: false },
  { id: 3, name: "Charlie", accountId: "05cc...1122", online: false },
  { id: 4, name: "David", accountId: "05dd...3344", online: true },
  { id: 5, name: "Eve", accountId: "05ee...5566", online: true },
];

export default function Contacts() {
  return (
    <MobileLayout>
      <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-lg z-10 space-y-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">Contacts</h1>
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
            <UserPlus className="w-6 h-6" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search contacts..." 
            className="pl-9 bg-card border-white/5 focus-visible:ring-primary/50 h-10 rounded-xl"
          />
        </div>
      </div>

      <div className="p-2 pb-24">
        <div className="px-4 py-2">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">All Contacts</h3>
        </div>
        
        {mockContacts.map((contact, i) => (
          <Link key={contact.id} href={`/chat/${contact.id}`}>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer"
            >
              <div className="relative">
                <Avatar className="w-12 h-12 border border-white/10">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}&backgroundColor=1a1a1a&textColor=10b981`} />
                  <AvatarFallback className="bg-card text-primary font-heading">
                    {contact.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {contact.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-background rounded-full"></span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{contact.name}</h3>
                <p className="text-xs font-mono text-muted-foreground truncate">{contact.accountId}</p>
              </div>

              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </motion.div>
          </Link>
        ))}
      </div>
    </MobileLayout>
  );
}
