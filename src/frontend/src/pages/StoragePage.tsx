import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useStorageSummary } from "@/hooks/use-storage";
import { Database, Folder, HardDrive, Image } from "lucide-react";
import { motion } from "motion/react";

const QUOTA = 10 * 1024 * 1024 * 1024;

function formatBytes(n: bigint | number): string {
  const v = typeof n === "bigint" ? Number(n) : n;
  if (v === 0) return "0 B";
  if (v < 1024 * 1024) return `${(v / 1024).toFixed(1)} KB`;
  if (v < 1024 * 1024 * 1024) return `${(v / (1024 * 1024)).toFixed(1)} MB`;
  return `${(v / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export default function StoragePage() {
  const { data: summary, isLoading } = useStorageSummary();
  const totalSize = Number(summary?.totalSize ?? 0n);
  const usedPct = Math.min((totalSize / QUOTA) * 100, 100);

  const stats = [
    {
      label: "Folders",
      value: summary ? Number(summary.totalFolders) : null,
      icon: Folder,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Images",
      value: summary ? Number(summary.totalImages) : null,
      icon: Image,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Used Space",
      value: summary ? formatBytes(summary.totalSize) : null,
      icon: Database,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Free Space",
      value: summary ? formatBytes(QUOTA - totalSize) : null,
      icon: HardDrive,
      color: "text-accent",
      bg: "bg-accent/10",
    },
  ];

  return (
    <Layout
      headerContent={
        <div className="flex items-center gap-2 text-sm">
          <Database className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-foreground">Storage</span>
        </div>
      }
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
            Storage Overview
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track your file usage and available space.
          </p>
        </div>

        {/* Main usage bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="bg-card border border-border rounded-xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-foreground">
                    Cloud Storage
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Your personal DriveNest storage
                  </p>
                </div>
              </div>
              {isLoading ? (
                <Skeleton className="h-6 w-28" />
              ) : (
                <Badge variant="secondary" className="font-mono text-sm">
                  {formatBytes(totalSize)} / 10 GB
                </Badge>
              )}
            </div>
            {isLoading ? (
              <Skeleton className="h-3 w-full rounded-full" />
            ) : (
              <Progress
                data-ocid="storage.usage_progress"
                value={usedPct}
                className="h-3 rounded-full"
              />
            )}
            <p className="text-xs text-muted-foreground mt-2">
              {usedPct.toFixed(1)}% used · {(100 - usedPct).toFixed(1)}% free
            </p>
          </Card>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.3 }}
            >
              <Card className="bg-card border border-border rounded-xl p-5 shadow-soft flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center shrink-0`}
                >
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {s.label}
                  </p>
                  {s.value === null ? (
                    <Skeleton className="h-6 w-16" />
                  ) : (
                    <p className="font-display font-bold text-xl text-foreground">
                      {s.value}
                    </p>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Storage tips */}
        <Card className="bg-muted/30 border border-border rounded-xl p-5">
          <h2 className="font-display font-semibold text-sm text-foreground mb-3">
            Storage Tips
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Compress large images before uploading to save space.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Delete unused folders and images regularly.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Use descriptive folder names for easier navigation.
            </li>
          </ul>
        </Card>
      </div>
    </Layout>
  );
}
