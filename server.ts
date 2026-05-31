import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { 
  INITIAL_MEDICINES, 
  INITIAL_SUPPLIERS, 
  INITIAL_SALES, 
  INITIAL_PURCHASES, 
  SEED_USERS 
} from "./src/data/initialData.js";
import { Medicine, Supplier, Sale, Purchase, AppNotification } from "./src/types.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const STORE_FILE = path.join(process.cwd(), "data_store.json");

interface DBStore {
  medicines: Medicine[];
  suppliers: Supplier[];
  sales: Sale[];
  purchases: Purchase[];
  notifications: AppNotification[];
}

// Function to read state
function getDbState(): DBStore {
  if (!fs.existsSync(STORE_FILE)) {
    // Generate initial notifications
    const initialNotifications: AppNotification[] = [];
    
    // Low stock warnings
    INITIAL_MEDICINES.forEach(med => {
      if (med.qtyAvailable <= med.minQtyThreshold) {
        initialNotifications.push({
          id: `notif_low_${med.id}`,
          type: 'low_stock',
          message: `Stock low for ${med.name}! Only ${med.qtyAvailable} tablets left (Threshold: ${med.minQtyThreshold}).`,
          date: new Date().toISOString(),
          read: false
        });
      }
      
      // Expiring warns (medicine expiring within 90 days from local time 2026-05-30)
      const expDate = new Date(med.expiryDate);
      const limitDate = new Date("2026-08-30"); // 90 days from May 30, 2026
      if (expDate <= limitDate) {
        initialNotifications.push({
          id: `notif_exp_${med.id}`,
          type: 'expiry',
          message: `Medicine near expiry: ${med.name} (Batch: ${med.batchNumber}) expires on ${med.expiryDate}!`,
          date: new Date().toISOString(),
          read: false
        });
      }
    });

    initialNotifications.push({
      id: "notif_welcome",
      type: 'sales_summary',
      message: "Smart Pharmacy Manager SaaS booted. Database initialized with Nepalese demographic reference data.",
      date: new Date().toISOString(),
      read: false
    });

    const defaultDb: DBStore = {
      medicines: INITIAL_MEDICINES,
      suppliers: INITIAL_SUPPLIERS,
      sales: INITIAL_SALES,
      purchases: INITIAL_PURCHASES,
      notifications: initialNotifications
    };
    fs.writeFileSync(STORE_FILE, JSON.stringify(defaultDb, null, 2), "utf-8");
    return defaultDb;
  }
  
  try {
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading db state, resetting to seed:", error);
    return {
      medicines: INITIAL_MEDICINES,
      suppliers: INITIAL_SUPPLIERS,
      sales: INITIAL_SALES,
      purchases: INITIAL_PURCHASES,
      notifications: []
    };
  }
}

// Function to write state
function saveDbState(state: DBStore) {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing database state", e);
  }
}

// REST Api Endpoints

// Get state
app.get("/api/state", (req, res) => {
  res.json(getDbState());
});

// Create medicine
app.post("/api/medicine", (req, res) => {
  const db = getDbState();
  const newMed: Medicine = {
    id: `med_${Date.now()}`,
    name: req.body.name,
    category: req.body.category || 'General',
    batchNumber: req.body.batchNumber || `BAT-${Math.floor(100+Math.random()*900)}`,
    expiryDate: req.body.expiryDate || new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
    purchaseCost: Number(req.body.purchaseCost) || 0,
    sellingPrice: Number(req.body.sellingPrice) || 0,
    qtyAvailable: Number(req.body.qtyAvailable) || 0,
    minQtyThreshold: Number(req.body.minQtyThreshold) || 10
  };
  
  db.medicines.push(newMed);
  
  // Check conditions for notification
  if (newMed.qtyAvailable <= newMed.minQtyThreshold) {
    db.notifications.unshift({
      id: `notif_low_${newMed.id}`,
      type: 'low_stock',
      message: `Stock low for newly added medicine ${newMed.name}! Only ${newMed.qtyAvailable} units available.`,
      date: new Date().toISOString(),
      read: false
    });
  }
  
  saveDbState(db);
  res.status(201).json({ success: true, medicine: newMed });
});

