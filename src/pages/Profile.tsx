import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const Profile = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      navigate("/auth");
      return;
    }

    setName(currentUser.name || "");
    setContact(currentUser.contact || "");
    setDateOfBirth(currentUser.dateOfBirth || "");
    setEmail(currentUser.email || "");
  }, [navigate]);

  const handleSave = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      name,
      contact,
      dateOfBirth,
    };

    // Update in users array
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updatedUsers = users.map((u: any) =>
      u.email === currentUser.email ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    toast({ title: "Profile updated successfully!" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-primary mb-8">Profile Information</h1>

        <Card className="p-12 bg-card rounded-3xl border-0 shadow-lg">
          <div className="space-y-6">
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name: John Cena"
              className="bg-card border-2 border-border rounded-full px-6 py-7 text-lg text-primary placeholder:text-primary/60"
            />

            <Input
              id="contact"
              type="tel"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Contact: +60123459876"
              className="bg-card border-2 border-border rounded-full px-6 py-7 text-lg text-primary placeholder:text-primary/60"
            />

            <Input
              id="dateOfBirth"
              type="text"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              placeholder="Date of Birth: 01/01/2000"
              className="bg-card border-2 border-border rounded-full px-6 py-7 text-lg text-primary placeholder:text-primary/60"
            />

            <div className="flex justify-center pt-6">
              <Button
                onClick={handleSave}
                className="bg-secondary hover:bg-secondary/80 text-primary px-16 py-6 rounded-full text-lg font-semibold"
              >
                Save
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
