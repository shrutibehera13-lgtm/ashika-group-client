import { ReactTableProps } from "@/types/components";
import DataTable from "react-data-table-component";

export const ReactTable = <T,>({ columns, data }: ReactTableProps<T>) => {
  return <DataTable columns={columns} data={data} />;
};
