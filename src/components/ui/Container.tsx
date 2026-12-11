import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
}

export function Container({
  children,
  className,
  id,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14", className)}
    >
      {children}
    </Tag>
  );
}
