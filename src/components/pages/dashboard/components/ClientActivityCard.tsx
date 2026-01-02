export default function ClientActivityCard() {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800">
          Client Activity
        </h3>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 ring-1 ring-blue-100">
          <p className="text-sm font-medium text-slate-700">
            Total client active
          </p>
          <span className="rounded-lg bg-white px-3 py-1 text-sm font-semibold text-blue-700 ring-1 ring-slate-200">
            1.5Lakh
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 ring-1 ring-blue-100">
          <p className="text-sm font-medium text-slate-700">Dormant Clients</p>
          <span className="rounded-lg bg-white px-3 py-1 text-sm font-semibold text-blue-700 ring-1 ring-slate-200">
            50k
          </span>
        </div>
      </div>
    </div>
  );
}
