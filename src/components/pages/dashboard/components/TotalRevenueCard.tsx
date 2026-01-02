export default function TotalRevenueCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 to-sky-200 p-4">
      <div className="absolute -top-8 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full border-[10px] border-white/70" />
      <p className="text-xs font-semibold text-slate-700">Account</p>
      <p className="mt-1 text-sm text-slate-700">Total Revenue</p>

      <div className="mt-6 text-2xl font-bold text-slate-900">
        ₹ 10,00,00,000{" "}
        <span className="text-base font-semibold text-slate-700">Cr</span>
      </div>
    </div>
  );
}
