import React from "react";

export default function UnderConstruction({
  title = "This page is under process",
  subtitle = "We’re working on it. Please check back later.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="min-h-[70vh] w-full px-4 py-10 flex items-center justify-center mt-10">
      <div className="w-full max-w-xl rounded-3xl bg-white px-6 py-10 md:px-10 md:py-12 text-center shadow-md ring-1 ring-slate-200">
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 ring-1 ring-blue-100">
          <span className="text-3xl font-extrabold text-blue-700">!</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>

        <p className="mt-3 text-base md:text-lg font-semibold text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
