
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Copy, Download, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import type { ProfileData } from "@/lib/mockProfiles";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

export function ShareModal({ isOpen, onClose, profile }: ShareModalProps) {
  const [qrUrl, setQrUrl] = useState<string>("");
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  useEffect(() => {
    if (isOpen && currentUrl) {
      QRCode.toDataURL(currentUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      })
      .then((url) => {
        setQrUrl(url);
      })
      .catch((err) => {
        console.error(err);
      });
    }
  }, [isOpen, currentUrl]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    toast({
      title: "Copiado!",
      description: "Link copiado para a área de transferência.",
    });
  };

  const shareWhatsApp = () => {
    const text = `Confira o perfil de ${profile.name}: ${currentUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const downloadQr = () => {
    const link = document.createElement('a');
    link.download = `qrcode-${profile.slug}.png`;
    link.href = qrUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Compartilhar Perfil</DialogTitle>
          <DialogDescription>
            Divulgue seu cartão de visita digital para o mundo.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="link" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="link">Link & Social</TabsTrigger>
            <TabsTrigger value="qr">QR Code</TabsTrigger>
          </TabsList>
          
          <TabsContent value="link" className="space-y-4 py-4">
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <Input
                  id="link"
                  defaultValue={currentUrl}
                  readOnly
                  className="h-9"
                />
              </div>
              <Button type="button" size="sm" className="px-3" onClick={copyToClipboard}>
                <span className="sr-only">Copy</span>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            
            <Button 
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 font-bold"
              onClick={shareWhatsApp}
            >
              Compartilhar no WhatsApp
            </Button>
          </TabsContent>
          
          <TabsContent value="qr" className="flex flex-col items-center justify-center space-y-4 py-4">
            <div className="p-4 bg-white rounded-xl shadow-inner border border-border">
              {qrUrl ? (
                <img src={qrUrl} alt="QR Code" className="w-48 h-48" />
              ) : (
                <div className="w-48 h-48 bg-muted animate-pulse rounded-md" />
              )}
            </div>
            <Button variant="outline" className="w-full gap-2" onClick={downloadQr} disabled={!qrUrl}>
              <Download className="h-4 w-4" />
              Baixar PNG
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
