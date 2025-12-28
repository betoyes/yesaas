
import { Switch, Route, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Layout, Users, BarChart3, Globe } from "lucide-react";
import saasHero from "@assets/generated_images/saas-hero.png"; // We will generate this next

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-md sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="text-primary-foreground h-5 w-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">ProPage</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link href="/builder">
              <Button>Criar meu Site</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 text-secondary-foreground text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Nova Integração com Google Agenda disponível
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Sua presença profissional <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-purple-600 to-primary">simples e poderosa.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            Transforme suas redes sociais em um negócio real. Crie uma página de perfil profissional, capture leads e agende clientes automaticamente.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Link href="/builder">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-primary/20 transition-all">
                Começar Grátis <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full">
              Ver Exemplo
            </Button>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 inset-x-0 h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Layout className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Página Profissional</h3>
              <p className="text-muted-foreground">
                Um mini-site otimizado para SEO que carrega instantaneamente. Mostre quem você é e o que faz com elegância.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Captura de Leads</h3>
              <p className="text-muted-foreground">
                Formulários inteligentes que capturam visitantes interessados e os enviam direto para o seu CRM integrado.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Gestão Completa</h3>
              <p className="text-muted-foreground">
                Dashboard administrativo para ver estatísticas, gerenciar contatos e integrar com sua agenda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Footer CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-8">Pronto para profissionalizar sua carreira?</h2>
          <Link href="/builder">
            <Button size="lg" variant="default" className="rounded-full px-10">
              Criar Conta Gratuita
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
