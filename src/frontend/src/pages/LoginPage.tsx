import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { FolderOpen, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function LoginPage() {
  const { login, isAuthenticated, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  const isLoading = isInitializing || isLoggingIn;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-56 h-56 bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm relative"
      >
        <Card className="bg-card border border-border shadow-elevated rounded-2xl p-8">
          {/* Brand */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-soft mb-4">
              <FolderOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
              DriveNest
            </h1>
            <p className="text-muted-foreground text-sm mt-1 text-center">
              Sign in to access your personal cloud storage
            </p>
          </div>

          {/* Internet Identity Login */}
          <Button
            data-ocid="login.submit_button"
            size="lg"
            className="w-full gap-2 shadow-soft"
            onClick={login}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isInitializing ? "Loading…" : "Connecting…"}
              </>
            ) : (
              <>Sign in with Internet Identity</>
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-5 leading-relaxed">
            Internet Identity is a secure, passwordless authentication system.{" "}
            <a
              href="https://identity.ic0.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Learn more
            </a>
          </p>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-5">
          Don't have an account?{" "}
          <button
            type="button"
            data-ocid="login.create_account_link"
            className="text-primary hover:underline font-medium"
            onClick={login}
          >
            Create one with Internet Identity
          </button>
        </p>
      </motion.div>
    </div>
  );
}
