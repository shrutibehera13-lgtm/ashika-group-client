import React from "react";
import clsx from "clsx";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function TextField({ label, className, ...rest }: Props) {
  const id = rest.id ?? rest.name ?? label.replace(/\s+/g, "-").toLowerCase();

  return (
    <label htmlFor={id} className="block space-y-1">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <input
        id={id}
        className={clsx(
          "w-full rounded-lg bg-white px-3 py-2 text-sm",
          "ring-1 ring-slate-200 outline-none",
          "focus:ring-2 focus:ring-blue-200",
          className
        )}
        {...rest}
      />
    </label>
  );
}
