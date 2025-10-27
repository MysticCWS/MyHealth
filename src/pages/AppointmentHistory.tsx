import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const AppointmentHistory = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      navigate("/auth");
      return;
    }

    const userAppointments = JSON.parse(
      localStorage.getItem(`appointments_${currentUser.email}`) || "[]"
    );
    setAppointments(userAppointments);
  }, [navigate]);

  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId === null) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    const updatedAppointments = appointments.filter((apt) => apt.id !== deleteId);
    
    localStorage.setItem(
      `appointments_${currentUser.email}`,
      JSON.stringify(updatedAppointments)
    );
    
    setAppointments(updatedAppointments);
    setDeleteId(null);
    toast({ title: "Appointment deleted successfully" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-primary mb-8">
          Appointment History
        </h1>

        {appointments.length === 0 ? (
          <Card className="p-12 text-center bg-card rounded-3xl border-0 shadow-lg">
            <p className="text-xl text-primary/70">
              No appointments yet. Book your first appointment!
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <Card
                key={appointment.id}
                className="p-8 bg-card rounded-3xl border-0 shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-1">
                    <p className="text-primary text-lg">
                      <span className="font-semibold">Doctor:</span> {appointment.doctor}
                    </p>
                    <p className="text-primary text-lg">
                      <span className="font-semibold">Date:</span> {appointment.date}
                    </p>
                    <p className="text-primary text-lg">
                      <span className="font-semibold">Appointment Type:</span> {appointment.appointmentType}
                    </p>
                    <p className="text-primary text-lg">
                      <span className="font-semibold">Notes:</span> {appointment.notes || ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-8">
                    <p className="text-primary text-lg font-semibold">
                      Time: {appointment.time}
                    </p>
                    <Button
                      onClick={() => handleDelete(appointment.id)}
                      variant="ghost"
                      size="icon"
                      className="hover:bg-transparent"
                    >
                      <Trash2 className="h-6 w-6 text-foreground" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-card rounded-3xl border-0 shadow-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-primary text-2xl font-bold">
              Delete Appointment
            </AlertDialogTitle>
            <AlertDialogDescription className="text-primary/70 text-lg">
              Are you sure want to delete the selected appointment?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-secondary hover:bg-secondary/80 text-primary rounded-full px-8">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/90 text-white rounded-full px-8"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AppointmentHistory;
