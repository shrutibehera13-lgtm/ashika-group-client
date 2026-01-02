// src/pages/auth/AuthCard.tsx
import React from "react";

type Props = {
  heroImage: string; // import and pass in
  children: React.ReactNode;
};

export default function AuthCard({ heroImage, children }: Props) {
  return (
    <div className="w-full max-w-[520px]">
      {/* Top hero image */}
      <div className="flex justify-center">
        <div className="w-full max-w-[520px]">
          <img
            src={heroImage}
            alt="Auth hero"
            className="mx-auto w-full max-w-[520px] object-contain"
            draggable={false}
          />
        </div>
      </div>

      {/* Form card (glass + rounded like screenshot) */}
      <div className="-mt-10 rounded-2xl bg-white/75 p-6 shadow-sm ring-1 ring-white/60 backdrop-blur">
        {children}
      </div>
    </div>
  );
}
