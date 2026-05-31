import { Medicine, Supplier, Sale, Purchase, User } from '../types';

export const INITIAL_USER: User = {
  id: 'usr_1',
  username: 'owner',
  fullName: 'Arjun Adhikari',
  role: 'owner',
  phoneNumber: '+977-9851000000'
};

export const SEED_USERS: User[] = [
  {
    id: 'usr_1',
    username: 'owner',
    fullName: 'Arjun Adhikari',
    role: 'owner',
    phoneNumber: '+977-9851000000'
  } as User,
  {
    id: 'usr_2',
    username: 'ashok',
    fullName: 'Ashok Thapa',
    role: 'employee',
    phoneNumber: '+977-9841234567'
  } as User
];

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: 'med_1',
    name: 'Napa (Paracetamol 500mg)',
    category: 'Analgesics / Antipyretics',
    batchNumber: 'NPM-206',
    expiryDate: '2026-06-15', // Near expiry
    purchaseCost: 0.8,
    sellingPrice: 1.5,
    qtyAvailable: 15, // Below threshold
    minQtyThreshold: 100
  },
  {
    id: 'med_2',
    name: 'Amox (Amoxicillin 500mg Capsule)',
    category: 'Antibiotics',
    batchNumber: 'AMX-914',
    expiryDate: '2027-04-20',
    purchaseCost: 5.5,
    sellingPrice: 8.0,
    qtyAvailable: 450,
    minQtyThreshold: 50
  },
  {
    id: 'med_3',
    name: 'Alatrol (Cetirizine 10mg)',
    category: 'Antihistamines',
    batchNumber: 'AL-309',
    expiryDate: '2026-08-10', // Expiration within 90 days (Aug 2026)
    purchaseCost: 1.2,
    sellingPrice: 2.2,
    qtyAvailable: 80, // Below threshold
    minQtyThreshold: 100
  },
  {
    id: 'med_4',
    name: 'Pantocid (Pantoprazole 40mg)',
    category: 'Gastrointestinal',
    batchNumber: 'PAN-771',
    expiryDate: '2027-11-30',
    purchaseCost: 2.5,
    sellingPrice: 4.5,
    qtyAvailable: 250,
    minQtyThreshold: 60
  },
  {
    id: 'med_5',
    name: 'Gluconorm (Metformin 500mg ER)',
    category: 'Antidiabetic',
    batchNumber: 'GLU-402',
    expiryDate: '2027-02-18',
    purchaseCost: 1.8,
    sellingPrice: 3.0,
    qtyAvailable: 350,
    minQtyThreshold: 50
  },
  {
    id: 'med_6',
    name: 'Jeevan Jal (Oral Rehydration Salts)',
    category: 'Rehydration / OTC',
    batchNumber: 'JJ-883',
    expiryDate: '2026-06-25', // Near expiry
    purchaseCost: 10.0,
    sellingPrice: 15.0,
    qtyAvailable: 300,
    minQtyThreshold: 40
  },
  {
    id: 'med_7',
    name: 'Atorva (Atorvastatin 10mg)',
    category: 'Cardiovascular',
    batchNumber: 'ATV-512',
    expiryDate: '2027-08-14',
    purchaseCost: 4.0,
    sellingPrice: 6.5,
    qtyAvailable: 20, // Low Stock Alert
    minQtyThreshold: 50
  },
  {
    id: 'med_8',
    name: 'Ascoril D (Cough Syrup 100ml)',
    category: 'Respiratory / Cough Cough',
    batchNumber: 'ASC-004',
    expiryDate: '2026-10-05',
    purchaseCost: 45.0,
    sellingPrice: 65.0,
    qtyAvailable: 120,
    minQtyThreshold: 30
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup_1',
    name: 'Yeti Pharma Distributors',
    contactPerson: 'Kiran Shrestha',
    phoneNumber: '+977-1-4432929',
    email: 'info@yetipharma.com.np',
    address: 'Tripureshwor, Kathmandu'
  },
  {
    id: 'sup_2',
    name: 'Everest Drug House',
    contactPerson: 'Sujata Pokharel',
    phoneNumber: '+977-1-4248899',
    email: 'orders@everestdrug.com',
    address: 'Chabahil, Kathmandu'
  },
  {
    id: 'sup_3',
    name: 'Kathmandu Bio-Pharma Pvt. Ltd.',
    contactPerson: 'Rabi Lama',
    phoneNumber: '+977-1-5523091',
    email: 'wholesale@ktmbiopharma.np',
    address: 'Lalitpur, Nepal'
  }
];

