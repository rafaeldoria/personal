export function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-lg border border-line px-2.5 py-1 text-xs text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
