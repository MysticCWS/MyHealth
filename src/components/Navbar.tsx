import { Link, useLocation, useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/auth");
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/health-info", label: "Health Info" },
    { path: "/book-appointment", label: "Book Appointment" },
    { path: "/appointment-history", label: "Appointment History" },
  ];

  return (
    <nav className="bg-transparent px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-lg font-semibold transition-colors ${
                location.pathname === item.path
                  ? "text-primary"
                  : "text-primary/70 hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/profile")}
            className="rounded-full hover:bg-white/20 text-primary"
          >
            <User className="h-6 w-6" />
          </Button>
          <Button 
            onClick={handleLogout} 
            className="bg-secondary hover:bg-secondary/80 text-primary rounded-full px-6 font-semibold"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
