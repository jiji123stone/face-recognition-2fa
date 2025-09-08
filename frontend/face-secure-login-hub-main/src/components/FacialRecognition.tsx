import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scan, Check, AlertCircle, Camera, Zap, Shield } from "lucide-react";

const FacialRecognition = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<'none' | 'success' | 'failed'>('none');

  const startScan = async () => {
  setIsScanning(true);
  setScanResult('none');

  // Attendre un court moment que la caméra détecte
  setTimeout(async () => {
    try {
      const response = await fetch("http://localhost:5000/scan-status");
      const data = await response.json();

      if (data.status === "success") {
        setScanResult('success');
      } else {
        setScanResult('failed');
      }
    } catch (error) {
      console.error("Erreur de scan:", error);
      setScanResult('failed');
    }

    setIsScanning(false);
  }, 3000); // 3 secondes pour laisser le temps à la détection
};

  return (
    <section id="facial" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Reconnaissance Faciale
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologie biométrique avancée pour un accès instantané et sécurisé
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Scanner Interface */}
          <Card className="shadow-card-elevated border-border/50">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Camera className="h-6 w-6 text-primary" />
                Scanner Facial
              </CardTitle>
              <CardDescription>
                Placez votre visage dans le cadre pour commencer le scan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Camera Preview */}
              <div className="relative aspect-square max-w-sm mx-auto">
                <div className="w-full h-full bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center overflow-hidden relative">
                  {/* Scanning overlay */}
                  <img
        src="http://localhost:5000/video"
        alt="Camera Stream"
        className="object-cover w-full h-full"
      />
                  {isScanning && (
                    <img
    src="http://localhost:5000/video"
    alt="Stream"
    className="object-cover w-full h-full"
  />
                    
                  )}
                  
                  {/* Camera icon or status */}
                  <div className="text-center">
                    {scanResult === 'none' && !isScanning && (
                      <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    )}
                    {isScanning && (
                      <Scan className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse-glow" />
                    )}
                    {scanResult === 'success' && (
                      <Check className="h-16 w-16 text-success mx-auto mb-4" />
                    )}
                    {scanResult === 'failed' && (
                      <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
                    )}
                    
                    <p className="text-sm text-muted-foreground">
                      {isScanning && "Scan en cours..."}
                      {scanResult === 'success' && "Authentification réussie"}
                      {scanResult === 'failed' && "Échec de l'authentification"}
                      {scanResult === 'none' && !isScanning && "Prêt pour le scan"}
                    </p>
                  </div>
                </div>
                
                {/* Corner brackets */}
                <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-primary" />
                <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-primary" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-primary" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-primary" />
              </div>

              {/* Action Button */}
              <Button 
                onClick={startScan}
                disabled={isScanning}
                variant={scanResult === 'success' ? 'secure' : 'scan'}
                size="lg"
                className="w-full"
              >
                {isScanning ? (
                  <>
                    <Scan className="h-5 w-5 mr-2 animate-spin" />
                    Scan en cours...
                  </>
                ) : scanResult === 'success' ? (
                  <>
                    <Check className="h-5 w-5 mr-2" />
                    Authentifié
                  </>
                ) : (
                  <>
                    <Scan className="h-5 w-5 mr-2" />
                    Démarrer le Scan
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Reconnaissance Ultra-Rapide
                </h3>
                <p className="text-muted-foreground">
                  Authentification en moins de 0.5 seconde avec une précision de 99.9%
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-accent/10">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Sécurité Renforcée
                </h3>
                <p className="text-muted-foreground">
                  Protection anti-usurpation avec détection de liveness avancée
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-success/10">
                <Camera className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Adaptabilité Intelligente
                </h3>
                <p className="text-muted-foreground">
                  Fonctionne dans diverses conditions d'éclairage et d'angle
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacialRecognition;