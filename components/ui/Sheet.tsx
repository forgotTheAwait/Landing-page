import { cn } from "@/lib/utils";

/* A sheet of paper held to the page with a paperclip */
export default function Sheet({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("sheet", className)}>
      <Paperclip />
      {children}
    </div>
  );
}

export function Paperclip() {
  return (
    <svg className="paperclip" viewBox="0 0 32 90" aria-hidden="true">
      <path d="M22 24 V66 a7 7 0 0 1 -14 0 V16 a10 10 0 0 1 20 0 V70 a12 13 0 0 1 -24 0 V28" />
    </svg>
  );
}
