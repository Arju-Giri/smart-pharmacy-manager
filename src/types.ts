export type UserRole = 'owner' | 'employee';

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  phoneNumber?: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  batchNumber: string;
  expiryDate: string; // ISO String (Date only, e.g. YYYY-MM-DD)
  purchaseCost: number;
  sellingPrice: number;
  qtyAvailable: number;
  minQtyThreshold: number; // For low-stock alert
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  address: string;
}

export interface SaleItem {
  medicineId: string;
  medicineName: string;
  batchNumber: string;
  qtySold: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  saleDate: string; // ISO Timestamp
  items: SaleItem[];
  subtotal: number;
  discount: number;
  tax: number; // standard 13% VAT in Nepal, if active
  netTotal: number;
  paymentMethod: 'cash' | 'card' | 'e-sewa' | 'khalti';
  employeeId: string;
  employeeName: string;
}

export interface PurchaseItem {
  medicineId: string;
  medicineName: string;
  qtyPurchased: number;
  unitCost: number;
  batchNumber: string;
  expiryDate: string;
  lineTotal: number;
}

export interface Purchase {
  id: string;
  orderNumber: string;
  purchaseDate: string; // ISO Timestamp
  supplierId: string;
  supplierName: string;
  items: PurchaseItem[];
  totalCost: number;
  paymentStatus: 'paid' | 'pending';
}

export interface AppNotification {
  id: string;
  type: 'low_stock' | 'expiry' | 'sales_summary';
  message: string;
  date: string;
  read: boolean;
}

export interface DashboardStats {
  todaySales: number;
  todaySalesCount: number;
  weeklySales: number;
  monthlySales: number;
  monthlyProfit: number;
  lowStockCount: number;
  expiringCount: number; // expiring within next 90 days
}
