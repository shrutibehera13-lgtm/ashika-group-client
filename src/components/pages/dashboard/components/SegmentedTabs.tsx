import React from "react";

type Tab = { id: string; label: string };

type SegmentedTabsProps = {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
};

export function SegmentedTabs({
  tabs,
  value,
  onChange,
  className,
}: SegmentedTabsProps) {
  return (
    <div
      className={[
        "inline-flex rounded-xl bg-slate-100 p-1",
        "border border-slate-200",
        className ?? "",
      ].join(" ")}
    >
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={[
              "px-4 py-2 text-sm font-medium rounded-lg transition",
              active
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900",
            ].join(" ")}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
