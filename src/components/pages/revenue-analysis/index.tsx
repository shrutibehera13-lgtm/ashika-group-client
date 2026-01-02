import React, { useMemo, useState, useEffect } from "react";
import { TableColumn, TableStyles } from "react-data-table-component";
import { ReactTable } from "@/components/shared";

import { FiSearch, FiMail } from "react-icons/fi";
import { AiOutlineDownload } from "react-icons/ai";
import { LuCalendarDays } from "react-icons/lu";
import { ChevronDown } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";

import { fetchMutualFunds } from "@/store/slices/mutualFund.slice";
import { fetchBrokingData } from "@/store/slices/broking.slice";

type MutualFundRow = {
  id: string;
  date: string;
  document: string;
  particular: string;
  debit: number;
  credit: number;
  balance: number;
};

type BrokingRow = {
  id: string;
  code: string;
  clientName: string;
  clientId: string;
  normal: number;
  delivery: number;
  future: number;
  options: number;
  incentive: number;
  payable: number;
};

const tableStyles: TableStyles = {
  headCells: {
    style: {
      fontWeight: 600,
      color: "#6C757D",
      borderRight: "1px solid #E5E7EB",
      minHeight: "56px",
      fontSize: "16px",
    },
  },
  cells: {
    style: {
      borderRight: "1px solid #EEF2F7",
      fontSize: "14px",
      color: "#6C757D",
    },
  },
  rows: {
    style: {
      borderBottom: "1px solid #6C757D",
    },
  },
};

