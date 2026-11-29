type TypewriterTextProps = {
  text: string;
  typedLength: number;
  start?: number;
  className?: string;
};

export function TypewriterText({ text, typedLength, start = 0, className }: TypewriterTextProps) {
  const length = Math.max(0, Math.min(typedLength - start, text.length));
  const showCaret = typedLength >= start && length < text.length;

  return (
    <span className={className}>
      {length === text.length ? text : (
        <>
          <span className={showCaret ? "typewriter-caret" : undefined}>{text.slice(0, length)}</span>
          <span className="invisible">{text.slice(length)}</span>
        </>
      )}
    </span>
  );
}
