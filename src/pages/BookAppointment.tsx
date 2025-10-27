import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const doctors = [
  { id: 1, name: "Dr. Tan Chee Keong", specialization: "Cardiology", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop" },
  { id: 2, name: "Dr. Lim Ah Kao", specialization: "Radiology", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop" },
  { id: 3, name: "Dr. Bangla", specialization: "Orthopedics", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop" },
];

const BookAppointment = () => {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [appointmentType, setAppointmentType] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      navigate("/auth");
    }
  }, [navigate]);

  const handleBook = () => {
    if (!selectedDoctor || !date || !time || !appointmentType) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    const appointments = JSON.parse(
      localStorage.getItem(`appointments_${currentUser.email}`) || "[]"
    );

    const newAppointment = {
      id: Date.now(),
      doctor: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      date,
      time,
      appointmentType,
      notes,
    };

    appointments.push(newAppointment);
    localStorage.setItem(
      `appointments_${currentUser.email}`,
      JSON.stringify(appointments)
    );

    toast({ title: "Appointment booked successfully!" });
    navigate("/appointment-history");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-primary mb-12">
          Book Appointment
        </h1>

        {!selectedDoctor ? (
          <>
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Select Doctor
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  onClick={() => setSelectedDoctor(doctor)}
                  className="p-6 bg-card hover:bg-secondary/30 cursor-pointer transition-all hover:scale-105 border-2 border-border"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-muted-foreground">{doctor.specialization}</p>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <Card className="p-8 bg-card/80 border-2 border-border max-w-3xl mx-auto">
            <div className="space-y-6">
              <div>
                <Label className="text-primary text-lg mb-2 block">
                  Doctor: {selectedDoctor.name}
                </Label>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="date" className="text-primary">
                    Date:
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-input border-border mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="text-primary">
                    Time:
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-input border-border mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="appointmentType" className="text-primary">
                  Appointment Type:
                </Label>
                <Input
                  id="appointmentType"
                  type="text"
                  placeholder="Consultation"
                  value={appointmentType}
                  onChange={(e) => setAppointmentType(e.target.value)}
                  className="bg-input border-border mt-2"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-primary">
                  Notes:
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional notes for the doctor..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-input border-border mt-2"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => setSelectedDoctor(null)}
                  variant="secondary"
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleBook}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Book
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
