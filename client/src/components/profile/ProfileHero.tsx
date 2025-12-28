
import { Calendar, MessageCircle, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MediaCarousel } from "./MediaCarousel";
import type { ProfileData } from "@/lib/mockProfiles";
import * as Icons from "lucide-react";

interface ProfileHeroProps {
  profile: ProfileData;
}

export function ProfileHero({ profile }: ProfileHeroProps) {
  // Helper to dynamically get icon component
  const getIcon = (iconName: string) => {
    const Icon = (Icons as any)[iconName];
    return Icon ? <Icon className="h-4 w-4 text-muted-foreground" /> : <CheckCircle2 className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      {/* Left Column: Profile Summary */}
      <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-6">
        <Card className="p-6 border-none shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden relative group">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl shadow-md">
              <img 
                src={profile.heroImage} 
                alt={profile.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                <Badge variant="secondary" className="bg-white/90 text-black hover:bg-white mb-2 backdrop-blur-md border-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse" />
                  Available Now
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display tracking-tight">{profile.name}</h2>
              <div className="flex items-center text-sm text-muted-foreground gap-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="space-y-3">
              {profile.achievements.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm p-2 rounded-lg bg-secondary/50 border border-secondary">
                  <div className="p-1.5 rounded-md bg-background shadow-xs">
                    {getIcon(item.icon)}
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Button size="lg" className="w-full font-semibold shadow-md gap-2" data-testid="button-schedule">
                <Calendar className="h-4 w-4" />
                Agendar Horário
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full gap-2 border-primary/20 hover:bg-primary/5 hover:border-primary/40" 
                data-testid="button-whatsapp"
                onClick={() => window.open(`https://wa.me/${profile.whatsapp}`, '_blank')}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
            
            <p className="text-xs text-center text-muted-foreground">
              Responde geralmente em até 2 horas
            </p>
          </div>
        </Card>
      </div>

      {/* Right Column: Media Showcase */}
      <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-6">
        <MediaCarousel images={profile.galleryImages} />
        
        {/* Bio Card - Mobile Only (Desktop it might be elsewhere or integrated) */}
        <Card className="p-6 md:hidden border-none shadow-sm bg-card/80">
          <h3 className="font-display font-semibold mb-2">Sobre</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {profile.bio}
          </p>
        </Card>
      </div>
    </div>
  );
}
