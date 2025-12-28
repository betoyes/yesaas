
import { useState, useEffect } from "react";
import { Switch, Route, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Search, User, Check, Globe, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

// Use the new sophisticated, calm abstract assets
import heroIcon from "@assets/generated_images/tactile_ui_element_icon_3d_render.png"; 

// Professional Images for Slideshow
import dancerImg from "@assets/stock_images/male_tango_dancer_pr_c002dbd1.jpg";
import lawyerImg from "@assets/stock_images/female_lawyer_profes_92635eeb.jpg";
import teacherImg from "@assets/stock_images/male_teacher_holding_26b0e49e.jpg";
import singerImg from "@assets/stock_images/female_singer_perfor_bc6899cf.jpg";
import designerImg from "@assets/stock_images/male_graphic_designe_ed3de566.jpg";
import filmmakerImg from "@assets/stock_images/female_filmmaker_hol_743959aa.jpg";
import engineerImg from "@assets/stock_images/male_civil_engineer__e6bc9e8b.jpg";

const professionals = [
  { id: 1, image: dancerImg, label: "Dançarino" },
  { id: 2, image: lawyerImg, label: "Advogada" },
  { id: 3, image: teacherImg, label: "Professor" },
  { id: 4, image: singerImg, label: "Cantora" },
  { id: 5, image: designerImg, label: "Designer" },
  { id: 6, image: filmmakerImg, label: "Videomaker" },
  { id: 7, image: engineerImg, label: "Engenheiro" },
];

export default function LandingPage() {
  const [currentProfIndex, setCurrentProfIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProfIndex((prev) => (prev + 1) % professionals.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-neutral-900 selection:bg-stone-200 selection:text-black">
      
      {/* Navigation Bar - Minimal & Clean */}
      <div className="container mx-auto px-6 pt-8">
        <nav className="flex items-center justify-between bg-white/50 backdrop-blur-md rounded-full px-8 py-4 border border-white/60 shadow-[0_2px_20px_-12px_rgba(0,0,0,0.05)] sticky top-4 z-50">
          <div className="flex items-center gap-10">
            <Link href="/">
              <span className="font-display font-bold text-xl tracking-tighter cursor-pointer flex items-center gap-2">
                <div className="w-6 h-6 bg-neutral-900 rounded-lg" />
                ProPage
              </span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-500">
              <Link href="/"><a className="text-neutral-900 hover:text-black transition-colors">Home</a></Link>
              <Link href="/builder"><a className="hover:text-black transition-colors">Funcionalidades</a></Link>
              <Link href="/dashboard"><a className="hover:text-black transition-colors">Exemplos</a></Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="rounded-full hover:bg-neutral-100 text-neutral-600">Log in</Button>
            </Link>
            
            <Link href="/builder">
              <Button className="rounded-full bg-neutral-900 text-white hover:bg-neutral-800 px-6 shadow-lg shadow-neutral-900/10">
                Start Free
              </Button>
            </Link>
          </div>
        </nav>
      </div>

      {/* Main Content Area - Sophisticated Grid */}
      <main className="container mx-auto px-6 py-10 space-y-8">
        
        {/* Top Row Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[650px]">
          
          {/* Main Hero Card (Large Calm) */}
          <div className="lg:col-span-8 bg-[#F4F4F2] rounded-[48px] p-10 md:p-16 relative overflow-hidden flex flex-col justify-between group shadow-[inset_0_0_100px_rgba(0,0,0,0.02)] border border-white/50">
            
            {/* Hero Text */}
            <div className="relative z-20 max-w-xl mt-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 mb-8">
                   <Sparkles className="h-3 w-3 text-neutral-400" />
                   <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-500">Design System v2.0</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[0.95] tracking-tight mb-8 text-neutral-900">
                  Craft your <br />
                  digital presence <br />
                  <span className="text-neutral-400">with purpose.</span>
                </h1>
                
                <p className="text-lg text-neutral-500 max-w-sm font-light leading-relaxed mb-10">
                  Uma plataforma para profissionais que valorizam a estética e a funcionalidade. Crie seu mini-site em minutos.
                </p>

                <div className="flex gap-4">
                  <Link href="/builder">
                    <Button size="lg" className="rounded-full h-14 px-8 bg-neutral-900 text-white hover:bg-neutral-800 text-base shadow-xl shadow-neutral-900/10 group-hover:scale-105 transition-transform duration-300">
                      Criar Perfil <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="rounded-full h-14 px-8 border-neutral-200 hover:bg-white text-base bg-transparent">
                    Ver Demo
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Slideshow Container */}
            <div className="absolute right-0 bottom-0 w-[60%] h-[90%] md:w-[50%] md:h-[100%] z-10 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProfIndex}
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 1.05 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 right-[-5%] w-full h-full flex items-end justify-center"
                >
                  {/* Image with multiply blend mode to hide white background */}
                  <img 
                    src={professionals[currentProfIndex].image} 
                    alt={professionals[currentProfIndex].label}
                    className="h-full w-auto max-w-none object-contain object-bottom mix-blend-multiply opacity-90 grayscale-[10%] contrast-110"
                  />
                  
                  {/* Floating Label for Profession */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-12 right-12 md:right-32 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/40"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                      {professionals[currentProfIndex].label}
                    </span>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>


             {/* Floating Glass Card - Lead Notification */}
            <motion.div 
              className="absolute top-12 right-12 z-30 bg-white/40 backdrop-blur-xl border border-white/50 p-5 rounded-3xl flex items-center gap-4 w-auto shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)]"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                 <img src={heroIcon} className="w-8 h-8 object-contain" alt="Icon" />
              </div>
              <div className="min-w-[140px]">
                <p className="text-xs font-bold text-neutral-800">New Client</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[10px] text-neutral-500 font-medium">Active 2m ago</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Minimal Info Card */}
            <div className="bg-white rounded-[48px] p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.03)] border border-neutral-100 flex flex-col justify-center h-full relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-stone-100 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-700 group-hover:bg-stone-200" />
               
               <h3 className="font-display font-semibold text-2xl mb-4 relative z-10">Minimalist <br/> by Design</h3>
               <p className="text-sm text-neutral-500 leading-relaxed relative z-10">
                 We removed the clutter. Your profile highlights only what matters: your work, your contacts, your value.
               </p>

               <div className="mt-8 flex flex-wrap gap-2 relative z-10">
                  {['Clean', 'Fast', 'SEO', 'Mobile'].map((tag, i) => (
                    <span key={tag} className="px-4 py-2 bg-stone-50 rounded-full text-xs font-medium text-stone-600 border border-stone-100">
                      {tag}
                    </span>
                  ))}
               </div>
            </div>

            {/* Dark Card */}
            <div className="bg-[#1A1A1A] rounded-[48px] p-10 shadow-xl flex flex-col justify-between h-full relative overflow-hidden text-white group">
               <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-black/50 to-transparent pointer-events-none" />
               
               <div>
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md">
                   <Globe className="h-5 w-5 text-white" />
                 </div>
                 <h3 className="font-display font-medium text-xl mb-2">Global Reach</h3>
                 <p className="text-sm text-neutral-400">SEO otimizado automaticamente.</p>
               </div>

               <div className="mt-8">
                 <div className="flex -space-x-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1A1A1A] bg-neutral-800 flex items-center justify-center text-[10px] text-neutral-500">
                        <User className="h-4 w-4" />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full border-2 border-[#1A1A1A] bg-white text-black flex items-center justify-center text-xs font-bold">
                     +1k
                   </div>
                 </div>
               </div>
            </div>

          </div>
        </div>

        {/* Bottom Section - Features (Clean Horizontal Scroll feel) */}
        <div className="py-10">
          <div className="flex items-end justify-between mb-10 px-4">
             <div>
               <h2 className="text-3xl font-display font-semibold tracking-tight">Essential Tools</h2>
               <p className="text-neutral-400 mt-2">Everything you need to grow.</p>
             </div>
             <Button variant="link" className="text-neutral-900 underline-offset-4">View all features</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {[
              { title: "Smart SEO", desc: "Ranking automático no Google", icon: <Search className="h-5 w-5"/> },
              { title: "CRM Integrado", desc: "Gerencie leads em um só lugar", icon: <User className="h-5 w-5"/> },
              { title: "Agendamento", desc: "Sincronia com Google Agenda", icon: <Check className="h-5 w-5"/> }
            ].map((item, i) => (
              <div key={i} className="group bg-white p-8 rounded-[32px] border border-neutral-100 hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-100/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-stone-700">
                   {item.icon}
                </div>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-neutral-500">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>

      </main>
      
      {/* Simple Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-neutral-100 mt-12">
        <div className="flex justify-between items-center text-sm text-neutral-400">
          <p>© 2025 ProPage Inc.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-900">Privacy</a>
            <a href="#" className="hover:text-neutral-900">Terms</a>
            <a href="#" className="hover:text-neutral-900">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
