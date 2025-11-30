import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Welcome from "@/pages/welcome";
import Register from "@/pages/register";
import ChatList from "@/pages/chat-list";
import Contacts from "@/pages/contacts";
import ChatRoom from "@/pages/chat-room";
import Settings from "@/pages/settings";

// Settings Sub-pages
import ProfileSettings from "@/pages/settings/profile";
import RecoverySettings from "@/pages/settings/recovery";
import PrivacySettings from "@/pages/settings/privacy";
import NotificationSettings from "@/pages/settings/notifications";
import LockSettings from "@/pages/settings/lock";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/register" component={Register} />
      <Route path="/chats" component={ChatList} />
      <Route path="/contacts" component={Contacts} />
      <Route path="/chat/:id" component={ChatRoom} />
      <Route path="/settings" component={Settings} />
      
      {/* Settings Sub-routes */}
      <Route path="/settings/profile" component={ProfileSettings} />
      <Route path="/settings/recovery" component={RecoverySettings} />
      <Route path="/settings/privacy" component={PrivacySettings} />
      <Route path="/settings/notifications" component={NotificationSettings} />
      <Route path="/settings/lock" component={LockSettings} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
