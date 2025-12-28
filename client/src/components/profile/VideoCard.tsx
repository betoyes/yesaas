
import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import type { ProfileData } from "@/lib/mockProfiles";

interface VideoCardProps {
  profile: ProfileData;
}

export function VideoCard({ profile }: VideoCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Extract video ID from URL (simple parser for standard links)
  const getVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(profile.youtubeUrl);
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : profile.heroImage;

  return (
    <>
      <Card 
        className="group relative w-full h-full min-h-[300px] overflow-hidden rounded-xl border-none shadow-md cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
        <img 
          src={thumbnailUrl} 
          alt="Video thumbnail" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-active:scale-95 shadow-lg">
            <Play className="h-6 w-6 text-white fill-white ml-1" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-linear-to-t from-black/80 to-transparent">
          <span className="text-white font-medium text-sm uppercase tracking-wider mb-1 block opacity-90">Em destaque</span>
          <h3 className="text-white font-display font-bold text-xl leading-tight">Assista minha apresentação</h3>
        </div>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none sm:rounded-xl">
          <DialogTitle className="sr-only">Video Player</DialogTitle>
          <DialogDescription className="sr-only">YouTube video playback</DialogDescription>
          <div className="relative aspect-video w-full bg-black">
            {isOpen && videoId && (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
