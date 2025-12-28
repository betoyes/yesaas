
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Save, LayoutTemplate, User, Image as ImageIcon, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function BuilderPage() {
  const [location, setLocation] = useLocation();
  const { currentUser, login, updateProfile, publishProfile } = useStore();
  
  // Local state for form fields to prevent excessive re-renders on every keystroke if needed, 
  // but for simplicity we'll bind directly to store or local state then sync.
  
  // If no user, we simulate a "signup" first
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1); // 1: Signup, 2: Basic Info, 3: Content, 4: Finish

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email);
    setStep(2);
  };

  const handleNext = () => {
    setStep(s => s + 1);
  };

  const handlePublish = () => {
    publishProfile();
    toast({
      title: "Sucesso!",
      description: "Sua página foi publicada.",
    });
    setLocation("/dashboard");
  };

  // If already logged in, skip to step 2
  useEffect(() => {
    if (currentUser && step === 1) {
      setStep(2);
    }
  }, [currentUser, step]);

  if (step === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30">
        <Card className="w-full max-w-md p-8 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-display">Crie sua conta</h1>
            <p className="text-muted-foreground">Comece a construir sua presença digital.</p>
          </div>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="seu@email.com" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                required 
              />
            </div>
            <Button type="submit" className="w-full">
              Começar <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Builder Header */}
      <header className="border-b h-16 flex items-center px-6 justify-between bg-card">
        <div className="font-display font-bold text-lg">ProPage Builder</div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className={step === 2 ? "text-primary font-medium" : ""}>1. Perfil</span>
          <span>→</span>
          <span className={step === 3 ? "text-primary font-medium" : ""}>2. Conteúdo</span>
          <span>→</span>
          <span className={step === 4 ? "text-primary font-medium" : ""}>3. Revisão</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard")}>Sair</Button>
      </header>

      <main className="flex-1 container max-w-3xl mx-auto py-12 px-4">
        
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold">Quem é você?</h2>
              <p className="text-muted-foreground">Informações básicas para seu cartão de visitas.</p>
            </div>

            <div className="grid gap-6">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <Input 
                  value={currentUser?.name || ""} 
                  onChange={e => updateProfile({ name: e.target.value })}
                  placeholder="Ex: Ana Silva"
                />
              </div>

              <div className="space-y-2">
                <Label>Profissão / Título</Label>
                <Input 
                  value={currentUser?.title || ""} 
                  onChange={e => updateProfile({ title: e.target.value })}
                  placeholder="Ex: Advogada Trabalhista"
                />
              </div>

              <div className="space-y-2">
                <Label>Localização</Label>
                <Input 
                  value={currentUser?.location || ""} 
                  onChange={e => updateProfile({ location: e.target.value })}
                  placeholder="Ex: São Paulo • Online"
                />
              </div>

              <div className="space-y-2">
                <Label>WhatsApp (apenas números)</Label>
                <Input 
                  value={currentUser?.whatsapp || ""} 
                  onChange={e => updateProfile({ whatsapp: e.target.value })}
                  placeholder="5511999999999"
                />
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <Button onClick={handleNext} size="lg">Próximo: Conteúdo</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold">Seu Conteúdo</h2>
              <p className="text-muted-foreground">Fotos e textos que vendem seu peixe.</p>
            </div>

            <div className="grid gap-6">
              <div className="space-y-2">
                <Label>Bio (Resumo)</Label>
                <Textarea 
                  value={currentUser?.bio || ""} 
                  onChange={e => updateProfile({ bio: e.target.value })}
                  placeholder="Conte um pouco sobre sua experiência..."
                  className="h-32"
                />
              </div>

              <div className="space-y-2">
                <Label>Instagram Handle</Label>
                <Input 
                  value={currentUser?.instagramHandle || ""} 
                  onChange={e => updateProfile({ instagramHandle: e.target.value })}
                  placeholder="@seuusuario"
                />
              </div>

              <div className="space-y-2">
                <Label>Link do Vídeo (YouTube)</Label>
                <Input 
                  value={currentUser?.youtubeUrl || ""} 
                  onChange={e => updateProfile({ youtubeUrl: e.target.value })}
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>
              
              <div className="p-4 bg-muted/50 rounded-lg border border-dashed border-muted-foreground/20 text-center text-sm text-muted-foreground">
                <ImageIcon className="mx-auto h-8 w-8 mb-2 opacity-50" />
                <p>Upload de imagens simulado (usando placeholders)</p>
              </div>
            </div>

            <div className="flex justify-between pt-6">
              <Button variant="outline" onClick={() => setStep(2)}>Voltar</Button>
              <Button onClick={handleNext} size="lg">Próximo: Revisar</Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
             <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold">Tudo pronto!</h2>
              <p className="text-muted-foreground">Revise seus dados antes de publicar.</p>
            </div>

            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 bg-muted rounded-full overflow-hidden">
                  <img src={currentUser?.avatar} className="object-cover w-full h-full" alt="" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{currentUser?.name}</h3>
                  <p className="text-muted-foreground">{currentUser?.title}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Local</span>
                  <span>{currentUser?.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">WhatsApp</span>
                  <span>{currentUser?.whatsapp}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Instagram</span>
                  <span>{currentUser?.instagramHandle}</span>
                </div>
              </div>
            </Card>

            <div className="flex justify-between pt-6">
               <Button variant="outline" onClick={() => setStep(3)}>Voltar</Button>
               <Button onClick={handlePublish} size="lg" className="bg-green-600 hover:bg-green-700 text-white gap-2">
                 <Check className="h-4 w-4" /> Publicar Página
               </Button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
