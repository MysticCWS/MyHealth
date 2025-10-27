import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        toast({ title: "Welcome back!" });
        navigate("/");
      } else {
        toast({
          title: "Invalid credentials",
          description: "Please check your email and password",
          variant: "destructive",
        });
      }
    } else {
      if (password !== confirmPassword) {
        toast({
          title: "Passwords don't match",
          variant: "destructive",
        });
        return;
      }

      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (users.find((u: any) => u.email === email)) {
        toast({
          title: "Email already exists",
          variant: "destructive",
        });
        return;
      }

      const newUser = {
        email,
        password,
        name,
        contact,
        dateOfBirth: "",
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      toast({ title: "Account created successfully!" });
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative medical icons */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 right-20 text-6xl">💊</div>
        <div className="absolute top-20 left-10 text-5xl">🧬</div>
        <div className="absolute bottom-20 right-40 text-7xl">💙</div>
        <div className="absolute top-40 right-10 text-6xl">🩺</div>
        <div className="absolute bottom-40 left-20 text-5xl">💉</div>
      </div>

      <Card className="w-full max-w-md p-8 bg-card/90 backdrop-blur-sm border-2 border-border">
        <h1 className="text-3xl font-bold text-primary mb-6">
          {isLogin ? "Login" : "SignUp"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-primary">Email:</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-input border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-primary">Password:</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-input border-border"
            />
          </div>

          {!isLogin && (
            <>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-primary">
                  Retype Password:
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-primary">Name:</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact" className="text-primary">Contact:</Label>
                <Input
                  id="contact"
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                  className="bg-input border-border"
                />
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
              {isLogin ? "Login" : "SignUp"}
            </Button>
            <Button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              variant="secondary"
              className="flex-1"
            >
              {isLogin ? "Create Account" : "Back to Login"}
            </Button>
          </div>

          {isLogin && (
            <p className="text-center text-sm text-primary/70 mt-4">
              Forgot Password? Reset here
            </p>
          )}
        </form>
      </Card>
    </div>
  );
};

export default Auth;
