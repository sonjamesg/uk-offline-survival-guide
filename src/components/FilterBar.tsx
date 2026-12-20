import { useState, type ReactNode } from "react";

export function FilterBar({
  query,
  onQuery,
  placeholder,
  countLabel,
  activeCount = 0,
  children,
}: {
  query: string;
  onQuery: (value: string) => void;
  placeholder: string;
  countLabel: string;
  activeCount?: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="filter-bar">
      <div className="filter-bar-row">
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder={placeholder}
        />
        <button
          type="button"
          className={open || activeCount ? "solid-btn" : "ghost-btn"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Filters{activeCount ? ` (${activeCount})` : ""}
        </button>
      </div>
      {open && <div className="filter-bar-panel">{children}</div>}
      <p className="mono">{countLabel}</p>
    </div>
  );
}
