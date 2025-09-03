/**
 * Interface for Dashboard data
 */
export interface DashboardData {
  sales: Array<Sale>;
  treemap: Array<SalesByRegion>;
  charts: Record<string, Array<ChartData>>;
  graph: Array<GraphData>;
}

/**
 * Interface for chart data needed to render a Chart Component in Dashboard Landing Page
 */
export interface ChartData {
  id: number;
  series: string;
  group?: string;
  value: number;
  quarter?: string;
}

/**
 * Interface for data needed to render the Table Component in Software KPI screen
 */
export interface Sale {
  ShipToAddressId?: number;
  CurrencyCode: 'USD';
  ShipToAddress: ShipToAddress;
  OrderStatus: OrderStatus;
  OrderLines: OrderLine[];
  OrderNumber: string;
  CustomerId: number;
  TotalAmount: number;
  OrderId: number;
  'CustomerDetails-OrderDate': Date;
  'CustomerDetails-FirstName': string;
  'CustomerDetails-Phone': string;
  'CustomerDetails-CustomerId': number;
  'CustomerDetails-LastName': string;
  'CustomerDetails-CustomerName': string;
  'CustomerDetails-EmailAddress': string;
}

/**
 * Interface for Customer Details in a Sale Record
 */
export interface CustomerDetails {
  FirstName: string;
  Phone: string;
  CustomerId: number;
  LastName: string;
  CustomerName: string;
  EmailAddress: string;
}

/**
 * Interface for an Order in a Sales Record
 */
export interface OrderLine {
  DeliveredDate: Date;
  OrderLineId: number;
  ProductDetails: ProductDetails;
  Amount: number;
  Quantity: number;
  ProductId: number;
  OrderId: number;
  ListPrice: number;
}

/**
 * Interface for Product Details in an Order Record
 */
export interface ProductDetails {
  ProductName: string;
  ProductId: number;
}

/**
 * Interface for Order Status in a Sales Record
 */
export enum OrderStatus {
  Draft = 'DRAFT',
  Processing = 'PROCESSING',
}

/**
 * Interface for Shipment details in a Sales Record
 */
export interface ShipToAddress {
  AddressLine2: string;
  AddressLine1: string;
  CustomerAddressId: number;
  State: 'CA';
  Country: 'US';
  PostalCode: string;
  City: 'Redwood City';
}

/**
 * Interface for SalesByRegion
 */
export interface SalesByRegion {
  label: string;
  population: number;
  meanIncome: number;
  node?: Nodes;
}
/**
 * Type for Nodes
 */
export type Nodes = Array<SalesByRegion>;

/**
 * Interface for graph data needed to render a Graphs in Dashboard Landing Page
 */
export interface GraphData {
  id: number;
  series: string;
  group?: string;
  value: number;
}

export const keyAttributes = {
  keyAttributes: 'id',
};
