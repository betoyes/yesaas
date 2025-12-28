
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import ProfilePage from "@/pages/profile";
import LandingPage from "@/pages/home";
import BuilderPage from "@/pages/builder";
import DashboardPage from "@/pages/dashboard";

function Router() {
  return (
    <Switch>
      {/* SaaS Routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={BuilderPage} /> {/* For now, login just goes to builder start */}
      <Route path="/builder" component={BuilderPage} />
      <Route path="/dashboard" component={DashboardPage} />
      
      {/* Public Profile Routes (Catch-all for slugs) */}
      <Route path="/:slug" component={ProfilePage} />
      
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