// Update medicine
app.put("/api/medicine/:id", (req, res) => {
  const db = getDbState();
  const medIndex = db.medicines.findIndex(m => m.id === req.params.id);
  if (medIndex === -1) {
    return res.status(404).json({ error: "Medicine not found" });
  }
  
  db.medicines[medIndex] = {
    ...db.medicines[medIndex],
    name: req.body.name ?? db.medicines[medIndex].name,
    category: req.body.category ?? db.medicines[medIndex].category,
    batchNumber: req.body.batchNumber ?? db.medicines[medIndex].batchNumber,
    expiryDate: req.body.expiryDate ?? db.medicines[medIndex].expiryDate,
    purchaseCost: Number(req.body.purchaseCost) ?? db.medicines[medIndex].purchaseCost,
    sellingPrice: Number(req.body.sellingPrice) ?? db.medicines[medIndex].sellingPrice,
    qtyAvailable: Number(req.body.qtyAvailable) ?? db.medicines[medIndex].qtyAvailable,
    minQtyThreshold: Number(req.body.minQtyThreshold) ?? db.medicines[medIndex].minQtyThreshold,
  };

  const updatedMed = db.medicines[medIndex];
  
  // Re-evaluate notification constraints
  if (updatedMed.qtyAvailable <= updatedMed.minQtyThreshold) {
    db.notifications.unshift({
      id: `notif_low_${updatedMed.id}_${Date.now()}`,
      type: 'low_stock',
      message: `Warning: ${updatedMed.name} quantity fell/is below safety threshold. Currently ${updatedMed.qtyAvailable} tablets.`,
      date: new Date().toISOString(),
      read: false
    });
  }

  saveDbState(db);
  res.json({ success: true, medicine: updatedMed });
});

// Delete medicine
app.delete("/api/medicine/:id", (req, res) => {
  const db = getDbState();
  const med = db.medicines.find(m => m.id === req.params.id);
  if (!med) {
    return res.status(404).json({ error: "Medicine not found" });
  }
  db.medicines = db.medicines.filter(m => m.id !== req.params.id);
  saveDbState(db);
  res.json({ success: true });
});

// Register supplier
app.post("/api/supplier", (req, res) => {
  const db = getDbState();
  const newSup: Supplier = {
    id: `sup_${Date.now()}`,
    name: req.body.name,
    contactPerson: req.body.contactPerson || "",
    phoneNumber: req.body.phoneNumber || "",
    email: req.body.email || "",
    address: req.body.address || ""
  };
  
  db.suppliers.push(newSup);
  saveDbState(db);
  res.status(201).json({ success: true, supplier: newSup });
});

// Delete supplier
app.delete("/api/supplier/:id", (req, res) => {
  const db = getDbState();
  db.suppliers = db.suppliers.filter(s => s.id !== req.params.id);
  saveDbState(db);
  res.json({ success: true });
});

// Create sale (auto stock deduction)
app.post("/api/sale", (req, res) => {
  const db = getDbState();
  const { items, discount, paymentMethod, employeeName } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "No items selected for sale" });
  }

  const saleItems = [];
  let subtotal = 0;
  
  // Deduct stock
  for (const item of items) {
    const medIndex = db.medicines.findIndex(m => m.id === item.medicineId);
    if (medIndex === -1) {
      return res.status(404).json({ error: `Medicine ${item.name} not found` });
    }
    
    const med = db.medicines[medIndex];
    if (med.qtyAvailable < item.qtySold) {
      return res.status(400).json({ error: `Insufficient stock for ${med.name}. Available: ${med.qtyAvailable}, Requested: ${item.qtySold}` });
    }
    
    // Deduct stock
    db.medicines[medIndex].qtyAvailable -= item.qtySold;
    
    const itemTotal = med.sellingPrice * item.qtySold;
    subtotal += itemTotal;
    
    saleItems.push({
      medicineId: med.id,
      medicineName: med.name,
      batchNumber: med.batchNumber,
      qtySold: item.qtySold,
      unitPrice: med.sellingPrice,
      lineTotal: itemTotal
    });

    // Check if drops below safety threshold
    if (db.medicines[medIndex].qtyAvailable <= db.medicines[medIndex].minQtyThreshold) {
      db.notifications.unshift({
        id: `notif_low_${med.id}_${Date.now()}`,
        type: 'low_stock',
        message: `Stock critical alert for ${med.name}! Available stock is now down to ${db.medicines[medIndex].qtyAvailable} units.`,
        date: new Date().toISOString(),
        read: false
      });
    }
  }

  const activeDiscount = Number(discount) || 0;
  const taxableAmount = Math.max(0, subtotal - activeDiscount);
  const tax = Math.round((taxableAmount * 0.13) * 100) / 100; // standard 13% VAT in Nepal
  const netTotal = Math.round((taxableAmount + tax) * 100) / 100;

  const newSale: Sale = {
    id: `sale_${Date.now()}`,
    invoiceNumber: `INV-2026-${String(db.sales.length + 1).padStart(4, '0')}`,
    saleDate: new Date().toISOString(),
    items: saleItems,
    subtotal,
    discount: activeDiscount,
    tax,
    netTotal,
    paymentMethod: paymentMethod || 'cash',
    employeeId: 'usr_logged',
    employeeName: employeeName || 'Staff Member'
  };

  db.sales.push(newSale);

  db.notifications.unshift({
    id: `notif_sale_${newSale.id}`,
    type: 'sales_summary',
    message: `New sale transaction recorded: ${newSale.invoiceNumber}. Total: रू ${newSale.netTotal} (${newSale.paymentMethod.toUpperCase()}).`,
    date: new Date().toISOString(),
    read: false
  });

  saveDbState(db);
  res.status(201).json({ success: true, sale: newSale });
});

