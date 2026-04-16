import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: number;
  detail: string;
  tone?: "good" | "warn" | "neutral";
};

export function MetricCard({ label, value, detail, tone = "neutral" }: MetricCardProps) {
  const Icon = tone === "warn" ? ArrowDownRight : ArrowUpRight;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{label}</CardTitle>
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-md border",
              tone === "good" && "border-secondary/25 bg-secondary/15 text-secondary",
              tone === "warn" && "border-destructive/25 bg-destructive/15 text-destructive",
              tone === "neutral" && "border-primary/25 bg-primary/15 text-primary"
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-semibold tracking-tight">{value}</div>
        <Progress value={value} className="mt-4" />
        <p className="mt-4 min-h-12 text-sm leading-6 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
