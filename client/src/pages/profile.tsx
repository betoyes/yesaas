
import { useEffect } from "react";
import { useRoute } from "wouter";
import { getProfile } from "@/lib/mockProfiles";
import { useStore } from "@/store/useStore";
import { Header } from "@/components/profile/Header";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { SocialCard } from "@/components/profile/SocialCard";
import { ContactForm } from "@/components/profile/ContactForm";
import { VideoCard } from "@/components/profile/VideoCard";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import stockBg from "@assets/stock_images/abstract_minimal_sub_622a75e9.jpg";

/**
 * PAGE: /[slug]
 */

export default function ProfilePage() {
  const [match, params] = useRoute("/:slug");
  const slug = params?.slug || "";
  
  // Try to find profile in Mock Data OR in the Store (if it's the current user previewing)
  const { currentUser } = useStore();
  
  // Logic: 
  // 1. Check if slug matches current user (for preview)
  // 2. Check if slug matches static mocks
  const profile = (currentUser?.slug === slug) ? currentUser : getProfile(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Perfil não encontrado</AlertTitle>
          <AlertDescription>
            O perfil "{slug}" não existe.
          </AlertDescription>
        </Alert>
        <div className="mt-4 flex gap-4">
          <Button onClick={() => window.location.href = '/'}>Voltar ao Início</Button>
          <Button variant="outline" onClick={() => window.location.href = '/facundo-rodriguez'}>Ver Exemplo (Facundo)</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans transition-colors duration-500">
      {/* Background Texture/Asset */}
      <div className="fixed inset-0 z-0 opacity-[0.03] dark:opacity-[0.08] pointer-events-none mix-blend-multiply dark:mix-blend-screen">
        <img src={stockBg} className="w-full h-full object-cover grayscale" alt="" />
      </div>

      {/* Decorative gradient blob */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-linear-to-b from-primary/5 to-transparent z-0 pointer-events-none" />

      <Header profile={profile} />

      <main className="container max-w-5xl mx-auto px-4 py-8 relative z-10 space-y-12 pb-24">
        
        {/* Section 1: Hero */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <ProfileHero profile={profile} />
        </section>

        {/* Section 2: Social */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <SocialCard profile={profile} />
        </section>

        {/* Section 3: Content Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="h-full">
            <ContactForm />
          </div>
          <div className="h-full min-h-[300px]">
            <VideoCard profile={profile} />
          </div>
        </section>

        {/* Footer Credit */}
        <footer className="text-center text-xs text-muted-foreground pt-12 opacity-50">
          <p>© 2024 {profile.name} • Powered by ProPage</p>
        </footer>

      </main>
    </div>
  );
}
