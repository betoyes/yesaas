
import { Switch, Route, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";

// Import images (we'll replace with the new stock images once downloaded)
import heroMain from "@assets/stock_images/happy_excited_woman__4597f652.jpg"; 
import heroSecondary from "@assets/stock_images/young_woman_listenin_cd5e25f3.jpg"; 
import podcastThumb from "@assets/stock_images/podcast_microphone_w_45c17fe1.jpg"; 
import avatar1 from "@assets/stock_images/professional_man_wor_0ddd9f97.jpg";

// Fallback images if stock tool hasn't finished or path is different (we'll update in next step)
// For now, using what we have available or reliable placeholders if needed
// But the plan is to rely on the assets imported after download.

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-yellow-300 selection:text-black">
      
      {/* Navigation Bar - Rounded Pill Style */}
      <div className="container mx-auto px-4 pt-6">
        <nav className="flex items-center justify-between bg-white rounded-full px-6 py-4 shadow-sm border border-border/40">
          <div className="flex items-center gap-8">
            <Link href="/">
              <span className="font-display font-bold text-xl tracking-tight cursor-pointer">ProPage</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/"><a className="text-foreground hover:text-primary transition-colors">Home</a></Link>
              <Link href="/builder"><a className="hover:text-primary transition-colors">Funcionalidades</a></Link>
              <Link href="/dashboard"><a className="hover:text-primary transition-colors">Exemplos</a></Link>
              <Link href="#"><a className="hover:text-primary transition-colors">Preços</a></Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-9 rounded-full bg-secondary/30 border-none focus-visible:ring-1 focus-visible:ring-ring h-10" 
              />
            </div>
            
            <Link href="/login">
              <Button variant="outline" className="rounded-full hidden sm:flex border-border/60">Contact Us</Button>
            </Link>
            
            <Link href="/dashboard">
              <Button size="icon" className="rounded-full h-10 w-10 bg-black text-white hover:bg-black/80">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </nav>
      </div>

      {/* Main Content Area - Bento Grid Style */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        
        {/* Top Row Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
          
          {/* Main Hero Card (Large Yellow) */}
          <div className="lg:col-span-8 bg-[#F5E02A] rounded-[40px] p-8 md:p-12 relative overflow-hidden flex flex-col justify-between group">
            {/* Top Logos */}
            <div className="flex gap-2 mb-8 relative z-10">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-lg"></div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-lg">G</div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-lg">X</div>
            </div>

            {/* Hero Text */}
            <div className="relative z-10 max-w-lg mt-auto">
              <div className="w-12 h-1 bg-black mb-6" />
              <p className="text-xs font-mono mb-4 uppercase tracking-wider opacity-80 max-w-[280px]">
                Crie seu mini-site profissional em minutos.
              </p>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-[0.95] tracking-tight mb-6">
                Sua carreira <br />
                merece um <br />
                novo nível
                <span className="inline-flex items-center justify-center ml-4 align-middle bg-white rounded-full px-3 py-1 gap-2 shadow-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-sans font-medium">Online</span>
                </span>
              </h1>
              
              <div className="flex gap-4 mt-8">
                 <Link href="/builder">
                  <Button className="rounded-full h-12 px-8 bg-black text-white hover:bg-black/80 font-bold">
                    Criar Grátis <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                 </Link>
              </div>
            </div>

            {/* Hero Image (Floating) */}
            <div className="absolute right-[-10%] bottom-0 w-[80%] h-[90%] md:w-[60%] md:h-[100%] z-0 pointer-events-none transition-transform duration-700 group-hover:scale-105 origin-bottom-right">
              <img 
                src={heroMain} 
                alt="Happy creator" 
                className="w-full h-full object-contain object-bottom"
              />
            </div>

             {/* Floating Glass Player Card - Now a Lead Notification */}
            <div className="absolute bottom-12 right-12 md:right-32 z-20 bg-white/20 backdrop-blur-md border border-white/30 p-4 rounded-2xl flex items-center gap-4 w-72 shadow-xl hover:bg-white/30 transition-colors cursor-pointer">
              <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                 <User className="h-6 w-6 text-green-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">Novo Lead Capturado</p>
                <p className="text-[10px] text-black/70 truncate">Marcos agendou uma consultoria</p>
              </div>
              <div className="flex gap-2">
                 <div className="h-2 w-2 rounded-full bg-green-500" />
              </div>
            </div>
          </div>

          {/* Right Column (Blue Card + Tags) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Blue Image Card */}
            <div className="flex-1 bg-[#6BC6D8] rounded-[40px] overflow-hidden relative group">
              <img 
                src={heroSecondary} 
                alt="Lifestyle" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
            </div>

            {/* Info / Tags Card */}
            <div className="bg-white rounded-[40px] p-8 shadow-sm border border-border/40">
              <h3 className="font-bold text-xl mb-2">Para todos</h3>
              <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                Não importa sua área. Se você vende serviço, o ProPage funciona para você.
              </p>

              <div className="space-y-3">
                <p className="text-sm font-semibold">Exemplos</p>
                <div className="flex flex-wrap gap-2">
                  {['Dançarinos', 'Advogados', 'Contadores', 'Personal', 'Médicos', 'Consultores'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-secondary rounded-full text-[10px] font-medium uppercase tracking-wide hover:bg-secondary/70 cursor-pointer transition-colors">
                      ◆ {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section (Podcast/Content List) */}
        <div className="bg-[#F2F2F2] rounded-[40px] p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-12">
            <div className="max-w-md">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ferramentas <br/> essenciais</h2>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                Tudo que você precisa para capturar clientes e gerenciar seu negócio em um só lugar.
              </p>
            </div>
            
            {/* Progress Bar / Divider */}
            <div className="w-full md:w-1/2 h-[1px] bg-black/10 relative">
               <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-mono text-muted-foreground bg-[#F2F2F2] pl-2">
                 3/03
               </div>
               <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-full bg-black" />
            </div>
          </div>

          {/* Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {[
              { title: "SEO Automático", desc: "Apareça no Google", img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=400&fit=crop", color: "bg-blue-400" },
              { title: "Gestão de Leads", desc: "CRM Integrado", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop", color: "bg-white" },
              { title: "Agendamento", desc: "Google & Outlook", img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=400&fit=crop", color: "bg-white" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer bg-white p-4 rounded-3xl border border-black/5 hover:border-black/10 transition-colors">
                <div className="flex-1">
                   <h4 className="font-bold text-lg leading-tight">{item.title}</h4>
                   <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                   <div className="mt-4 flex items-center text-[10px] font-bold uppercase tracking-wider gap-2">
                     Saber mais <ArrowRight className="h-3 w-3" />
                   </div>
                </div>
                <div className={`w-20 h-20 rounded-2xl overflow-hidden shadow-sm transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2 ${item.color}`}>
                   <img src={item.img} className="w-full h-full object-cover mix-blend-multiply opacity-90" alt="" />
                </div>
              </div>
            ))}

          </div>
        </div>

      </main>
    </div>
  );
}