// Record purchase (updates stock automatically)
app.post("/api/purchase", (req, res) => {
  const db = getDbState();
  const { supplierId, items } = req.body;
  
  const supplier = db.suppliers.find(s => s.id === supplierId);
  if (!supplier) {
    return res.status(404).json({ error: "Supplier not registered in system" });
  }

  const purchaseItems = [];
  let totalCost = 0;

  for (const item of items) {
    const medIndex = db.medicines.findIndex(m => m.id === item.medicineId);
    if (medIndex === -1) {
      return res.status(404).json({ error: `Medicine not found` });
    }
    
    // Add stock
    db.medicines[medIndex].qtyAvailable += Number(item.qtyPurchased);
    
    const lineTotal = Number(item.qtyPurchased) * Number(item.unitCost);
    totalCost += lineTotal;
    
    purchaseItems.push({
      medicineId: db.medicines[medIndex].id,
      medicineName: db.medicines[medIndex].name,
      qtyPurchased: Number(item.qtyPurchased),
      unitCost: Number(item.unitCost),
      batchNumber: db.medicines[medIndex].batchNumber,
      expiryDate: db.medicines[medIndex].expiryDate,
      lineTotal
    });
  }

  const newPurchase: Purchase = {
    id: `pur_${Date.now()}`,
    orderNumber: `PO-2026-${String(db.purchases.length + 1).padStart(3, '0')}`,
    purchaseDate: new Date().toISOString(),
    supplierId: supplier.id,
    supplierName: supplier.name,
    items: purchaseItems,
    totalCost,
    paymentStatus: 'paid'
  };

  db.purchases.push(newPurchase);
  
  db.notifications.unshift({
    id: `notif_purch_${newPurchase.id}`,
    type: 'sales_summary',
    message: `Received purchase order ${newPurchase.orderNumber} from ${supplier.name}. Instantly credited to stock.`,
    date: new Date().toISOString(),
    read: false
  });

  saveDbState(db);
  res.status(201).json({ success: true, purchase: newPurchase });
});

// Clear/read notification
app.put("/api/notification/:id/read", (req, res) => {
  const db = getDbState();
  const index = db.notifications.findIndex(n => n.id === req.params.id);
  if (index !== -1) {
    db.notifications[index].read = true;
    saveDbState(db);
  }
  res.json({ success: true });
});

// Mark all notifications read
app.post("/api/notification/read-all", (req, res) => {
  const db = getDbState();
  db.notifications.forEach(n => n.read = true);
  saveDbState(db);
  res.json({ success: true });
});

// User simulated login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  
  // Accept standard quick logins
  const user = SEED_USERS.find(u => u.username === username);
  if (user) {
    return res.json({
      success: true,
      token: "simulated_jwt_token_for_smart_pharm_manager_9841",
      user
    });
  }
  
  // Standard demo owner fallback
  if (username === "owner") {
    return res.json({
      success: true,
      token: "simulated_jwt_token_for_smart_pharm_manager_9841",
      user: SEED_USERS[0]
    });
  } else if (username === "cashier" || username === "ashok") {
    return res.json({
      success: true,
      token: "simulated_jwt_token_for_smart_pharm_manager_9842",
      user: SEED_USERS[1]
    });
  }

  return res.status(401).json({ error: "Invalid username or password" });
});

