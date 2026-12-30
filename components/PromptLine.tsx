type PromptLineProps = {
  path?: string;
  command?: string;
};

export function PromptLine({ path = "~", command }: PromptLineProps) {
  return (
    <div className="prompt-line">
      <span className="prompt-user">saad</span>
      <span className="prompt-at">@</span>
      <span className="prompt-host">portfolio</span>
      <span className="prompt-colon">:</span>
      <span className="prompt-path">{path}</span>
      <span className="prompt-dollar">$</span>
      {command && <span className="prompt-cmd">{command}</span>}
    </div>
  );
}