export default function RevenueAnalysisPage() {
  const dispatch = useDispatch<AppDispatch>();
  const [tab, setTab] = useState<"mutual" | "broking">("mutual");
  const [search, setSearch] = useState("");
  const [ledger, setLedger] = useState("commission");

  const mutualState = useSelector((state: RootState) => state.mutualFund);
  const brokingState = useSelector((state: RootState) => state.broking);

  useEffect(() => {
    if (tab === "mutual") dispatch(fetchMutualFunds());
    else dispatch(fetchBrokingData());
  }, [tab, dispatch]);

  const mutualColumns: TableColumn<MutualFundRow>[] = useMemo(
    () => [
      { name: "Sl No", selector: (r) => r.id, width: "70px" },
      { name: "Date", selector: (r) => r.date, width: "105px" },
      { name: "Document", selector: (r) => r.document, width: "130px" },
      {
        name: "Particular",
        selector: (r) => r.particular,
        wrap: true,
        grow: 2,
      },
      {
        name: "Debit",
        selector: (r) => r.debit,
        right: true,
        width: "120px",
        format: (r) =>
          r.debit !== undefined
            ? r.debit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
            : "-",
      },
      {
        name: "Credit",
        selector: (r) => r.credit,
        right: true,
        width: "120px",
        format: (r) =>
          r.credit !== undefined
            ? r.credit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
            : "-",
      },
      {
        name: "Balance",
        selector: (r) => r.balance,
        right: true,
        width: "120px",
        format: (r) =>
          r.balance !== undefined
            ? r.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })
            : "-",
      },
    ],
    []
  );

  const brokingColumns: TableColumn<BrokingRow>[] = useMemo(
    () => [
      { name: "Sl No", selector: (r) => r.id, width: "70px" },
      { name: "Code", selector: (r) => r.code, width: "100px" },
      {
        name: "Client Name",
        selector: (r) => r.clientName,
        wrap: true,
        grow: 2,
      },
      { name: "Client ID", selector: (r) => r.clientId, width: "120px" },

      {
        name: "Normal",
        selector: (r) => r.normal,
        right: true,
        width: "100px",
        format: (r) =>
          (r.normal ?? 0).toLocaleString("en-IN", { minimumFractionDigits: 2 }),
      },

      {
        name: "Delivery",
        selector: (r) => r.delivery,
        right: true,
        width: "100px",
        format: (r) =>
          (r.delivery ?? 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          }),
      },

      {
        name: "Future",
        selector: (r) => r.future,
        right: true,
        width: "100px",
        format: (r) =>
          (r.future ?? 0).toLocaleString("en-IN", { minimumFractionDigits: 2 }),
      },

      {
        name: "Options",
        selector: (r) => r.options,
        right: true,
        width: "100px",
        format: (r) =>
          (r.options ?? 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          }),
      },

      {
        name: "Incentive",
        selector: (r) => r.incentive,
        right: true,
        width: "100px",
        format: (r) =>
          (r.incentive ?? 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          }),
      },

      {
        name: "Payable",
        selector: (r) => r.payable,
        right: true,
        width: "100px",
        format: (r) =>
          (r.payable ?? 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          }),
      },
    ],
    []
  );

  const tableData = useMemo(() => {
    if (tab === "mutual") {
      return mutualState.rows.map((item: any, index: number) => ({
        id: String(index + 1),
        date: new Date(item.date).toLocaleDateString("en-IN"),
        document: item.document,
        particular: item.particular,
        debit: item.debit,
        credit: item.credit,
        balance: item.balance,
      }));
    } else {
      return brokingState.rows.map((item: any, index: number) => ({
        id: String(index + 1),
        code: item.code,
        clientName: item.clientName,
        clientId: item.clientId,
        normal: item.normal,
        delivery: item.delivery,
        future: item.future,
        options: item.options,
        incentive: item.incentive,
        payable: item.payable,
      }));
    }
  }, [tab, mutualState.rows, brokingState.rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tableData;
    return tableData.filter((r: any) =>
      Object.values(r).some((v) => String(v).toLowerCase().includes(q))
    );
  }, [search, tableData]);

  return (
    <div className="p-6 bg-[#F3FAFF] min-h-full">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-8">
            <TabButton
              active={tab === "mutual"}
              onClick={() => setTab("mutual")}
            >
              Mutual Fund
            </TabButton>
            <TabButton
              active={tab === "broking"}
              onClick={() => setTab("broking")}
            >
              Broking
            </TabButton>
          </div>
          <div className="flex flex-wrap items-center gap-2 ">
            <PillButton icon={<FiMail />} label="Send Email" />
            <PillButton icon={<AiOutlineDownload />} label="Download Excel" />
            <PillButton icon={<AiOutlineDownload />} label="Download PDF" />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl bg-[#EAF5FF] ring-1 ring-slate-200 px-3 py-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2">
              <div className="flex h-10 flex-1 items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-slate-200">
                <FiSearch className="h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full text-sm outline-none border-0"
                  placeholder="Search..."
                />
              </div>
              <button className="h-10 w-10 rounded-xl bg-white ring-1 ring-slate-200 grid place-items-center">
                <LuCalendarDays className="h-5 w-5" />
              </button>
            </div>

            <div className="relative">
              <select
                value={ledger}
                onChange={(e) => setLedger(e.target.value)}
                className="h-10 appearance-none rounded-xl bg-white pl-3 pr-10 text-sm font-semibold text-blue-700 ring-1 ring-slate-200 outline-none"
              >
                <option value="commission">Commission Ledger</option>
                <option value="brokerage">Brokerage Ledger</option>
                <option value="mf">Mutual Fund Ledger</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                <ChevronDown className="h-4 w-4 text-blue-700" />
              </span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
          <ReactTable
            columns={tab === "mutual" ? mutualColumns : brokingColumns}
            data={filtered}
            loading={
              tab === "mutual" ? mutualState.loading : brokingState.loading
            }
            customStyles={tableStyles}
          />
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-sm font-semibold ${
        active
          ? "text-blue-700 underline underline-offset-[10px]"
          : "text-slate-500"
      }`}
    >
      {children}
    </button>
  );
}

function PillButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm text-[#6C757D] font-semibold">
      {icon}
      {label}
    </button>
  );
}
