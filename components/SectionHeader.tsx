"use client";

import { cn } from "@/lib/utils";
import { PromptLine } from "@/components/PromptLine";
import { ScrambleText } from "@/components/ScrambleText";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  className?: string;
  command?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  index,
  className,
  command,
}: SectionHeaderProps) {
  const cmd = command ?? `cat ${eyebrow.toLowerCase().replace(/\s+/g, "-")}.md`;

  return (
    <header className={cn("section-heading", className)}>
      <div className="section-eyebrow">
        {index ? <span>{index}</span> : null}
        <PromptLine command={cmd} />
      </div>
      <ScrambleText
        text={title.replace(/\n/g, " ")}
        as="h2"
      />
      {description ? <p className="section-description">{description}</p> : null}
    </header>
  );
}
