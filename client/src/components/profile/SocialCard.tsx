
import { Instagram, Youtube, Linkedin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ProfileData } from "@/lib/mockProfiles";

interface SocialCardProps {
  profile: ProfileData;
}

export function SocialCard({ profile }: SocialCardProps) {
  return (
    <Card className="max-w-md mx-auto w-full p-6 border-none shadow-lg bg-linear-to-br from-pink-500/5 via-purple-500/5 to-orange-500/5 dark:from-pink-500/10 dark:via-purple-500/10 dark:to-orange-500/10 backdrop-blur-md">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="p-3 bg-background rounded-2xl shadow-sm ring-1 ring-border">
          <Instagram className="h-8 w-8 text-pink-600 dark:text-pink-400" />
        </div>
        
        <div className="space-y-1">
          <h3 className="font-display font-bold text-lg">{profile.instagramHandle}</h3>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            Instagram
          </p>
        </div>

        <div className="flex flex-col w-full gap-3 mt-2">
          <Button className="w-full bg-linear-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white border-none shadow-md" onClick={() => window.open(`https://instagram.com/${profile.instagramHandle.replace('@', '')}`, '_blank')}>
            Ver Perfil <ExternalLink className="ml-2 h-3 w-3" />
          </Button>
          
          <div className="flex justify-center gap-4 pt-2">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Youtube className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </Card>
  );
}
