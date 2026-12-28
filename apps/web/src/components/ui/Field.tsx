import type { ComponentProps } from "react";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { cn } from "@/lib/utils";

type FieldProps = {
  name: string;
  label: string;
  help?: string;
  error?: string;
} & (
  | ({ multiline: true } & Omit<ComponentProps<"textarea">, "name">)
  | ({ multiline?: false } & Omit<ComponentProps<"input">, "name">)
);

export function Field({ label, help, error, multiline, className, ...props }: FieldProps) {
  const id = props.id ?? props.name;
  const described = [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ");
  const control = {
    ...props,
    id,
    "aria-describedby": described || undefined,
    "aria-invalid": error ? true : undefined,
    className: cn(
      "w-full rounded-none border border-quiet bg-ground px-3.5 placeholder:text-quiet",
      multiline ? "min-h-[120px] resize-y py-3" : "min-h-[52px]",
      error && "border-ink shadow-[inset_5px_0_0_var(--color-red)]",
      className,
    ),
  };

  return (
    <div className="grid gap-[7px]">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...(control as ComponentProps<"textarea">)} />
      ) : (
        <input {...(control as ComponentProps<"input">)} />
      )}
      {help && (
        <p id={`${id}-help`} className="text-[15px] text-quiet">
          {help}
        </p>
      )}
      {error && (
        <p id={`${id}-error`}>
          <NeedsPerson>{error}</NeedsPerson>
        </p>
      )}
    </div>
  );
}
