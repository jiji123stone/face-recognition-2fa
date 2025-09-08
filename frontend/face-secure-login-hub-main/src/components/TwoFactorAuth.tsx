import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Shield, Smartphone, Lock, Mail, Key } from "lucide-react";

const TwoFactorAuth = () => {
  const [step, setStep] = useState<"setup" | "verify">("setup");
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [method, setMethod] = useState<"sms" | "email" | "app">("email");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const methods = [
    {
      id: "app" as const,
      name: "Application Authenticator",
      icon: Smartphone,
      description: "Google Authenticator, Authy, etc.",
    },
    {
      id: "sms" as const,
      name: "SMS",
      icon: Lock,
      description: "Code par message texte",
    },
    {
      id: "email" as const,
      name: "Email",
      icon: Mail,
      description: "Code par courrier électronique",
    },
  ];

  // Envoi demande OTP
  const handleRequestCode = async () => {
    if (!email) {
      setError("Veuillez saisir votre email.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:5000/api/request-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, method }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la requête.");

      setStep("verify");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Vérification OTP
  const handleVerifyCode = async () => {
    const enteredCode = code.join("");
    if (enteredCode.length < 6) {
      setError("Veuillez saisir le code complet.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:5000/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: enteredCode }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Code invalide.");

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="2fa" className="py-20">
      <div className="container mx-auto px-4">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Authentification à Deux Facteurs
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Renforcez votre sécurité avec une couche d'authentification supplémentaire
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bloc principal */}
          <Card className="shadow-card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-6 w-6 text-primary" />
                {step === "setup" ? "Configuration 2FA" : "Vérification"}
              </CardTitle>
              <CardDescription>
                {step === "setup"
                  ? "Choisissez une méthode d'authentification et saisissez votre email"
                  : "Saisissez le code reçu"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {step === "setup" ? (
                <>
                  {/* Champ email */}
                  <input
                    type="email"
                    placeholder="Votre email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 border rounded text-blue-600"
                    required
                  />

                  {/* Choix de méthode */}
                  <div className="space-y-3 mt-4">
                    {methods.map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          onClick={() => setMethod(m.id)}
                          className={`w-full p-4 rounded-lg border-2 transition-all ${
                            method === m.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              className={`h-5 w-5 ${
                                method === m.id
                                  ? "text-primary"
                                  : "text-muted-foreground"
                              }`}
                            />
                            <div className="text-left">
                              <div className="font-medium text-foreground">{m.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {m.description}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    variant="secure"
                    size="lg"
                    className="w-full mt-4"
                    onClick={handleRequestCode}
                    disabled={loading}
                  >
                    {loading ? "Envoi en cours..." : "Recevoir le Code"}
                  </Button>
                </>
              ) : (
                <>
                  {/* Champ OTP */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-foreground">
                      Code de vérification
                    </label>
                    <div className="flex gap-2">
                      {code.map((val, i) => (
                        <Input
                          key={i}
                          type="text"
                          maxLength={1}
                          className="w-12 h-12 text-center text-lg font-mono"
                          value={val}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (!/^\d?$/.test(value)) return;

                            const updated = [...code];
                            updated[i] = value;
                            setCode(updated);

                            // Focus auto vers le champ suivant
                            if (value && i < code.length - 1) {
                              const next = document.querySelectorAll<HTMLInputElement>(
                                "input[type=text]"
                              )[i + 1];
                              next?.focus();
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="secure"
                    size="lg"
                    className="w-full"
                    onClick={handleVerifyCode}
                    disabled={loading}
                  >
                    {loading ? (
                      "Vérification..."
                    ) : (
                      <>
                        <Shield className="h-5 w-5 mr-2" /> Vérifier
                      </>
                    )}
                  </Button>
                </>
              )}

              {/* Messages */}
              {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
              {success && (
                <p className="text-sm text-green-600 mt-2">
                  ✔️ Code vérifié avec succès !
                </p>
              )}
            </CardContent>
          </Card>

          {/* Features */}
          <div className="space-y-6">
            <Card className="border-accent/20 bg-accent/5">
              <CardHeader>
                <CardTitle className="text-accent">Sécurité Maximale</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    Protection contre les attaques par force brute
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    Codes temporaires renouvelés toutes les 30 secondes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    Chiffrement end-to-end des communications
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Méthodes Supportées</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {methods.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div
                      key={m.id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <Icon className="h-8 w-8 text-primary" />
                      <div>
                        <div className="font-medium">{m.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {m.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TwoFactorAuth;
