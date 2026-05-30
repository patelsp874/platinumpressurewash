import * as React from "react";
import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type FeatureCardProps = Omit<
  React.ComponentProps<typeof Card>,
  "title"
> & {
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  /**
   * Optional element rendered above the icon (e.g. a step number).
   */
  eyebrow?: React.ReactNode;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  eyebrow,
  className,
  children,
  ...rest
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        "group h-full overflow-hidden border-border/60 bg-card/60 backdrop-blur transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-royal-700/10",
        className,
      )}
      {...rest}
    >
      <CardHeader>
        {eyebrow && (
          <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </div>
        )}
        {Icon && (
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && (
          <CardDescription className="text-pretty">{description}</CardDescription>
        )}
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}
