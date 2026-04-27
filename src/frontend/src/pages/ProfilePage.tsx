import { Layout } from "@/components/Layout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  useProfile,
  useSaveProfile,
  useStorageSummary,
} from "@/hooks/use-storage";
import {
  Check,
  Copy,
  HardDrive,
  Images,
  Loader2,
  LogOut,
  Save,
  Shield,
  User,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatBytes(bytes: bigint): string {
  const n = Number(bytes);
  if (n === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(n) / Math.log(1024));
  return `${(n / 1024 ** i).toFixed(1)} ${units[i]}`;
}

const STORAGE_LIMIT_BYTES = 1_073_741_824n; // 1 GB

function storagePercent(used: bigint): number {
  const pct = (Number(used) / Number(STORAGE_LIMIT_BYTES)) * 100;
  return Math.min(pct, 100);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      data-ocid="profile.copy_principal_button"
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className="h-8 w-8 p-0 shrink-0 text-muted-foreground hover:text-foreground transition-colors"
      aria-label="Copy Principal ID"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-accent" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </Button>
  );
}

function StorageStat({
  icon,
  label,
  value,
  isLoading,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  isLoading: boolean;
}) {
  return (
    <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg">
      <div className="p-2 bg-primary/10 rounded-md text-primary">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        {isLoading ? (
          <Skeleton className="h-4 w-12 mt-0.5" />
        ) : (
          <p className="text-sm font-semibold text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { principalId, logout } = useAuth();
  const { data: profile, isLoading: profileLoading, isFetched } = useProfile();
  const { data: storage, isLoading: storageLoading } = useStorageSummary();
  const saveProfile = useSaveProfile();

  const [displayName, setDisplayName] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (isFetched && profile) {
      setDisplayName(profile.displayName);
    }
  }, [isFetched, profile]);

  const initials =
    displayName
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const truncatedPrincipal = principalId
    ? `${principalId.slice(0, 10)}...${principalId.slice(-6)}`
    : "—";

  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({ displayName: displayName.trim() });
      toast.success("Profile saved successfully");
      setDirty(false);
    } catch {
      toast.error("Failed to save profile");
    }
  };

  const handleCancel = () => {
    setDisplayName(profile?.displayName ?? "");
    setDirty(false);
  };

  const usedBytes = storage?.totalSize ?? 0n;
  const pct = storagePercent(usedBytes);

  return (
    <Layout
      headerContent={
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-foreground">Profile</span>
        </div>
      }
    >
      <div className="max-w-2xl mx-auto space-y-6 pb-10">
        {/* Page heading */}
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
            Your Profile
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your display name, review storage usage, and account details.
          </p>
        </div>

        {/* ── Profile header card ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="bg-card border border-border shadow-soft overflow-hidden">
            {/* Gradient banner */}
            <div className="h-20 gradient-primary opacity-80" />

            <CardContent className="pt-0 px-6 pb-6">
              {/* Avatar overlapping the banner */}
              <div className="-mt-10 mb-4 flex items-end gap-4">
                <Avatar className="w-20 h-20 border-4 border-card shadow-elevated">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-display font-bold">
                    {profileLoading ? "…" : initials}
                  </AvatarFallback>
                </Avatar>
                <div className="pb-1">
                  {profileLoading ? (
                    <>
                      <Skeleton className="h-6 w-36 mb-1" />
                      <Skeleton className="h-4 w-28" />
                    </>
                  ) : (
                    <>
                      <p className="font-display font-semibold text-lg text-foreground leading-tight">
                        {displayName || "Anonymous User"}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {truncatedPrincipal}
                      </p>
                    </>
                  )}
                </div>
                <div className="ml-auto pb-1">
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Shield className="w-3 h-3" />
                    Internet Identity
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Edit display name ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
        >
          <Card className="bg-card border border-border shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Display Name
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="display-name" className="text-sm">
                  Name shown on your profile
                </Label>
                <Input
                  data-ocid="profile.display_name.input"
                  id="display-name"
                  placeholder="Your full name"
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    setDirty(true);
                  }}
                  disabled={profileLoading}
                  className="max-w-sm"
                />
              </div>

              {dirty && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center gap-2"
                >
                  <Button
                    data-ocid="profile.save_button"
                    onClick={handleSave}
                    disabled={!displayName.trim() || saveProfile.isPending}
                    size="sm"
                    className="gap-2"
                  >
                    {saveProfile.isPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Saving…
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                  <Button
                    data-ocid="profile.cancel_button"
                    variant="ghost"
                    size="sm"
                    onClick={handleCancel}
                    disabled={saveProfile.isPending}
                    className="gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Storage overview ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.14 }}
        >
          <Card className="bg-card border border-border shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-primary" />
                Storage Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  {storageLoading ? (
                    <>
                      <Skeleton
                        className="h-4 w-20"
                        data-ocid="profile.storage.loading_state"
                      />
                      <Skeleton className="h-4 w-16" />
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-foreground">
                        {formatBytes(usedBytes)} used
                      </span>
                      <span className="text-muted-foreground">
                        of {formatBytes(STORAGE_LIMIT_BYTES)}
                      </span>
                    </>
                  )}
                </div>
                <Progress
                  data-ocid="profile.storage_progress"
                  value={storageLoading ? 0 : pct}
                  className="h-2.5"
                />
                {!storageLoading && (
                  <p className="text-xs text-muted-foreground">
                    {pct.toFixed(1)}% of storage used
                  </p>
                )}
              </div>

              <Separator />

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-3">
                <StorageStat
                  icon={<HardDrive className="w-4 h-4" />}
                  label="Total Size"
                  value={formatBytes(usedBytes)}
                  isLoading={storageLoading}
                />
                <StorageStat
                  icon={
                    <span className="w-4 h-4 flex items-center justify-center text-xs font-bold">
                      📁
                    </span>
                  }
                  label="Folders"
                  value={String(storage?.totalFolders ?? 0n)}
                  isLoading={storageLoading}
                />
                <StorageStat
                  icon={<Images className="w-4 h-4" />}
                  label="Images"
                  value={String(storage?.totalImages ?? 0n)}
                  isLoading={storageLoading}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Account details ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <Card className="bg-card border border-border shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Account Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Full principal ID */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Principal ID
                </Label>
                <div className="flex items-start gap-2">
                  <code
                    data-ocid="profile.principal_id"
                    className="flex-1 text-xs bg-muted/50 border border-border rounded-lg px-3 py-2.5 font-mono text-foreground break-all leading-relaxed"
                  >
                    {principalId ?? "Not available"}
                  </code>
                  {principalId && <CopyButton value={principalId} />}
                </div>
              </div>

              <Separator />

              {/* Account created */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    Account Type
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    Internet Identity
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    Member Since
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {new Date().toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Logout ───────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.26 }}
        >
          <Card className="bg-card border border-destructive/30 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">
                    Sign Out
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    You will be logged out of your DriveNest account on this
                    device.
                  </p>
                </div>
                <Button
                  data-ocid="profile.logout_button"
                  variant="outline"
                  onClick={logout}
                  className="shrink-0 gap-2 border-destructive/60 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
