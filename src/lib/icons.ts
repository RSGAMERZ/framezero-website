import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

export const getIcon = (name: string | null | undefined): LucideIcon => {
  if (!name) return Icons.Sparkles;
  const Icon = (Icons as any)[name];
  return (Icon as LucideIcon) ?? Icons.Sparkles;
};
