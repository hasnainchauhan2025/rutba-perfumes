import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Lock, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface AuthGuardProps {
  children: ReactNode;
  adminOnly?: boolean;
}

export default function AuthGuard({
  children,
  adminOnly = false,
}: AuthGuardProps) {
  const { isAuthenticated, isAdmin, login, isInitializing, isLoggingIn } =
    useAuth();
  const isLoading = isInitializing || isLoggingIn;

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[70vh] flex items-center justify-center px-4"
        data-ocid="auth_guard.panel"
      >
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7 text-primary" />
          </div>
          <h2 className="font-display text-2xl text-foreground mb-3">
            Sign In Required
          </h2>
          <p className="text-muted-foreground mb-8">
            Please sign in with Internet Identity to access this area.
          </p>
          <Button
            onClick={() => login()}
            className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest px-8"
            data-ocid="auth_guard.login_button"
          >
            Sign In
          </Button>
        </div>
      </motion.div>
    );
  }

  if (adminOnly && !isAdmin) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[70vh] flex items-center justify-center px-4"
        data-ocid="auth_guard.unauthorized_panel"
      >
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-7 h-7 text-destructive" />
          </div>
          <h2 className="font-display text-2xl text-foreground mb-3">
            Access Denied
          </h2>
          <p className="text-muted-foreground mb-8">
            You don't have admin privileges to access this page.
          </p>
          <Button
            onClick={() => window.history.back()}
            variant="outline"
            className="border-border hover:border-primary tracking-widest px-8"
            data-ocid="auth_guard.back_button"
          >
            Go Back
          </Button>
        </div>
      </motion.div>
    );
  }

  return <>{children}</>;
}
