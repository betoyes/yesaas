
import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useStore } from "@/store/useStore";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Settings, 
  ExternalLink, 
  TrendingUp, 
  MoreHorizontal,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [location, setLocation] = useLocation();
  const { currentUser, leads, isAuthenticated } = useStore();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/builder");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated || !currentUser) return null;

  return (
    <div className="min-h-screen bg-secondary/10 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border h-auto md:h-screen sticky top-0">
        <div className="p-6 border-b border-border">
          <h1 className="font-display font-bold text-xl">ProPage <span className="text-primary text-xs ml-1 bg-primary/10 px-2 py-0.5 rounded-full">Admin</span></h1>
        </div>
        <nav className="p-4 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-3">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Users className="h-4 w-4" /> Leads (CRM)
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Calendar className="h-4 w-4" /> Agenda
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Settings className="h-4 w-4" /> Configurações
          </Button>
        </nav>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
           <div className="flex items-center gap-3 mb-4">
             <div className="h-8 w-8 rounded-full bg-muted overflow-hidden">
               <img src={currentUser.avatar} alt="" className="object-cover w-full h-full" />
             </div>
             <div className="overflow-hidden">
               <div className="font-medium text-sm truncate">{currentUser.name}</div>
               <div className="text-xs text-muted-foreground truncate">Free Plan</div>
             </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8">
          <h2 className="font-display font-semibold text-lg">Visão Geral</h2>
          {currentUser.slug && (
            <Button variant="outline" size="sm" className="gap-2" onClick={() => window.open(`/${currentUser.slug}`, '_blank')}>
              Ver minha página <ExternalLink className="h-3 w-3" />
            </Button>
          )}
        </header>

        <div className="p-8 space-y-8">
          
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Visitas Totais</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,248</div>
                <p className="text-xs text-muted-foreground">+20.1% este mês</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Leads Capturados</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{leads.length}</div>
                <p className="text-xs text-muted-foreground">+12 novos hoje</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.3%</div>
                <p className="text-xs text-muted-foreground">+1.2% que a média</p>
              </CardContent>
            </Card>
          </div>

          {/* Leads Table */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Mail className="h-5 w-5" /> Leads Recentes
            </h3>
            <Card className="overflow-hidden border-none shadow-md">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Nome</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Mensagem</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>{lead.email}</TableCell>
                      <TableCell className="max-w-[300px] truncate text-muted-foreground">
                        {lead.message}
                      </TableCell>
                      <TableCell>{lead.date}</TableCell>
                      <TableCell>
                        <Badge variant={lead.status === 'new' ? 'default' : 'secondary'}>
                          {lead.status === 'new' ? 'Novo' : 'Contatado'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
