import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const HealthInfo = () => {
  const navigate = useNavigate();
  const [medicalHistory, setMedicalHistory] = useState("");
  const [medications, setMedications] = useState("");
  const [allergies, setAllergies] = useState("");
  const [immunisations, setImmunisations] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      navigate("/auth");
      return;
    }

    const healthInfo = JSON.parse(
      localStorage.getItem(`healthInfo_${currentUser.email}`) || "null"
    );

    if (healthInfo) {
      setMedicalHistory(healthInfo.medicalHistory || "");
      setMedications(healthInfo.medications || "");
      setAllergies(healthInfo.allergies || "");
      setImmunisations(healthInfo.immunisations || "");
    }
  }, [navigate]);

  const handleSave = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) return;

    const healthInfo = {
      medicalHistory,
      medications,
      allergies,
      immunisations,
    };

    localStorage.setItem(
      `healthInfo_${currentUser.email}`,
      JSON.stringify(healthInfo)
    );

    toast({ title: "Health information saved successfully!" });
  };

  const sections = [
    {
      title: "Medical History",
      value: medicalHistory,
      setValue: setMedicalHistory,
      placeholder: "Asthma",
    },
    {
      title: "Medications",
      value: medications,
      setValue: setMedications,
      placeholder: "Asthma Inhaler",
    },
    {
      title: "Allergies",
      value: allergies,
      setValue: setAllergies,
      placeholder: "Seafood",
    },
    {
      title: "Immunisation",
      value: immunisations,
      setValue: setImmunisations,
      placeholder: "Covid-19 Vaccine",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-primary mb-8">Health Info</h1>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {sections.map((section) => (
            <Card
              key={section.title}
              className="p-8 bg-card rounded-3xl border-0 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-primary mb-4">
                {section.title}
              </h2>
              <Textarea
                value={section.value}
                onChange={(e) => section.setValue(e.target.value)}
                placeholder={section.placeholder}
                className="min-h-[120px] bg-card border-2 border-border rounded-2xl text-primary placeholder:text-primary/60 resize-none"
              />
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            onClick={handleSave}
            className="bg-secondary hover:bg-secondary/80 text-primary px-16 py-6 text-lg font-semibold rounded-full"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HealthInfo;
