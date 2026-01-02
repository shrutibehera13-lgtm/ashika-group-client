import React from "react";

type Props = {
  children: React.ReactNode;
  title?: string;
  leftImage: string;
};

export default function AuthShell({ children, title, leftImage }: Props) {
  return (
    <div className="min-h-screen w-full bg-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-[44px] bg-white shadow-sm ring-1 ring-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left */}
            <section className="relative p-10 lg:p-14">
              <h1 className="text-[28px] font-semibold text-slate-700">
                {title ?? "One Click To go All Digital"}
              </h1>

              <div className="mt-14 flex justify-center">
                <img
                  src={leftImage}
                  alt="Auth illustration"
                  className="w-full max-w-[520px] object-contain"
                  draggable={false}
                />
              </div>
            </section>

            {/* Right */}
            <section className="relative bg-[#EAF0FF] p-10 lg:p-14">
              <div className="pointer-events-none absolute left-0 top-0 h-full w-[260px]">
                <div className="absolute -left-[200px] top-0 h-full w-[460px] rounded-r-[999px] bg-white/70" />
              </div>
              <div className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-white/35 blur-[1px]" />
              <div className="relative flex h-full items-center justify-center">
                {children}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
