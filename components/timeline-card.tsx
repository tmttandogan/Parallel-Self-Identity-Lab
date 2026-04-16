import Link from "next/link";
import { ArrowRight, Split } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/lib/simulation";

export function TimelineCard({ timeline, rank }: { timeline: Timeline; rank?: number }) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/25">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="leading-snug group-hover:text-primary">
              {rank ? `#${rank} ` : ""}
              {timeline.option}
            </CardTitle>
            <p className="mt-2 text-sm text-muted-foreground">{timeline.identity}</p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/15 text-primary">
            <Split className="h-5 w-5" />
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-md border border-white/10 bg-background/55 p-3">
            <div className="text-xl font-semibold">{timeline.fulfillmentScore}</div>
            <div className="text-xs text-muted-foreground">Fulfillment</div>
          </div>
          <div className="rounded-md border border-white/10 bg-background/55 p-3">
            <div className="text-xl font-semibold">{timeline.regretScore}</div>
            <div className="text-xs text-muted-foreground">Regret</div>
          </div>
          <div className="rounded-md border border-white/10 bg-background/55 p-3">
            <div className="text-xl font-semibold">{timeline.upsidePotential}</div>
            <div className="text-xs text-muted-foreground">Upside</div>
          </div>
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {timeline.narrative}
        </p>
        <Button asChild variant="ghost" className="mt-4 w-full justify-between">
          <Link href={`/timeline/${timeline.id}`}>
            Explore timeline
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
