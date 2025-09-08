import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FacialRecognition from "@/components/FacialRecognition";
import TwoFactorAuth from "@/components/TwoFactorAuth";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FacialRecognition />
      <TwoFactorAuth />
    </div>
  );
};

export default Index;
