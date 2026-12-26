/** Renders copy where **marked** words take the stronger colour. */
export function Emphasis({ text, strong }: { text: string; strong: string }) {
  return text.split("**").map((part, index) =>
    index % 2 ? (
      <span key={index} className={strong}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
