import { Shield, Scan, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">SecureAuth</h1>
            <p className="text-xs text-muted-foreground">Déverrouillage Sécurisé</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#facial" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Déverrouillage Facial
          </a>
          <a href="#2fa" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Authentification 2FA
          </a>
          <a href="#securite" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Sécurité
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            Connexion
          </Button>
          <Button variant="scan" size="sm">
            Essayer
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;