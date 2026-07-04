import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { LucideIcon } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  feature: { icon: LucideIcon; title: string; description: string; detail: string } | null;
}

const FeatureModal = ({ open, onClose, feature }: Props) => {
  if (!feature) return null;
  const Icon = feature.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-border max-w-md">
        <DialogHeader>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-4">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <DialogTitle className="font-display text-xl text-foreground">{feature.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground leading-relaxed mt-3">
            {feature.detail}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default FeatureModal;