// AI Assistant endpoint using Google GenAI
app.post("/api/ai/ask", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Empty query sent" });
  }

  const db = getDbState();

  // Compute stats as simple pre-grounding context to make the AI extremely smart and fast
  const lowStockItems = db.medicines.filter(m => m.qtyAvailable <= m.minQtyThreshold);
  const expiringSoonItems = db.medicines.filter(m => {
    const exp = new Date(m.expiryDate);
    const limit = new Date("2026-08-30"); // Imminent limit (90 days from May 30, 2026)
    return exp <= limit;
  });

  // Calculate financials of May 2026
  let totalSalesVal = 0;
  let totalCostVal = 0;
  
  db.sales.forEach(s => {
    totalSalesVal += s.netTotal;
    s.items.forEach(itm => {
      // Look up purchase cost to subtract profit
      const originMed = db.medicines.find(m => m.id === itm.medicineId);
      const unitPurCost = originMed ? originMed.purchaseCost : 0;
      totalCostVal += (unitPurCost * itm.qtySold);
    });
  });

  const estimatedProfit = Math.round((totalSalesVal - totalCostVal) * 100) / 100;

  // Render the current system database into clear structured state text
  const stateContext = `
SYSTEM DB STATE (Current Time: 2026-05-30)
------------------------------------------
Active Medicines Inventory:
${db.medicines.map(m => `- ${m.name} [ID: ${m.id}]: Category: ${m.category}, Batch: ${m.batchNumber}, Expiry: ${m.expiryDate}, Stock: ${m.qtyAvailable} (Threshold: ${m.minQtyThreshold}), Purchase Cost: $${m.purchaseCost}, Selling Price: $${m.sellingPrice}`).join("\n")}

Registered Suppliers:
${db.suppliers.map(s => `- ${s.name} (${s.contactPerson}, Phone: ${s.phoneNumber})`).join("\n")}

Recent Sales Summary:
Total transactions count: ${db.sales.length}
Today's Date: 2026-05-30
Total Sales Value for may-2026 (net amount in Nu): रू ${totalSalesVal}
Estimated Profit margins (Sales - COGS): रू ${estimatedProfit}
Low Stock Items Count: ${lowStockItems.length}
Expiring Medicines Count: ${expiringSoonItems.length}

Detailed Warning Items:
Low Stock: [${lowStockItems.map(m => `${m.name} is at ${m.qtyAvailable}/${m.minQtyThreshold} units`).join(", ")}]
Imminent Expiries (within 90 days from 2026-05-30): [${expiringSoonItems.map(m => `${m.name} expires ${m.expiryDate}`).join(", ")}]
`;

  try {
    const systemPrompt = `You are "Smart Pharmacy AI Assistant", an advanced clinical pharmacy business consultant and analytical expert for small-to-medium pharmacy owners in Nepal.
Using the structured database context provided below, deliver direct, concise, completely accurate answers and pharmaceutical business suggestions.
Ground every number and recommendation directly onto the real database values provided.
Explain findings in standard English (using Nepalese Rupee symbol "रू" or "NPR" where applicable).
Do not generate generic or hallucinated metrics. Be highly prescriptive and helpful.
Use bullet points for easy scanning by busy shop operators. Keep formatting clean with standard markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { text: `DATABASE STATE:\n${stateContext}` },
        { text: `USER QUESTION:\n${query}` }
      ],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3,
      }
    });

    const reply = response.text || "Cannot read recommendation. Please try again.";
    return res.json({ reply });
  } catch (err: any) {
    console.error("Gemini AI API Call failed:", err);
    return res.json({ 
      error: true,
      reply: `Smart Pharmacy AI is temporarily offline, but here is a direct system query to answer your question:
      
- **Financial Status**: Cumulative Sales: रू ${totalSalesVal}, Calculated profit margins: रू ${estimatedProfit}.
- **Low Stock Warns**: ${lowStockItems.length} items require urgent replenishment: ${lowStockItems.map(m => `${m.name} (${m.qtyAvailable} left)`).join(", ")}.
- **Expiring items**: ${expiringSoonItems.length} items require proactive discount clearance or returns: ${expiringSoonItems.map(m => `${m.name} on ${m.expiryDate}`).join(", ")}.`
    });
  }
});


// Set up Vite development server as a middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Pharmacy Manager is booting at http://localhost:${PORT}`);
  });
}

startServer();
