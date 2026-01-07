import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  index?: number;
}

export const StatsCard = ({ title, value, change, changeType, icon: Icon, index = 0 }: StatsCardProps) => {
  return (
    <div 
      className="stat-card animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <span className={cn(
          "text-xs font-medium px-2 py-1 rounded-full",
          changeType === "positive" && "bg-success/20 text-success",
          changeType === "negative" && "bg-destructive/20 text-destructive",
          changeType === "neutral" && "bg-muted text-muted-foreground"
        )}>
          {change}
        </span>
      </div>
      <h3 className="text-3xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
};
