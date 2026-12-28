// The red square: a person decides this, or a form field needs fixing. Never decoration.
export function NeedsPerson({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-2.5 font-medium before:size-[11px] before:flex-none before:border before:border-ink before:bg-red">
      {children}
    </span>
  );
}
