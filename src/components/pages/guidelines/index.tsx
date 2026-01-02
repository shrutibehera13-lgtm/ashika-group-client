export default function GuidelinesPage() {
  const points = [
    "The Notice Board is to be displayed on the outside premises or place of the seat.",
    "The certificate of registration / the letter of recognition to be displayed on your office premises.",
    "The trading terminals provided are located at the registered location only and are strictly operated by approved and Certified Users.",
    "Do not execute KYC directly with clients in your name.",
    "Do not deal in cash with clients.",
    "Do not issue bills/ contract notes to the clients in your name.",
    "Do not be involved in any fund-based activities of collecting money from investors/ public and promising them highperiodic returns.",
    "Do not involve in illegal trades or dabba trades i.e. trades executed outside the exchange mechanism.",
    "Do not deal with any other trading member of the same exchange for proprietary trading except with the prior permission from the stock exchange/ Main Broker.",
    "Do not issue any advertisement soliciting business in newspapers/pamphlets/journals /magazines etc. without obtaining requisite approval from stock exchanges. The application for the same shall be routed through the main broker.",
    "Do surrender/deactivate inactive terminals where no trading has been done during the last 6 months.",
    "Do intimate any change in the address to stock exchanges through the main broker immediately.",
    "Do maintain the IG register for the complaints received from clients.",
  ];

  return (
    <div className="p-6 bg-[#F3FAFF] min-h-full">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-base md:text-lg font-semibold text-slate-700">
          Adherence of Do’s &amp; Don’t
        </h1>

        <div className="mt-4 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-3 md:p-4">
          <div className="rounded-xl p-4 md:p-5">
            <ol className="list-decimal pl-6 space-y-4 text-[13px] md:text-sm leading-relaxed text-slate-600">
              {points.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
