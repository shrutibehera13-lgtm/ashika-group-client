import Dashboard from "@/components/pages/dashboard";
import { ReactTable } from "@/components/shared";
import React from "react";
import { TableColumn } from "react-data-table-component";

interface MutualFundTableData {
  id: string;
  date: string;
  document: string;
  particulars: string;
  debit: number;
  credit: number;
  balance: number;
}

const Homepage: React.FC = () => {
  const columns: TableColumn<MutualFundTableData>[] = [
    {
      name: "Sl no",
      selector: (row) => row.id,
    },
    {
      name: "Date",
      selector: (row) => row.date,
    },
    {
      name: "Document",
      selector: (row) => row.document,
    },
    {
      name: "Particulars",
      selector: (row) => row.particulars,
    },
    {
      name: "Debit",
      selector: (row) => row.debit,
    },
    {
      name: "Credit",
      selector: (row) => row.credit,
    },
    {
      name: "Balance",
      selector: (row) => row.balance,
    },
  ];

  const data: Array<MutualFundTableData> = [
    {
      id: "1",
      date: "2024-01-01",
      document: "Doc001",
      particulars: "Investment in Mutual Fund",
      debit: 5000,
      credit: 0,
      balance: 5000,
    },
  ];
  return (
    <>
      {/* <ReactTable columns={columns} data={data} /> */}
      <Dashboard />
    </>
  );
};
export default Homepage;
