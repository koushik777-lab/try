import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import AuthModal from "@/components/modals/auth-modal";

export default function Register() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Join Shiva Sadhana</h1>
        <p className="text-muted-foreground mb-8">Begin your spiritual journey with us</p>
        <AuthModal 
          isOpen={true} 
          onClose={() => setLocation("/")}
          mode="register"
          onModeChange={() => setLocation("/login")}
        />
      </div>
    </div>
  );
}
