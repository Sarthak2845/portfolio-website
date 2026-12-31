export default function Tags({ items, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-full bg-raised px-3 py-1 text-sm font-medium text-snow/90">
          {item}
        </li>
      ))}
    </ul>
  );
}
