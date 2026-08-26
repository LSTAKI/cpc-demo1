import { Reveal } from "@/components/Reveal";

interface SectionHeadProps {
  num: string;
  label: string;
}

/** Editorial section marker, e.g. "01 / THE CLUB" */
export function SectionHead({ num, label }: SectionHeadProps) {
  return (
    <Reveal className="mb-12 flex items-center gap-4 sm:mb-16">
      <span className="font-mono text-xs tracking-[0.3em] text-primary">
        {num}
      </span>
      <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
      <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
    </Reveal>
  );
}
