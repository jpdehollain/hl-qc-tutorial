import "./ExampleNote.css";

/**
 * A reminder that saved example results are being shown instead of calculated ones.
 * Either pass `points` (Chapter 5: shows if any point is an example), or `show`
 * with the message as children.
 */
export default function ExampleNote({ points, show, children }) {
  const visible = show ?? Boolean(points?.some((p) => p.example));
  if (!visible) return null;
  return (
    <p className="example-note">
      {children ??
        "These are example results from the author's computer, not measured on yours. Press Run to measure your own."}
    </p>
  );
}