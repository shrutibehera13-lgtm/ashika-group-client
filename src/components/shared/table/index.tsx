import DataTable, { TableStyles } from "react-data-table-component";

type Props<T> = {
  columns: any;
  data: T[];
  loading?: boolean;
  customStyles?: TableStyles;
};

export function ReactTable<T>({
  columns,
  data,
  loading = false,
  customStyles,
}: Props<T>) {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination
      highlightOnHover
      progressPending={loading}
      striped
      customStyles={customStyles}
    />
  );
}
