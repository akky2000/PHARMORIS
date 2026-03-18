
// KPI TYPE
export interface KPI {
  title: string;
  value: string;
  change: string;
}

// TABLE TYPE
export type StockStatus = "In Stock" | "Low" | "Out"; //for strong sorting

export interface TableRow {
  name: string;
  manufacturer: string;
  status: StockStatus;
  price: string;
  updated: string;
}