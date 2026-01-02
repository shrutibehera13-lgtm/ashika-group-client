import React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  fullWidth?: boolean;
};

export default function Button({
  variant = "primary",
  fullWidth,
  className,
  ...rest
}: Props) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition",
        "focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-60 disabled:cursor-not-allowed",
        fullWidth && "w-full",
        variant === "primary" &&
          "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
        variant === "ghost" && "bg-transparent text-blue-600 hover:bg-blue-50",
        className
      )}
      {...rest}
    />
  );
}
