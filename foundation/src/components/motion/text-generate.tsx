/**
 * Word-by-word blur-to-sharp reveal. CSS so the line paints before hydration,
 * and so reduced motion (animation: none) leaves the words visible.
 */
export function TextGenerate({
  words,
  className,
  as: Tag = "span",
  delay = 0,
}: {
  words: string;
  className?: string;
  as?: "span" | "h1" | "h2";
  /** Wait before the first word, so a line can follow another reveal. */
  delay?: number;
}) {
  const parts = words.split(" ");
  return (
    <Tag className={className}>
      {parts.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="inline-block animate-word-in" style={{ animationDelay: `${delay + index * 70}ms` }}>
            {word}
          </span>
          {index < parts.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
