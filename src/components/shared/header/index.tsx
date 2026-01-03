// src/components/shared/header/index.tsx
import React from "react";
import clsx from "clsx";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

export type HeaderProps = {
  brandTitle?: string;
  brandSubtitle?: string;
  avatarUrl?: string;
  onSearch?: (value: string) => void;
  className?: string;
  logoUrl?: string;
};

export const Header: React.FC<HeaderProps> = ({
  brandTitle = "Ashika Group",
  brandSubtitle = "one stop solution",
  avatarUrl,
  onSearch,
  className,
  logoUrl,
}) => {
  const { user } = useSelector((state: RootState) => state.auth);

  const displayName = user ? `${user.firstName}` : "Guest";
  const displayEmail = user ? user.email : "";

  return (
    <header className={clsx("w-full bg-white", "px-4 md:px-6 py-6", className)}>
      <div className="flex items-center gap-[4.5rem]">
        <div className="flex items-center gap-3 min-w-[180px]">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={brandTitle}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <div className="leading-tight">
              <div className="text-[34px] font-extrabold text-[#0C4AA6] tracking-tight leading-none">
                {brandTitle}
              </div>
              <div className="text-[10px] text-slate-500 -mt-1">
                {brandSubtitle}
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="flex-1">
          <div className="relative max-w-[420px]">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon className="h-5 w-5" />
            </span>
            <input
              type="text"
              placeholder="Search something..."
              onChange={(e) => onSearch?.(e.target.value)}
              className={clsx(
                "w-full rounded-xl bg-white",
                "pl-12 pr-4 h-11",
                "ring-1 ring-slate-200",
                "text-sm text-slate-700",
                "outline-none focus:ring-2 focus:ring-blue-200"
              )}
            />
          </div>
        </div>

        {/* Notifications + User Info */}
        <div className="flex items-center gap-4 justify-end">
          <button
            type="button"
            className={clsx(
              "relative h-10 w-10 rounded-full",
              "bg-[#F4F8FF] ring-1 ring-slate-200",
              "grid place-items-center hover:bg-[#EAF2FF] transition"
            )}
            aria-label="Notifications"
            title="Notifications"
          >
            <BellIcon className="h-5 w-5 text-slate-600" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-blue-600 ring-2 ring-white" />
          </button>

          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200 ring-1 ring-slate-200">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full grid place-items-center text-slate-700 font-semibold text-sm">
                  {displayName
                    .split(" ")
                    .slice(0, 2)
                    .map((s) => s[0])
                    .join("")
                    .toUpperCase()}
                </div>
              )}
            </div>

            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-800">
                {displayName}
              </div>
              <div className="text-xs text-slate-500">{displayEmail}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Search Icon Component
function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}

// Bell Icon Component
function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17a3 3 0 006 0"
      />
    </svg>
  );
}