export const INITIAL_SALES: Sale[] = [
  {
    id: 'sale_1',
    invoiceNumber: 'INV-2026-0001',
    saleDate: '2026-05-30T09:30:00Z', // Today
    items: [
      {
        medicineId: 'med_1',
        medicineName: 'Napa (Paracetamol 500mg)',
        batchNumber: 'NPM-206',
        qtySold: 20,
        unitPrice: 1.5,
        lineTotal: 30.0
      },
      {
        medicineId: 'med_4',
        medicineName: 'Pantocid (Pantoprazole 40mg)',
        batchNumber: 'PAN-771',
        qtySold: 10,
        unitPrice: 4.5,
        lineTotal: 45.0
      }
    ],
    subtotal: 75.0,
    discount: 5.0,
    tax: 9.1, // 13% of 70.0 is 9.1
    netTotal: 79.1,
    paymentMethod: 'e-sewa',
    employeeId: 'usr_2',
    employeeName: 'Ashok Thapa'
  },
  {
    id: 'sale_2',
    invoiceNumber: 'INV-2026-0002',
    saleDate: '2026-05-30T11:15:00Z', // Today
    items: [
      {
        medicineId: 'med_2',
        medicineName: 'Amox (Amoxicillin 500mg Capsule)',
        batchNumber: 'AMX-914',
        qtySold: 15,
        unitPrice: 8.0,
        lineTotal: 120.0
      }
    ],
    subtotal: 120.0,
    discount: 0.0,
    tax: 15.6,
    netTotal: 135.6,
    paymentMethod: 'cash',
    employeeId: 'usr_1',
    employeeName: 'Arjun Adhikari'
  },
  {
    id: 'sale_3',
    invoiceNumber: 'INV-2026-0003',
    saleDate: '2026-05-28T14:22:00Z', // This Week (Yesterday)
    items: [
      {
        medicineId: 'med_5',
        medicineName: 'Gluconorm (Metformin 500mg ER)',
        batchNumber: 'GLU-402',
        qtySold: 30,
        unitPrice: 3.0,
        lineTotal: 90.0
      },
      {
        medicineId: 'med_1',
        medicineName: 'Napa (Paracetamol 500mg)',
        batchNumber: 'NPM-206',
        qtySold: 10,
        unitPrice: 1.5,
        lineTotal: 15.0
      }
    ],
    subtotal: 105.0,
    discount: 5.0,
    tax: 13.0,
    netTotal: 113.0,
    paymentMethod: 'khalti',
    employeeId: 'usr_2',
    employeeName: 'Ashok Thapa'
  },
  {
    id: 'sale_4',
    invoiceNumber: 'INV-2026-0004',
    saleDate: '2026-05-25T10:45:00Z', // This Week
    items: [
      {
        medicineId: 'med_3',
        medicineName: 'Alatrol (Cetirizine 10mg)',
        batchNumber: 'AL-309',
        qtySold: 50,
        unitPrice: 2.2,
        lineTotal: 110.0
      }
    ],
    subtotal: 110.0,
    discount: 10.0,
    tax: 13.0,
    netTotal: 113.0,
    paymentMethod: 'card',
    employeeId: 'usr_1',
    employeeName: 'Arjun Adhikari'
  },
  {
    id: 'sale_5',
    invoiceNumber: 'INV-2026-0005',
    saleDate: '2026-05-15T16:00:00Z', // Earlier this month
    items: [
      {
        medicineId: 'med_6',
        medicineName: 'Jeevan Jal (Oral Rehydration Salts)',
        batchNumber: 'JJ-883',
        qtySold: 40,
        unitPrice: 15.0,
        lineTotal: 600.0
      }
    ],
    subtotal: 600.0,
    discount: 50.0,
    tax: 71.5,
    netTotal: 621.5,
    paymentMethod: 'cash',
    employeeId: 'usr_2',
    employeeName: 'Ashok Thapa'
  },
  {
    id: 'sale_6',
    invoiceNumber: 'INV-2026-0006',
    saleDate: '2026-05-02T12:00:00Z', // Earlier this month
    items: [
      {
        medicineId: 'med_8',
        medicineName: 'Ascoril D (Cough Syrup 100ml)',
        batchNumber: 'ASC-004',
        qtySold: 20,
        unitPrice: 65.0,
        lineTotal: 1300.0
      }
    ],
    subtotal: 1300.0,
    discount: 100.0,
    tax: 156.0,
    netTotal: 1356.0,
    paymentMethod: 'e-sewa',
    employeeId: 'usr_1',
    employeeName: 'Arjun Adhikari'
  }
];

export const INITIAL_PURCHASES: Purchase[] = [
  {
    id: 'pur_1',
    orderNumber: 'PO-2026-001',
    purchaseDate: '2026-05-10T11:00:00Z',
    supplierId: 'sup_1',
    supplierName: 'Yeti Pharma Distributors',
    paymentStatus: 'paid',
    items: [
      {
        medicineId: 'med_1',
        medicineName: 'Napa (Paracetamol 500mg)',
        qtyPurchased: 500,
        unitCost: 0.8,
        batchNumber: 'NPM-206',
        expiryDate: '2026-06-15',
        lineTotal: 400.0
      },
      {
        medicineId: 'med_3',
        medicineName: 'Alatrol (Cetirizine 10mg)',
        qtyPurchased: 200,
        unitCost: 1.2,
        batchNumber: 'AL-309',
        expiryDate: '2026-08-10',
        lineTotal: 240.0
      }
    ],
    totalCost: 640.0
  },
  {
    id: 'pur_2',
    orderNumber: 'PO-2026-002',
    purchaseDate: '2026-05-22T14:30:00Z',
    supplierId: 'sup_2',
    supplierName: 'Everest Drug House',
    paymentStatus: 'paid',
    items: [
      {
        medicineId: 'med_4',
        medicineName: 'Pantocid (Pantoprazole 40mg)',
        qtyPurchased: 100,
        unitCost: 2.5,
        batchNumber: 'PAN-771',
        expiryDate: '2027-11-30',
        lineTotal: 250.0
      }
    ],
    totalCost: 250.0
  }
];
