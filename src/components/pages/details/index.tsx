export default function DetailsPage() {
  // Static UI data (replace with real data later)
  const topInfo = [
    { label: "Full Name", value: "Alok Kumar Choudhary" },
    { label: "Back Office ID", value: "A12345" },
    { label: "Terminal ID", value: "A12345" },
    { label: "Branch Code", value: "A004" },
  ];

  const left = [
    { label: "Applicant Name", value: "Alok Kumar Choudhary" },
    { label: "Trade Name", value: "Alok Kumar Choudhary" },
    { label: "PAN No", value: "ACAPC1190K" },
    { label: "Constitution", value: "individual" },
    { label: "RM Name", value: "Santhosh Prasad" },
    { label: "NSE Segment", value: "C|F|X" },
    { label: "NSE CO Reg- No", value: "AP1701073501" },
    { label: "NSE CO Reg- Date", value: "27-03-2019" },
    { label: "BSE Segments", value: "C" },
    { label: "BSE Reg- No", value: "AP-0109120195425" },
    { label: "BSE Reg- Date", value: "19-02-2019" },
  ];

  const right = [
    { label: "NSE CM Reg No-", value: "AP1701073501" },
    { label: "NSE CM Reg- Date", value: "27-03-2019" },
    { label: "NSE FNO Reg- No", value: "APF170100401" },
    { label: "NSE FNO Reg- Date", value: "04-05-2009" },
    { label: "NSE CF Reg- No", value: "AP1701073501" },
    { label: "NSE CF Reg- Date", value: "29-06-2015" },
    { label: "NCDEX Reg- No", value: "" },
    { label: "NCDEX Reg- Date", value: "" },
    { label: "MSEI Reg- No", value: "7057" },
    { label: "MSEI Segment", value: "CDX|CM|FO" },
    { label: "MSEI Reg- Date", value: "09-03-2023" },
  ];

  return (
    <div className="p-4 md:p-6 bg-[#F3FAFF] min-h-full">
      <div className="mx-auto max-w-7xl space-y-5">
        <h1 className="text-base font-semibold text-slate-600">Information</h1>
        <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200 px-4 py-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {topInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-lg bg-white"
              >
                <div className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  {item.label}
                </div>
                <div className="flex-1">
                  <div className="h-9 rounded-lg bg-white px-3 text-sm text-slate-500 ring-1 ring-slate-200 flex items-center">
                    {item.value || "\u00A0"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-5 md:p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-slate-200" />
            <div className="text-sm font-semibold text-slate-600">
              Registration Details
            </div>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
            <div className="space-y-3">
              {left.map((row) => (
                <FieldRow key={row.label} label={row.label} value={row.value} />
              ))}
            </div>
            <div className="space-y-3">
              {right.map((row) => (
                <FieldRow key={row.label} label={row.label} value={row.value} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-center gap-3">
      <div className="text-xs font-semibold text-slate-500">{label}</div>
      <div className="h-9 rounded-md bg-white px-3 text-sm text-slate-600 ring-1 ring-slate-200 flex items-center">
        {value || "\u00A0"}
      </div>
    </div>
  );
}
