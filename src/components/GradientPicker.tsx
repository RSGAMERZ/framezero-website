import { GRADIENT_PRESETS, GradientKey } from "@/lib/gradients";
import { Label } from "@/components/ui/label";

interface Props {
  value: string;
  onChange: (k: GradientKey) => void;
  label?: string;
}

const GradientPicker = ({ value, onChange, label = "Card Gradient" }: Props) => (
  <div className="space-y-2">
    <Label>{label}</Label>
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
      {GRADIENT_PRESETS.map((g) => {
        const selected = g.key === value;
        return (
          <button
            key={g.key}
            type="button"
            onClick={() => onChange(g.key)}
            className={`h-14 rounded-lg border-2 transition-all relative overflow-hidden ${
              selected ? "border-foreground scale-[1.03]" : "border-border/40 hover:border-border"
            }`}
            style={{ background: g.css, boxShadow: selected ? g.glow : undefined }}
            title={g.label}
          >
            <span className="absolute bottom-1 left-1.5 text-[10px] font-medium text-foreground/80">
              {g.label}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);

export default GradientPicker;
