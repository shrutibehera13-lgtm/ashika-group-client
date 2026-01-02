export type IconProps = {
  iconName:
    | "dashboard"
    | "users"
    | "settings"
    | "bar-chart"
    | "activity"
    | "file-text"
    | "alert-circle";
  iconColor?: string;
};

export interface ReactTableProps<T> {
  columns: Array<TableColumn<T>>;
  data: Array<T>;
}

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
