import { cn } from "@/lib/utils";

interface SectionShellProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionShell({ id, className, children }: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-24",
        className
      )}
    >
      {children}
    </section>
  );
}
