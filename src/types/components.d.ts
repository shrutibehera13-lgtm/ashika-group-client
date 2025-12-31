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
