import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TerminalWindowProps = {
  title?: string;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
};

export function TerminalWindow({ title = "terminal", children, className, noPadding }: TerminalWindowProps) {
  return (
    <div className={cn("terminal-window", className)}>
      <div className="terminal-titlebar">
        <div className="terminal-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="terminal-title">{title}</span>
      </div>
      <div className={cn("terminal-body", noPadding && "terminal-body--no-pad")}>
        {children}
      </div>
    </div>
  );
}
