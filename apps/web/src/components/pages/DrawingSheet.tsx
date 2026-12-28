import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { cn } from "@/lib/utils";
import type { Drawing } from "@/types/site";

// A project with no screenshot: its sample data as a plain ruled list, labelled as a drawing.
export function DrawingSheet({ drawing, className }: { drawing: Drawing; className?: string }) {
  return (
    <figure className={cn("flex flex-col justify-center bg-ground p-[clamp(14px,2.4vw,32px)]", className)}>
      <div className="border bg-cell">
        <p className="word border-b p-4 text-[22px]">{drawing.title}</p>
        <ol>
          {drawing.rows.map((row, i) => (
            <li key={i} className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b px-4 py-3 last:border-b-0">
              <b className="min-w-[2ch] font-medium">{row.label}</b>
              <span className="flex-1 basis-[14em]">{row.detail}</span>
              {row.status &&
                (row.needsPerson ? (
                  <NeedsPerson>{row.status}</NeedsPerson>
                ) : (
                  <span className="text-quiet">{row.status}</span>
                ))}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-[15px] text-quiet">
        {drawing.caption ?? "Drawing with sample data, not a screenshot"}
      </figcaption>
    </figure>
  );
}
