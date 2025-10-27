import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";

const Home = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [healthSummary, setHealthSummary] = useState<any>(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      navigate("/auth");
      return;
    }
    setUserName(currentUser.name);

    const healthInfo = JSON.parse(
      localStorage.getItem(`healthInfo_${currentUser.email}`) || "null"
    );
    setHealthSummary(healthInfo);
  }, [navigate]);

  const quickLinks = [
    {
      title: "Health Info",
      description: healthSummary
        ? "View or edit your health records"
        : "Edit or view your health records",
      path: "/health-info",
    },
    {
      title: "Book for Consultation",
      description: "Need to speak to an expert? Consult a doctor",
      path: "/book-appointment",
    },
    {
      title: "Your Appointments",
      description: "View your appointment records",
      path: "/appointment-history",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="relative overflow-hidden">
        {/* Decorative medical icons */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-20 text-6xl">💊</div>
          <div className="absolute top-40 left-10 text-5xl">🧬</div>
          <div className="absolute bottom-20 right-40 text-7xl">💙</div>
          <div className="absolute top-20 right-10 text-6xl">🩺</div>
          <div className="absolute bottom-40 left-20 text-5xl">💉</div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <h1 className="text-4xl font-bold text-primary mb-12">
            Welcome back, {userName}!
          </h1>

          <div className="grid md:grid-cols-3 gap-6">
            {quickLinks.map((link) => (
              <Card
                key={link.title}
                onClick={() => navigate(link.path)}
                className="p-8 bg-secondary/50 hover:bg-secondary/70 cursor-pointer transition-all hover:scale-105 border-2 border-border"
              >
                <h2 className="text-2xl font-bold text-primary mb-4">
                  {link.title}
                </h2>
                <p className="text-muted-foreground">{link.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
