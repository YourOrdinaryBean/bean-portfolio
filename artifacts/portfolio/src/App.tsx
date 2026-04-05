import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { FaYoutube, FaTiktok, FaDiscord } from "react-icons/fa";

const queryClient = new QueryClient();

function SocialCard({ href, icon: Icon, title, description }: { href: string, icon: any, title: string, description: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col items-start gap-4 p-6 rounded-xl bg-card border border-card-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover-glow overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="p-3 rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h3 className="font-semibold text-lg tracking-tight mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </a>
  );
}

function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col relative selection:bg-primary/30">
      {/* Abstract subtle background element */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-24 md:py-32 flex flex-col gap-24 relative z-10">
        
        {/* Hero Section */}
        <section className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border w-fit text-xs font-medium text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Content Creator & Developer
          </div>
          
          <div className="flex flex-col gap-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              I'm <span className="text-white">YourOrdinaryBean</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              Minecraft survival gameplay, redstone logic, and command block contraptions. 
              By day, a web developer and programmer. 
            </p>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px w-full bg-border" />

        {/* Socials Section */}
        <section className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tight text-white">Connect</h2>
            <p className="text-muted-foreground">Find my content and join the community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SocialCard 
              href="https://www.youtube.com/@YourOrdinaryBean" 
              icon={FaYoutube} 
              title="YouTube" 
              description="Long-form survival series and technical redstone builds."
            />
            <SocialCard 
              href="https://www.tiktok.com/@yourordinarybean" 
              icon={FaTiktok} 
              title="TikTok" 
              description="Short, snappy Minecraft tips and contraption showcases."
            />
            <SocialCard 
              href="https://discord.gg/yuqeZK7xSu" 
              icon={FaDiscord} 
              title="Bean & Co. Discord" 
              description="Join the community server to chat and share builds."
            />
            <div className="flex flex-col items-start gap-4 p-6 rounded-xl bg-card border border-card-border overflow-hidden">
              <div className="p-3 rounded-lg bg-secondary text-primary">
                <FaDiscord className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg tracking-tight mb-1">Discord Handle</h3>
                <p className="text-sm font-mono text-muted-foreground bg-secondary px-2 py-1 rounded w-fit mt-2">@YourOrdinaryBean</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="w-full py-8 border-t border-border mt-auto relative z-10">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} YourOrdinaryBean. All rights reserved.</p>
          <p>Built by Bean.</p>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
