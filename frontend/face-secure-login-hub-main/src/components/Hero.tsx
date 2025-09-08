import { Button } from "@/components/ui/button";
import { Scan, Shield, Zap } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      {/* Animated grid overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
        <div className="h-full w-full bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent_100%)] bg-[length:50px_50px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-md border border-border mb-8">
            <Shield className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">Sécurité Biométrique Avancée</span>
          </div>

          {/* Main title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Déverrouillage
            </span>
            <br />
            <span className="text-foreground">Sécurisé</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Protégez vos données avec notre technologie de reconnaissance faciale 
            et d'authentification à deux facteurs de nouvelle génération
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button variant="scan" size="xl" className="min-w-[200px]">
              <Scan className="h-5 w-5 mr-2" />
              Essayer Maintenant
            </Button>
            <Button variant="outline" size="xl" className="min-w-[200px]">
              En Savoir Plus
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Précision</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">&lt;0.5s</div>
              <div className="text-sm text-muted-foreground">Vitesse</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">256-bit</div>
              <div className="text-sm text-muted-foreground">Chiffrement</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-1000" />
    </section>
  );
};

export default Hero;