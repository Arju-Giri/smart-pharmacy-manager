import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Truck, 
  Sparkle, 
  BarChart3, 
  Bell, 
  Check, 
  AlertTriangle, 
  Calendar, 
  DollarSign, 
  Plus, 
  Search, 
  Printer, 
  TrendingUp, 
  LogOut, 
  Languages, 
  User as UserIcon, 
  BookOpen, 
  Loader2, 
  Send, 
  Archive, 
  ShieldAlert, 
  CheckCircle2, 
  UserCheck,
  Building,
  ArrowUpRight,
  Filter,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { Medicine, Supplier, Sale, Purchase, AppNotification, User } from './types';

// Nepalese Translation dictionary for local pharmacy managers
const translations = {
  en: {
    title: "Smart Pharmacy Manager",
    ownerMode: "Owner Mode",
    staffMode: "Staff Mode",
    dashboard: "Dashboard",
    inventory: "Inventory",
    posSales: "Sales & Billing",
    purchases: "Purchases",
    suppliers: "Suppliers List",
    aiAssistant: "AI Business Advisory",
    reports: "Audit & Reports",
    logout: "Log Out",
    todaySales: "Today's Revenue",
    todaySalesDesc: "Cash, Card, eSewa and Khalti",
    weeklySales: "Weekly Volume",
    monthlySales: "Monthly Gross",
    profitMargin: "Estimated Net Profit",
    lowStockWarn: "Low Stock Items",
    expiringWarn: "Near Expiry Alerts",
    nepalVatDesc: "All billing includes standard 13% Nepal VAT",
    searchMedPlaceholder: "Search medicine by name, formulation or category...",
    addMedicine: "Add New Medicine",
    editMedicine: "Edit Medicine Details",
    deleteConfirm: "Are you sure you want to delete this item?",
    quickQueries: "Quick Business Inquiries for AI Assistant",
    pharmacistName: "Active Pharmacist",
    currencySymbol: "रू",
    billingTab: "New Tax Invoice",
    recentSales: "Recent Sales Transactions",
    actionSuccess: "Operation completed successfully!",
    authTitle: "Smart Pharmacy Portal Login",
    authSubtitle: "SaaS Enterprise Pharmacy Platform for Nepal",
    selectUserType: "Quick Identity Presets for Demo Evaluation",
    usernameLabel: "Operator Username",
    passwordLabel: "Security PIN / Password",
    loginBtn: "Sign In securely",
    nepalTaxInvoice: "TAX INVOICE (नेपाल कर बीजक)",
    vatRegNumber: "PAN/VAT No: 601248593",
    customerCopy: "Customer Copy",
    subtotal: "Sub Total",
    discount: "Discount",
    vatAmount: "VAT (13%)",
    netPayable: "Net Payable",
    paymentMethod: "Payment Mode",
    cashier: "Served By",
    lowStockThreshold: "Low Stock Trigger Limit",
    batchNumber: "Batch ID",
    expiryDate: "Expiry Date",
    purchaseCost: "Wholesale Purchase Cost",
    sellingPrice: "Public Selling Price",
    stockAvailable: "Stock Available",
    medicineName: "Medicine / Trade Name",
    category: "Therapeutic Category",
    saveChange: "Save Changes",
    addNewSup: "Register New Supplier",
    supplierLabel: "Wholesale Supplier Partner",
    recordPurchaseOrder: "Record Inward Purchase Batch",
    selectSupplier: "Select Supplier Distributary"
  },
  ne: {
    title: "स्मार्ट फार्मेसी प्रबन्धक",
    ownerMode: "मालिक मोड (Owner)",
    staffMode: "कर्मचारी मोड (Staff)",
    dashboard: "मुख्य ड्यासबोर्ड",
    inventory: "औषधि मौज्दात (Inventory)",
    posSales: "बिक्री तथा बिलिङ (POS)",
    purchases: "औषधि खरिद",
    suppliers: "वितरकहरू (Suppliers)",
    aiAssistant: "AI व्यापार सल्लाहकार",
    reports: "रिपोर्ट तथा विश्लेषण",
    logout: "लग-आउट",
    todaySales: "आजको जम्मा बिक्री",
    todaySalesDesc: "नगद, कार्ड, ईसेवा र खल्ती",
    weeklySales: "यो हप्ताको बिक्री",
    monthlySales: "यो महिनाको बिक्री",
    profitMargin: "अनुमानित खुद नाफा",
    lowStockWarn: "न्यून मौज्दात औषधि",
    expiringWarn: "म्याद सकिन लागेका",
    nepalVatDesc: "सबै बिलहरूमा नियमानुसार १३% VAT जोडिएको छ",
    searchMedPlaceholder: "औषधिको नाम वा वर्ग अनुसार खोज्नुहोस्...",
    addMedicine: "नयाँ औषधि थप्नुहोस्",
    editMedicine: "विवरण परिमार्जन",
    deleteConfirm: "के तपाईं यो औषधि हटाउन चाहनुहुन्छ?",
    quickQueries: "AI लाई सोध्नुहोस् (द्रुत प्रश्नहरू)",
    pharmacistName: "सक्रिय फर्मासिस्ट",
    currencySymbol: "रू",
    billingTab: "नयाँ कर बीजक (Invoice)",
    recentSales: "हालैका बिक्री कारोबारहरू",
    actionSuccess: "कार्य सफलतापूर्वक सम्पन्न भयो!",
    authTitle: "स्मार्ट फार्मेसी पोर्टल लगइन",
    authSubtitle: "नेपालको पहिलो क्लाउड फार्मेसी व्यवस्थापन प्रविधि",
    selectUserType: "सजिलो लगइन छनोट गर्नुहोस्",
    usernameLabel: "प्रयोगकर्ता नाम",
    passwordLabel: "सुरक्षा पिन नम्बर",
    loginBtn: "प्रणालीमा प्रवेश गर्नुहोस्",
    nepalTaxInvoice: "कर बीजक (TAX INVOICE)",
    vatRegNumber: "स्थायी लेखा नम्बर: ६०१२४८५९३",
    customerCopy: "ग्राहक प्रतिलिपि",
    subtotal: "जम्मा रकम",
    discount: "छुट",
    vatAmount: "मूल्य अभिवृद्धि कर (१३%)",
    netPayable: "सफा भुक्तानी रकम",
    paymentMethod: "भुक्तानीको माध्यम",
    cashier: "बीजक जारी गर्ने",
    lowStockThreshold: "खतरा मौज्दात सीमा",
    batchNumber: "ब्याच नम्बर",
    expiryDate: "म्याद सकिने मिति",
    purchaseCost: "खरिद लागत मूल्य",
    sellingPrice: "बिक्री खुद्रा मूल्य (MRP)",
    stockAvailable: "उपलब्ध परिमाण",
    medicineName: "औषधिको ब्रान्ड नाम",
    category: "औषधिको वर्गीकरण",
    saveChange: "विवरण सुरक्षित गर्नुहोस्",
    addNewSup: "नयाँ वितरक दर्ता गर्नुहोस्",
    supplierLabel: "औषधि आपूर्तिकर्ता / वितरक",
    recordPurchaseOrder: "आपूर्तिकर्ताबाट नयाँ खरिद दाखिला",
    selectSupplier: "वितरक छनोट गर्नुहोस्"
  }
};

export default function App() {
  // Localization state
  const [lang, setLang] = useState<'en' | 'ne'>('en');
  const t = translations[lang];

  // User auth state
  const [user, setUser] = useState<User | null>(null);
  const [usernameInput, setUsernameInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Primary database state
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'pos' | 'purchases' | 'suppliers' | 'ai' | 'reports'>('dashboard');

  // Search filter inputs
  const [medSearch, setMedSearch] = useState('');
  const [medCategoryFilter, setMedCategoryFilter] = useState('all');

  // Interactive Modals and Editors
  const [showAddMedModal, setShowAddMedModal] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);
  const [showAddSupplierModal, setShowAddSupplierModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Sale | null>(null);

  // Form Fields for Medicine Insertion/Update
  const [medName, setMedName] = useState('');
  const [medCategory, setMedCategory] = useState('');
  const [medBatch, setMedBatch] = useState('');
  const [medExpiry, setMedExpiry] = useState('2027-12-31');
  const [medCost, setMedCost] = useState(0);
  const [medPrice, setMedPrice] = useState(0);
  const [medQty, setMedQty] = useState(100);
  const [medThreshold, setMedThreshold] = useState(30);

  // Form Fields for Supplier Insertion
  const [supName, setSupName] = useState('');
  const [supContact, setSupContact] = useState('');
  const [supPhone, setSupPhone] = useState('');
  const [supEmail, setSupEmail] = useState('');
  const [supAddress, setSupAddress] = useState('');

  // Form states for Recording Inward purchase: Map of medicineId -> incoming quantity, step prices
  const [activePurchaseSupplier, setActivePurchaseSupplier] = useState('');
  const [purchaseBasket, setPurchaseBasket] = useState<Array<{ medicineId: string; qtyPurchased: number; unitCost: number }>>([]);

  // Active POS basket
  const [posBasket, setPosBasket] = useState<Array<{ medicine: Medicine; qtySold: number }>>([]);
  const [posDiscount, setPosDiscount] = useState<number>(0);
  const [posPaymentMethod, setPosPaymentMethod] = useState<'cash' | 'card' | 'e-sewa' | 'khalti'>('cash');

  // AI Advisory section
  const [aiQuery, setAiQuery] = useState('');
  const [aiLogs, setAiLogs] = useState<Array<{ sender: 'user' | 'assistant' | 'system'; text: string; time: string }>>([
    {
      sender: 'assistant',
      text: "नमस्ते! I am your Smart Pharmacy AI business advisor. Ask me anything about stock health, sales margins, upcoming expiries, reordering triggers, or this month's estimated pharmacy profit in Nepal.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [aiThinking, setAiThinking] = useState(false);

  // Quick action success notification bubble
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Trigger toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Fetch complete real-time server database state
  const refreshState = async () => {
    try {
      const response = await fetch('/api/state');
      const data = await response.json();
      if (data) {
        setMedicines(data.medicines || []);
        setSuppliers(data.suppliers || []);
        setSales(data.sales || []);
        setPurchases(data.purchases || []);
        setNotifications(data.notifications || []);
      }
    } catch (e) {
      console.error("Error connecting to server backend system:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshState();
    
    // Check if session payload is stored inside Client state
    const cachedUser = localStorage.getItem('smart_pharmacy_user');
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser));
      } catch (err) {
        localStorage.removeItem('smart_pharmacy_user');
      }
    }
  }, []);

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        localStorage.setItem('smart_pharmacy_user', JSON.stringify(data.user));
        triggerToast(`Welcome back, ${data.user.fullName}! Connected securely.`);
      } else {
        setAuthError(data.error || "Authentication verification failed.");
      }
    } catch (err) {
      setAuthError("Network server authentication failure.");
    }
  };

  const handleQuickLogin = async (role: 'owner' | 'employee') => {
    const un = role === 'owner' ? 'owner' : 'ashok';
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: un, password: 'pin_number_demo' })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        localStorage.setItem('smart_pharmacy_user', JSON.stringify(data.user));
        triggerToast(`Authenticated as demo ${data.user.fullName} (${data.user.role.toUpperCase()})`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('smart_pharmacy_user');
    triggerToast("Logged out of session.");
  };

  // Medicine Operations
  const handleSaveMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName) {
      triggerToast("Error: Medicine Name required!");
      return;
    }

    const payload = {
      name: medName,
      category: medCategory,
      batchNumber: medBatch,
      expiryDate: medExpiry,
      purchaseCost: Number(medCost),
      sellingPrice: Number(medPrice),
      qtyAvailable: Number(medQty),
      minQtyThreshold: Number(medThreshold)
    };

    try {
      let res;
      if (editingMed) {
        res = await fetch(`/api/medicine/${editingMed.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/medicine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        triggerToast(editingMed ? "Medicine item updated!" : "Medicine batch entered successfully!");
        setShowAddMedModal(false);
        setEditingMed(null);
        
        // Reset inputs
        setMedName('');
        setMedCategory('');
        setMedBatch('');
        setMedExpiry('2027-12-31');
        setMedCost(0);
        setMedPrice(0);
        setMedQty(100);
        setMedThreshold(30);

        refreshState();
      } else {
        const errData = await res.json();
        triggerToast(`Error: ${errData.error || "Save rejected"}`);
      }
    } catch (err) {
      triggerToast("Server response failure.");
    }
  };

  const handleEditMedInit = (med: Medicine) => {
    setEditingMed(med);
    setMedName(med.name);
    setMedCategory(med.category);
    setMedBatch(med.batchNumber);
    setMedExpiry(med.expiryDate);
    setMedCost(med.purchaseCost);
    setMedPrice(med.sellingPrice);
    setMedQty(med.qtyAvailable);
    setMedThreshold(med.minQtyThreshold);
    setShowAddMedModal(true);
  };

  const handleDeleteMed = async (id: string) => {
    if (!confirm(t.deleteConfirm)) return;
    try {
      const res = await fetch(`/api/medicine/${id}`, { method: 'DELETE' });
      if (res.ok) {
        triggerToast("Medicine registration deleted.");
        refreshState();
      }
    } catch (e) {
      triggerToast("Failed to delete medicine.");
    }
  };

  // Supplier Operations
  const handleSaveSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName) return;

    try {
      const res = await fetch('/api/supplier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: supName,
          contactPerson: supContact,
          phoneNumber: supPhone,
          email: supEmail,
          address: supAddress
        })
      });

      if (res.ok) {
        triggerToast("New wholesale supplier registered successfully.");
        setShowAddSupplierModal(false);
        // Reset
        setSupName('');
        setSupContact('');
        setSupPhone('');
        setSupEmail('');
        setSupAddress('');
        refreshState();
      }
    } catch (err) {
      triggerToast("Error saving supplier.");
    }
  };

  // Recording inward purchase order from distributed suppliers
  const handleAddToPurchaseBasket = (medId: string) => {
    if (!medId) return;
    const medExist = medicines.find(m => m.id === medId);
    if (!medExist) return;

    // Check if state already has item
    const duplicate = purchaseBasket.find(i => i.medicineId === medId);
    if (duplicate) return;

    setPurchaseBasket([...purchaseBasket, {
      medicineId: medId,
      qtyPurchased: 100,
      unitCost: medExist.purchaseCost
    }]);
  };

  const handleUpdatePurchaseBasket = (index: number, key: 'qtyPurchased' | 'unitCost', newVal: number) => {
    const updated = [...purchaseBasket];
    updated[index] = {
      ...updated[index],
      [key]: newVal
    };
    setPurchaseBasket(updated);
  };

  const handleRemoveFromPurchaseBasket = (index: number) => {
    setPurchaseBasket(purchaseBasket.filter((_, i) => i !== index));
  };

  const handleCheckoutPurchase = async () => {
    if (!activePurchaseSupplier) {
      alert("Please select a registered supplier distibutory first.");
      return;
    }
    if (purchaseBasket.length === 0) {
      alert("Choose at least one medicine item to intake.");
      return;
    }

    try {
      const res = await fetch('/api/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplierId: activePurchaseSupplier,
          items: purchaseBasket
        })
      });

      if (res.ok) {
        triggerToast(`Inward Purchase recorded! Pharmacy inventory credited successfully.`);
        setPurchaseBasket([]);
        setShowPurchaseModal(false);
        refreshState();
      } else {
        const ed = await res.json();
        alert(`Failed to commit: ${ed.error}`);
      }
    } catch (err) {
      triggerToast("Failed checkout inward stock.");
    }
  };

  // Sales (POS) Operations
  const handleAddToSaleBasket = (med: Medicine) => {
    if (med.qtyAvailable <= 0) {
      triggerToast(`Error: ${med.name} is completely out of stock!`);
      return;
    }

    const existingIndex = posBasket.findIndex(item => item.medicine.id === med.id);
    if (existingIndex !== -1) {
      const currentInCart = posBasket[existingIndex].qtySold;
      if (currentInCart >= med.qtyAvailable) {
        triggerToast(`Stock Limit: Only ${med.qtyAvailable} tablets in shelf!`);
        return;
      }
      const updated = [...posBasket];
      updated[existingIndex].qtySold += 1;
      setPosBasket(updated);
    } else {
      setPosBasket([...posBasket, { medicine: med, qtySold: 1 }]);
    }
    triggerToast(`Added ${med.name} to tax bill.`);
  };

  const handleUpdateSaleQty = (index: number, requestedQty: number) => {
    const target = posBasket[index];
    const absNewVal = Math.max(1, requestedQty);
    if (absNewVal > target.medicine.qtyAvailable) {
      triggerToast(`Insufficient Stock! Shelf only holds ${target.medicine.qtyAvailable} units.`);
      const updated = [...posBasket];
      updated[index].qtySold = target.medicine.qtyAvailable;
      setPosBasket(updated);
    } else {
      const updated = [...posBasket];
      updated[index].qtySold = absNewVal;
      setPosBasket(updated);
    }
  };

  const handleRemoveFromSaleBasket = (index: number) => {
    setPosBasket(posBasket.filter((_, i) => i !== index));
  };

  const handleCheckoutSale = async () => {
    if (posBasket.length === 0) {
      triggerToast("Bill Basket is empty!");
      return;
    }

    const itemsPayload = posBasket.map(item => ({
      medicineId: item.medicine.id,
      qtySold: item.qtySold,
      name: item.medicine.name
    }));

    try {
      const res = await fetch('/api/sale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: itemsPayload,
          discount: posDiscount,
          paymentMethod: posPaymentMethod,
          employeeName: user?.fullName || 'Cashier Desk 1'
        })
      });

      const result = await res.json();
      if (res.ok && result.success) {
        triggerToast("Tax Invoice successfully recorded! Generating physical bill...");
        setSelectedInvoice(result.sale);
        setPosBasket([]);
        setPosDiscount(0);
        refreshState();
      } else {
        alert(result.error || "Cannot process sale.");
      }
    } catch (e) {
      triggerToast("Error checkout transaction.");
    }
  };

  // Write manual print option
  const triggerPrintBill = () => {
    window.print();
  };

  // Notification clear handler
  const handleReadNotify = async (id: string) => {
    try {
      const res = await fetch(`/api/notification/${id}/read`, { method: 'PUT' });
      if (res.ok) {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleReadAllNotify = async () => {
    try {
      const res = await fetch('/api/notification/read-all', { method: 'POST' });
      if (res.ok) {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
        triggerToast("All alerts cleared.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // AI query post handler
  const handleAskAI = async (e?: React.FormEvent, customStr?: string) => {
    if (e) e.preventDefault();
    const queryStr = customStr || aiQuery;
    if (!queryStr.trim()) return;

    const userMessageTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAiLogs(prev => [...prev, { sender: 'user', text: queryStr, time: userMessageTime }]);
    setAiQuery('');
    setAiThinking(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryStr })
      });
      const data = await res.json();
      
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setAiLogs(prev => [...prev, { sender: 'assistant', text: data.reply || "No insights found.", time: replyTime }]);
    } catch (err) {
      const errorTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setAiLogs(prev => [...prev, { sender: 'system', text: "Error fetching advice from AI model. Please verify your API Key setting in settings panel.", time: errorTime }]);
    } finally {
      setAiThinking(false);
    }
  };

  // Statistics calculation for Dashboard
  const calculateDashboardStats = () => {
    // Current Local reference date is May 30, 2026
    const todayStr = "2026-05-30";
    
    let todaySalesSum = 0;
    let todaySalesCount = 0;
    let weeklySalesSum = 0;
    let monthlySalesSum = 0;
    
    // We can also calculate profit. Profit = soldPrice - purchaseCost
    let monthlyGrossCost = 0;

    sales.forEach(s => {
      const saleDateStr = s.saleDate.split('T')[0];
      
      if (saleDateStr === todayStr) {
        todaySalesSum += s.netTotal;
        todaySalesCount += 1;
      }
      
      // Since demo local time is 2026-05-30, let's treat anything from May 24, 2026 onwards as this week
      const saleTime = new Date(s.saleDate).getTime();
      const weekAgoTime = new Date("2026-05-24").getTime();
      const monthStart = new Date("2026-05-01").getTime();

      if (saleTime >= weekAgoTime) {
        weeklySalesSum += s.netTotal;
      }
      if (saleTime >= monthStart) {
        monthlySalesSum += s.netTotal;
        
        // Sum up original costs for profit margin calculation
        s.items.forEach(itm => {
          const originMed = medicines.find(m => m.id === itm.medicineId);
          const cost = originMed ? originMed.purchaseCost : 0;
          monthlyGrossCost += (cost * itm.qtySold);
        });
      }
    });

    const lowStockCount = medicines.filter(m => m.qtyAvailable <= m.minQtyThreshold).length;
    
    // Expiring within next 90 days from May 30, 2026 (Aug 30, 2026)
    const limitDate = new Date("2026-08-30").getTime();
    const expiringCount = medicines.filter(m => {
      const medExp = new Date(m.expiryDate).getTime();
      return medExp <= limitDate;
    }).length;

    const estimatedProfitVal = Math.max(0, monthlySalesSum - monthlyGrossCost);

    return {
      todaySales: Math.round(todaySalesSum * 100) / 100,
      todaySalesCount,
      weeklySales: Math.round(weeklySalesSum * 100) / 100,
      monthlySales: Math.round(monthlySalesSum * 100) / 100,
      monthlyProfit: Math.round(estimatedProfitVal * 100) / 100,
      lowStockCount,
      expiringCount
    };
  };

  const stats = calculateDashboardStats();
  const unreadNotifications = notifications.filter(n => !n.read);

  // Filter medicines list based on search/category
  const filteredMedicines = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(medSearch.toLowerCase()) || 
                          m.category.toLowerCase().includes(medSearch.toLowerCase()) ||
                          m.batchNumber.toLowerCase().includes(medSearch.toLowerCase());
    const matchesCategory = medCategoryFilter === 'all' || m.category === medCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Extract list of all unique categories from medicines for dropdown filters
  const categoriesList = Array.from(new Set(medicines.map(m => m.category)));

  // If loading...
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 text-emerald-600 animate-spin" />
          <p className="text-slate-600 font-medium">Smart Pharmacy Manager is loading analytical data...</p>
        </div>
      </div>
    );
  }

  // If not logged in, render beautiful medical themed login portal
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
        {/* Visual Brand Left Panel */}
        <div className="md:w-1/2 bg-gradient-to-br from-emerald-700 via-teal-800 to-cyan-900 text-white p-12 flex flex-col justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
              <Sparkle className="h-8 w-8 text-emerald-300" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">Smart Pharmacy Manager</span>
          </div>

          <div className="my-auto space-y-6 max-w-lg py-12">
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-400/25">
              Nepal Pharmaceutical Standard SaaS
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Cloud-driven business intelligence for local pharmacies.
            </h1>
            <p className="text-emerald-100 font-sans leading-relaxed text-base">
              Say goodbye to legacy ledgers. Track sales with automatic inventory deduction, generate compliant 13% tax bills, forecast expiry schedules, and consult our built-in Gemini Assistant for actionable profit optimizations.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-400/10">
              <div>
                <p className="text-emerald-300 text-sm">Target Operators</p>
                <p className="text-white font-medium text-sm">Nepal Pharmacy Owners</p>
              </div>
              <div>
                <p className="text-emerald-300 text-sm">Dual Language</p>
                <p className="text-white font-medium text-sm">English + नेपाली अनुवाद</p>
              </div>
            </div>
          </div>

          <div className="text-xs text-teal-200/60 font-mono">
            Smart Pharmacy Enterprise SaaS v1.0.4 • Nepal National Drug Registry Schema Enabled
          </div>
        </div>

        {/* Auth form Panel */}
        <div className="md:w-1/2 bg-white flex flex-col justify-center p-8 md:p-16">
          <div className="max-w-md mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
              <span className="text-slate-400 text-xs font-semibold tracking-wider uppercase">Portal Access</span>
              <button 
                onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
                className="flex items-center space-x-1 text-xs text-slate-500 hover:text-emerald-600 bg-slate-100 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg transition-colors border border-slate-200"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'नेपाली अनुवाद' : 'English'}</span>
              </button>
            </div>

            <h2 className="text-2xl font-display font-bold text-slate-800">{t.authTitle}</h2>
            <p className="text-slate-500 text-sm mt-1 mb-8">{t.authSubtitle}</p>

            {authError && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-start space-x-2 rounded-r-lg">
                <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">{t.usernameLabel}</label>
                <input 
                  type="text" 
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="e.g. owner or cashier"
                  className="w-full px-4 py-3 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl outline-none placeholder:text-slate-300 font-sans transition-shadow"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">{t.passwordLabel}</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl outline-none placeholder:text-slate-300 font-sans transition-shadow"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl transition-all shadow-md shadow-emerald-600/15"
              >
                {t.loginBtn}
              </button>
            </form>

            <div className="relative my-8 text-center text-xs text-slate-400 font-semibold uppercase tracking-wider">
              <span className="bg-white px-4 relative z-10">{t.selectUserType}</span>
              <div className="absolute w-full h-[1px] bg-slate-100 top-1/2 left-0"></div>
            </div>

            {/* Quick Demo logins */}
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleQuickLogin('owner')}
                className="flex items-center justify-center space-x-2 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/45 p-3 rounded-xl text-left transition-all"
              >
                <UserCheck className="h-4 w-4 text-emerald-600" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-800">Pharmacy Owner</p>
                  <p className="text-slate-400">Arjun (Owner Mode)</p>
                </div>
              </button>

              <button 
                onClick={() => handleQuickLogin('employee')}
                className="flex items-center justify-center space-x-2 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/45 p-3 rounded-xl text-left transition-all"
              >
                <UserIcon className="h-4 w-4 text-emerald-600" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-800">Staff Recipient</p>
                  <p className="text-slate-400">Ashok (Cashier Mode)</p>
                </div>
              </button>
            </div>
            
            <p className="text-center text-xs text-slate-400 mt-10">
              Compliance with Nepal Health Ministry & Inland Revenue Department standards.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // RENDER MAIN APPLICATION INTERFACE
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row antialiased select-none font-sans">
      
      {/* LEFT STATIC NAVIGATION RAIL */}
      <aside className="w-full md:w-64 bg-slate-900 text-white shrink-0 flex flex-col border-r border-slate-800 print:hidden justify-between">
        <div className="p-6">
          <div className="flex items-center space-x-2.5 mb-8">
            <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
              <Sparkle className="h-5 w-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-medium text-md tracking-tight block">Smart Pharmacy</span>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase block">SaaS Nepal Edition</span>
            </div>
          </div>

          {/* User profile capsule card */}
          <div className="bg-slate-800/50 rounded-xl p-3 mb-6 border border-slate-700/40">
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white uppercase text-sm">
                {user.fullName.charAt(0)}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-200 truncate">{user.fullName}</p>
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold ${user.role === 'owner' ? 'bg-amber-400/10 text-amber-300' : 'bg-blue-400/10 text-blue-300'}`}>
                  {user.role === 'owner' ? t.ownerMode : t.staffMode}
                </span>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'dashboard' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              <span>{t.dashboard}</span>
            </button>

            <button 
              onClick={() => setActiveTab('inventory')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'inventory' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <Package className="h-4 w-4 shrink-0" />
              <span>{t.inventory}</span>
              {stats.lowStockCount > 0 && (
                <span className="ml-auto bg-amber-500 text-slate-900 font-bold text-[10px] py-0.5 px-1.5 rounded-full">
                  {stats.lowStockCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setActiveTab('pos')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'pos' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <ShoppingCart className="h-4 w-4 shrink-0" />
              <span>{t.posSales}</span>
              {posBasket.length > 0 && (
                <span className="ml-auto bg-emerald-500 text-slate-900 font-bold text-[10px] py-0.5 px-1.5 rounded-full">
                  {posBasket.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => setActiveTab('purchases')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'purchases' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <Truck className="h-4 w-4 shrink-0" />
              <span>{t.purchases}</span>
            </button>

            <button 
              onClick={() => setActiveTab('suppliers')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'suppliers' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <Building className="h-4 w-4 shrink-0" />
              <span>{t.suppliers}</span>
            </button>

            <button 
              onClick={() => setActiveTab('ai')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'ai' ? 'bg-emerald-600 text-white font-medium text-emerald-100 border border-emerald-500/10' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
            >
              <Sparkle className="h-4 w-4 text-emerald-400 shrink-0" />
              <span className="font-medium">AI Business Advisor</span>
            </button>

            {user.role === 'owner' && (
              <button 
                onClick={() => setActiveTab('reports')}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === 'reports' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'}`}
              >
                <BarChart3 className="h-4 w-4 shrink-0" />
                <span>{t.reports}</span>
              </button>
            )}
          </nav>
        </div>

        {/* Bottom Rail actions */}
        <div className="p-6 border-t border-slate-800/80 space-y-3.5">
          {/* Language Toggle switch */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">System Translation</span>
            <button 
              onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
              className="flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 p-1.5 rounded-lg border border-slate-700 transition"
            >
              <Languages className="h-3 w-3 text-emerald-400" />
              <span>{lang === 'en' ? "नेपाली" : "English"}</span>
            </button>
          </div>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 text-slate-400 hover:text-white hover:bg-slate-800 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSPACE STREAM */}
      <main className="flex-1 flex flex-col min-w-0 print:p-0">
        
        {/* TOP STATUS BAR */}
        <header className="h-16 bg-white border-b border-slate-200/80 flex items-center justify-between px-6 shrink-0 print:hidden">
          <div className="flex items-center space-x-3">
            <p className="text-lg font-display font-semibold text-slate-800 text-ellipsis overflow-hidden whitespace-nowrap">
              {t.title}
            </p>
            <div className="hidden sm:flex items-center space-x-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100 uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse mr-1"></span>
              Live Sandbox • Kathmandu Nepal
            </div>
          </div>

          {/* Quick Header widgets: Notifications and User metadata */}
          <div className="flex items-center space-x-4">
            
            {/* Notification drop indicator */}
            <div className="relative group">
              <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600 relative transition">
                <Bell className="h-5 w-5" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center leading-none">
                    {unreadNotifications.length}
                  </span>
                )}
              </button>

              {/* Real drop popover menu */}
              <div className="absolute right-0 mt-2 w-96 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-4 hidden group-hover:block transition-all max-h-96 overflow-y-auto">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-slate-800 text-sm">Pharmacy Alerts</span>
                  {unreadNotifications.length > 0 && (
                    <button 
                      onClick={handleReadAllNotify}
                      className="text-xs text-emerald-600 hover:underline font-semibold"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No active notifications received.</p>
                ) : (
                  <div className="space-y-2">
                    {notifications.slice(0, 10).map((n) => (
                      <div 
                        key={n.id} 
                        onClick={() => handleReadNotify(n.id)}
                        className={`p-2.5 rounded-lg text-xs transition cursor-pointer border ${n.read ? 'bg-slate-50 border-slate-100 text-slate-500' : 'bg-emerald-50/40 border-emerald-100 text-slate-800 font-medium'}`}
                      >
                        <div className="flex items-start justify-between">
                          <span className="mr-1">{n.message}</span>
                          {!n.read && <span className="h-1.5 w-1.5 bg-red-500 rounded-full shrink-0 mt-1"></span>}
                        </div>
                        <p className="text-[9px] text-slate-400 mt-1">
                          {new Date(n.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="h-8 w-[1px] bg-slate-200"></div>

            {/* Simulated Live System Clock */}
            <div className="text-right text-xs">
              <p className="font-mono font-medium text-slate-700">Ref: 2026-05-30</p>
              <p className="text-slate-400 tracking-wider">Kathmandu TimeZone</p>
            </div>
          </div>
        </header>

        {/* SUCCESS TOAST MESSAGE */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white rounded-xl shadow-2xl p-4 border border-emerald-500 flex items-center space-x-3 animate-fade-in">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white">{toastMessage}</p>
              <p className="text-[10px] text-slate-400">Database state locked automatically.</p>
            </div>
          </div>
        )}

        {/* WORKSPACE AREA SCROLLER */}
        <div className="flex-1 p-6 overflow-y-auto print:p-0">
          
          {/* ============================================================== */}
          {/* TAB 1: DASHBOARD PAGE */}
          {/* ============================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Top Banner Alert context */}
              {stats.lowStockCount > 0 && (
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl flex items-center space-x-3 text-amber-900 justify-between">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-6 w-6 text-amber-500 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-amber-800">Critical Low-Stock Warning</h4>
                      <p className="text-xs text-amber-700 block">
                        We detected {stats.lowStockCount} vital drug category formulations below safety levels. AI-recommended reorder counts are available on the smart advice tab.
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('inventory')}
                    className="text-xs bg-amber-200 hover:bg-amber-300 font-semibold text-amber-900 px-3 py-1.5 rounded-lg transition"
                  >
                    View Low Items
                  </button>
                </div>
              )}

              {/* NUMERICAL METRIC GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Sale count widget Today */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm-light relative hover:shadow-md transition">
                  <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl inline-flex absolute top-5 right-5">
                    <TrendingUp className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t.todaySales}</p>
                  <h3 className="text-3xl font-display font-extrabold text-slate-800 mt-2">
                    {t.currencySymbol} {stats.todaySales}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Cumulative of ({stats.todaySalesCount} invoices created today)
                  </p>
                </div>

                {/* Sales volume weekly */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm-light relative hover:shadow-md transition bg-gradient-to-tr from-white to-slate-50/20">
                  <span className="p-2.5 bg-cyan-50 text-cyan-600 rounded-xl inline-flex absolute top-5 right-5">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t.weeklySales}</p>
                  <h3 className="text-3xl font-display font-extrabold text-slate-800 mt-2">
                    {t.currencySymbol} {stats.weeklySales}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Last 7-days cumulative pharmacy turn-around
                  </p>
                </div>

                {/* Sales volume monthly */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm-light relative hover:shadow-md transition">
                  <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl inline-flex absolute top-5 right-5">
                    <DollarSign className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t.monthlySales}</p>
                  <h3 className="text-3xl font-display font-extrabold text-teal-950 mt-2">
                    {t.currencySymbol} {stats.monthlySales}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    May 2026 Monthly Tax Invoice aggregate Sum
                  </p>
                </div>

                {/* Monthly estimate profits - Restricted for employee role */}
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-lg text-white relative hover:scale-[1.01] transition-transform">
                  <span className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl inline-flex absolute top-5 right-5">
                    <Sparkle className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold text-emerald-400/80 uppercase tracking-wider">{t.profitMargin}</p>
                  {user.role === 'owner' ? (
                    <>
                      <h3 className="text-3xl font-display font-extrabold text-emerald-400 mt-2">
                        {t.currencySymbol} {stats.monthlyProfit}
                      </h3>
                      <p className="text-[10px] text-emerald-300/60 mt-1">
                        Deducted from cost of goods sold (COGS)
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="text-xl font-display font-bold text-amber-400 mt-2">
                        Owner Credentials
                      </h3>
                      <p className="text-[9px] text-slate-400 mt-1">
                        Profit margin details hidden for employee roles.
                      </p>
                    </>
                  )}
                </div>

              </div>

              {/* BENTO GRID: Low stock, Expiries & Action Hub */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left hand Action Shortcuts Column */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Quick Action triggers */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
                    <h3 className="text-md font-display font-bold text-slate-800 mb-4 flex items-center space-x-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                      <span>Quick Task Workflow</span>
                    </h3>

                    <div className="space-y-2.5">
                      <button 
                        onClick={() => { setActiveTab('pos'); setPosBasket([]); }}
                        className="w-full flex items-center justify-between p-3.5 bg-emerald-700/5 hover:bg-emerald-700/10 border border-emerald-600/15 rounded-xl transition text-left"
                      >
                        <div className="flex items-center space-x-3">
                          <ShoppingCart className="h-5 w-5 text-emerald-700" />
                          <div>
                            <p className="text-sm font-semibold text-slate-800">New Sale Checkout</p>
                            <p className="text-[10px] text-slate-400">Fast barcode/medicine lookups</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-emerald-700" />
                      </button>

                      <button 
                        onClick={() => { setShowAddMedModal(true); setEditingMed(null); }}
                        className="w-full flex items-center justify-between p-3.5 bg-teal-500/5 hover:bg-teal-500/10 border border-teal-500/15 rounded-xl transition text-left"
                      >
                        <div className="flex items-center space-x-3">
                          <Plus className="h-5 w-5 text-teal-700" />
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{t.addMedicine}</p>
                            <p className="text-[10px] text-slate-400">Add batches, trade names & costs</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-teal-700" />
                      </button>

                      <button 
                        onClick={() => { setActiveTab('purchases'); setShowPurchaseModal(true); }}
                        className="w-full flex items-center justify-between p-3.5 bg-sky-500/5 hover:bg-sky-500/10 border border-sky-500/15 rounded-xl transition text-left"
                      >
                        <div className="flex items-center space-x-3">
                          <Truck className="h-5 w-5 text-sky-700" />
                          <div>
                            <p className="text-sm font-semibold text-slate-800">Record Inward Stock</p>
                            <p className="text-[10px] text-slate-400">Receive supplier pharmacy stock</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-sky-600" />
                      </button>
                    </div>
                  </div>

                  {/* Operational stats overview */}
                  <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 opacity-10">
                      <BarChart3 className="h-48 w-48 text-emerald-400" />
                    </div>
                    
                    <h3 className="text-sm font-display font-bold text-emerald-400 uppercase tracking-widest mb-3">Live Stock Statistics</h3>
                    
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between py-1.5 border-b border-slate-800">
                        <span className="text-xs text-slate-400">Total Medicine Formulations</span>
                        <span className="text-xs font-mono font-bold text-white">{medicines.length} items</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-800">
                        <span className="text-xs text-slate-400">Active Supplier Networks</span>
                        <span className="text-xs font-mono font-bold text-white">{suppliers.length} distributors</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-800">
                        <span className="text-xs text-slate-400">Near-expiry Warning Count</span>
                        <span className="text-xs font-mono font-bold text-amber-400">{stats.expiringCount} expiries</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-xs text-slate-400">Invoiced Orders Streamed</span>
                        <span className="text-xs font-mono font-bold text-white">{sales.length} transactions</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right hand interactive Alerts: Expiring medicines and Sales breakdown Table */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 space-y-6">
                  
                  {/* Warning Panel: Imminent Expiries */}
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-display font-semibold text-slate-800 text-sm flex items-center space-x-2">
                        <AlertTriangle className="h-4.5 w-4.5 text-red-500" />
                        <span>Imminent Expiry Warning (म्याद नाघेका/नाघ्न लागेका)</span>
                      </h3>
                      <span className="text-xs text-slate-400">Next 90 Days Limit</span>
                    </div>

                    <div className="overflow-x-auto border border-slate-100 rounded-xl">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider">
                            <th className="p-3">Medicine Name</th>
                            <th className="p-3">{t.batchNumber}</th>
                            <th className="p-3">Expiry Date</th>
                            <th className="p-3">Shelf Quantity</th>
                            <th className="p-3 text-right">Action Needed</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {medicines.filter(m => {
                            const exp = new Date(m.expiryDate).getTime();
                            const limit = new Date("2026-08-30").getTime();
                            return exp <= limit;
                          }).map(m => (
                            <tr key={m.id} className="hover:bg-slate-50/50">
                              <td className="p-3 font-semibold text-slate-800 flex items-center space-x-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0"></span>
                                <span>{m.name}</span>
                              </td>
                              <td className="p-3 font-mono text-slate-600">{m.batchNumber}</td>
                              <td className="p-3 text-red-600 font-semibold">{m.expiryDate}</td>
                              <td className="p-3 font-medium text-slate-700">{m.qtyAvailable} tablets</td>
                              <td className="p-3 text-right">
                                <button 
                                  onClick={() => handleEditMedInit(m)}
                                  className="text-[10px] text-teal-800 bg-teal-50 px-2 py-1 rounded border border-teal-200 font-medium hover:bg-teal-100 transition"
                                >
                                  Modify Expiry
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Table 2: Recent Sales overview */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="font-display font-semibold text-slate-800 text-sm mb-4">
                      {t.recentSales}
                    </h3>

                    <div className="overflow-x-auto border border-slate-100 rounded-xl">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider">
                            <th className="p-3">Invoice ID</th>
                            <th className="p-3">Transaction Date</th>
                            <th className="p-3">Total Sold Items</th>
                            <th className="p-3">{t.paymentMethod}</th>
                            <th className="p-3">Net Collected</th>
                            <th className="p-3 text-right">Receipt</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sales.slice(-5).reverse().map(sale => (
                            <tr key={sale.id} className="hover:bg-slate-50/50">
                              <td className="p-3 font-semibold text-slate-800">{sale.invoiceNumber}</td>
                              <td className="p-3 text-slate-500">
                                {new Date(sale.saleDate).toLocaleString()}
                              </td>
                              <td className="p-3 font-medium text-slate-600">
                                {sale.items.reduce((sum, item) => sum + item.qtySold, 0)} units
                              </td>
                              <td className="p-3">
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-600">
                                  {sale.paymentMethod}
                                </span>
                              </td>
                              <td className="p-3 font-mono font-bold text-slate-900">{t.currencySymbol} {sale.netTotal}</td>
                              <td className="p-3 text-right">
                                <button 
                                  onClick={() => setSelectedInvoice(sale)}
                                  className="text-[10px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded hover:bg-emerald-100 transition border border-emerald-100 font-semibold flex items-center space-x-1 ml-auto"
                                >
                                  <Printer className="h-3 w-3" />
                                  <span>Print Invoice</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 2: INVENTORY PAGE */}
          {/* ============================================================== */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              
              {/* Toolbar Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80">
                
                {/* Search inputs */}
                <div className="flex-1 flex flex-col sm:flex-row gap-2 max-w-2xl">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                    <input 
                      type="text" 
                      value={medSearch}
                      onChange={(e) => setMedSearch(e.target.value)}
                      placeholder={t.searchMedPlaceholder}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 focus:bg-white border border-slate-200 outline-none rounded-xl text-sm transition focus:border-emerald-500"
                    />
                  </div>
                  
                  {/* Category select filters */}
                  <select 
                    value={medCategoryFilter}
                    onChange={(e) => setMedCategoryFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs font-semibold text-slate-600"
                  >
                    <option value="all">All Formulations Category</option>
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Insertion triggers */}
                <button 
                  onClick={() => { setShowAddMedModal(true); setEditingMed(null); }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 transition shadow-md shadow-emerald-500/10"
                >
                  <Plus className="h-4.5 w-4.5" />
                  <span>{t.addMedicine}</span>
                </button>

              </div>

              {/* MAIN EXPANSIVE INVENTORY DATAGRID */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-light">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <th className="p-4">{t.medicineName}</th>
                        <th className="p-4">{t.category}</th>
                        <th className="p-4">{t.batchNumber}</th>
                        <th className="p-4">{t.expiryDate}</th>
                        <th className="p-4">Purchase Cost</th>
                        <th className="p-4">Selling Price</th>
                        <th className="p-4">Current Stock</th>
                        <th className="p-4">Status Warn</th>
                        <th className="p-4 text-center">Admin Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-sans">
                      {filteredMedicines.map(m => {
                        const isExpired = new Date(m.expiryDate).getTime() < new Date("2026-05-30").getTime();
                        const isExpiringSoon = new Date(m.expiryDate).getTime() < new Date("2026-08-30").getTime();
                        const isLowStock = m.qtyAvailable <= m.minQtyThreshold;
                        
                        return (
                          <tr key={m.id} className="hover:bg-slate-50/50">
                            <td className="p-4">
                              <div>
                                <p className="font-bold text-slate-900 text-sm">{m.name}</p>
                                <span className="text-[10px] text-slate-400 font-mono">ID: {m.id}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-600 font-medium">
                                {m.category}
                              </span>
                            </td>
                            <td className="p-4 font-mono font-medium text-slate-700">{m.batchNumber}</td>
                            <td className="p-4">
                              <div>
                                <p className={`font-mono font-medium ${isExpired ? 'text-red-600 line-through' : isExpiringSoon ? 'text-amber-600' : 'text-slate-700'}`}>
                                  {m.expiryDate}
                                </p>
                                <p className="text-[9px] text-slate-400 font-semibold">
                                  {isExpired ? 'EXPIRED' : isExpiringSoon ? 'NEAR EXPIRY' : 'Healthy'}
                                </p>
                              </div>
                            </td>
                            
                            <td className="p-4">
                              {user.role === 'owner' ? (
                                <span className="font-mono text-slate-600 font-medium">{t.currencySymbol} {m.purchaseCost}</span>
                              ) : (
                                <span className="text-[10px] text-slate-400">Restricted</span>
                              )}
                            </td>

                            <td className="p-4 font-mono font-bold text-slate-900">
                              {t.currencySymbol} {m.sellingPrice}
                            </td>
                            
                            <td className="p-4">
                              <div>
                                <p className={`font-mono font-bold ${isLowStock ? 'text-amber-600' : 'text-slate-900'}`}>
                                  {m.qtyAvailable} tablets
                                </p>
                                <p className="text-[9px] text-slate-400">Limit: {m.minQtyThreshold}</p>
                              </div>
                            </td>

                            <td className="p-4">
                              <div className="flex flex-col space-y-1">
                                {isLowStock && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800 w-fit">
                                    LOW STOCK
                                  </span>
                                )}
                                {isExpiringSoon && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-100 text-red-800 w-fit">
                                    EXPIRY ALERT
                                  </span>
                                )}
                                {!isLowStock && !isExpiringSoon && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800 w-fit">
                                    SATISFACTORY
                                  </span>
                                )}
                              </div>
                            </td>

                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center space-x-2">
                                <button 
                                  onClick={() => handleEditMedInit(m)}
                                  className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 px-2 py-1 rounded font-semibold transition"
                                >
                                  Edit Specs
                                </button>
                                
                                {user.role === 'owner' && (
                                  <button 
                                    onClick={() => handleDeleteMed(m.id)}
                                    className="text-[11px] text-red-800 bg-red-50 border border-red-100 hover:bg-red-100 px-2 py-1 rounded font-semibold transition"
                                  >
                                    Delete
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {filteredMedicines.length === 0 && (
                  <div className="p-12 text-center bg-slate-50/50">
                    <p className="text-sm text-slate-500 font-medium">No pharmacy medicines match active filter criteria.</p>
                  </div>
                )}
              </div>

            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 3: POS / SALES BILLING PAGE */}
          {/* ============================================================== */}
          {activeTab === 'pos' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* POS Left: Medicine Lookup Catalog */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                
                <h3 className="text-md font-display font-bold text-slate-800">
                  {t.billingTab} - Nepal VAT Compliant Sales Desk
                </h3>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text" 
                    value={medSearch}
                    onChange={(e) => setMedSearch(e.target.value)}
                    placeholder="Fast search medicine trade-name or chemical formulation..."
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl outline-none text-xs focus:border-emerald-500 transition-colors"
                  />
                </div>

                {/* Instant Catalogue selection list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
                  {filteredMedicines.map(med => {
                    const isLowStock = med.qtyAvailable < 10;
                    return (
                      <div 
                        key={med.id}
                        onClick={() => handleAddToSaleBasket(med)}
                        className="p-3 border border-slate-200/80 rounded-xl hover:border-emerald-500 hover:shadow-xs transition cursor-pointer flex flex-col justify-between text-left group"
                      >
                        <div>
                          <p className="font-bold text-slate-800 text-xs truncate group-hover:text-emerald-700">{med.name}</p>
                          <p className="text-[10px] text-slate-400 font-semibold truncate">{med.category}</p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <span className="font-mono font-bold text-xs text-slate-900">
                            {t.currencySymbol} {med.sellingPrice}
                          </span>
                          
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono ${isLowStock ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                            {med.qtyAvailable} Left
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

              {/* POS Right: Active Tax Bill Bill-out basket */}
              <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-xl space-y-5">
                
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-display font-medium text-sm flex items-center space-x-2">
                    <ShoppingCart className="h-4 w-4 text-emerald-400" />
                    <span>Active Invoice Items (बीजक बास्केट)</span>
                  </h3>
                  <button 
                    onClick={() => setPosBasket([])}
                    className="text-[10px] text-red-400 hover:underline"
                  >
                    Clear Basket
                  </button>
                </div>

                {posBasket.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 font-medium">
                    <ShoppingCart className="h-8 w-8 mx-auto text-slate-700 mb-2" />
                    <p className="text-xs">No medicine items added to billing receipt.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                    {posBasket.map((item, index) => (
                      <div key={item.medicine.id} className="flex justify-between items-center text-xs">
                        <div className="flex-1 min-w-0 pr-2">
                          <p className="font-bold text-slate-100 truncate">{item.medicine.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">
                            MRP {t.currencySymbol} {item.medicine.sellingPrice} • Batch: {item.medicine.batchNumber}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          {/* Quantity manipulation inputs */}
                          <input 
                            type="number" 
                            value={item.qtySold}
                            onChange={(e) => handleUpdateSaleQty(index, Number(e.target.value))}
                            className="w-12 px-1 py-0.5 bg-slate-800 text-white border border-slate-700 rounded text-center font-mono font-bold text-xs outline-none"
                            min="1"
                          />
                          <span className="font-mono font-bold text-slate-200">
                            {t.currencySymbol} {Math.round((item.medicine.sellingPrice * item.qtySold) * 100) / 100}
                          </span>
                          <button 
                            onClick={() => handleRemoveFromSaleBasket(index)}
                            className="text-red-400 hover:text-red-500 text-xs px-1 font-semibold"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Billing Summary calculation block */}
                {posBasket.length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-slate-800 text-xs">
                    
                    {/* Subtotal */}
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Goods Taxable Sum</span>
                      <span className="font-mono font-medium">
                        {t.currencySymbol} {posBasket.reduce((sum, item) => sum + (item.medicine.sellingPrice * item.qtySold), 0).toFixed(2)}
                      </span>
                    </div>

                    {/* Discount Input */}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-slate-400">Cash Discount (रू)</span>
                      <input 
                        type="number" 
                        value={posDiscount}
                        onChange={(e) => setPosDiscount(Math.max(0, Number(e.target.value)))}
                        className="w-16 px-1.5 py-0.5 bg-slate-800 outline-none border border-slate-700 text-right font-mono rounded font-semibold text-white"
                        min="0"
                      />
                    </div>

                    {/* Calculated VAT: Nepal standard is 13% VAT */}
                    <div className="flex justify-between">
                      <div className="flex items-center space-x-1">
                        <span className="text-slate-400">Inland Revenue Standard VAT</span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold px-1 rounded">13%</span>
                      </div>
                      <span className="font-mono text-emerald-400 font-medium">
                        {t.currencySymbol} {(() => {
                          const sub = posBasket.reduce((sum, item) => sum + (item.medicine.sellingPrice * item.qtySold), 0);
                          const taxPr = Math.max(0, sub - posDiscount) * 0.13;
                          return taxPr.toFixed(2);
                        })()}
                      </span>
                    </div>

                    {/* Final Net bill amount to collect */}
                    <div className="flex justify-between items-center pt-2.5 border-t border-slate-800 text-sm font-bold text-white">
                      <span className="font-display">Total Collection Amount</span>
                      <span className="font-mono text-emerald-400 text-lg">
                        {t.currencySymbol} {(() => {
                          const sub = posBasket.reduce((sum, item) => sum + (item.medicine.sellingPrice * item.qtySold), 0);
                          const taxPr = Math.max(0, sub - posDiscount) * 0.13;
                          const net = Math.max(0, sub - posDiscount) + taxPr;
                          return net.toFixed(2);
                        })()}
                      </span>
                    </div>

                    {/* Nepal Specific payment types */}
                    <div className="space-y-1.5 pt-3">
                      <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Nepal Payment Channel</label>
                      <div className="grid grid-cols-4 gap-1">
                        {[
                          { id: 'cash', label: 'Cash' },
                          { id: 'card', label: 'Card' },
                          { id: 'e-sewa', label: 'eSewa' },
                          { id: 'khalti', label: 'Khalti' }
                        ].map((m) => (
                          <button 
                            key={m.id}
                            type="button"
                            onClick={() => setPosPaymentMethod(m.id as any)}
                            className={`py-1.5 text-[10px] font-bold rounded uppercase border ${posPaymentMethod === m.id ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Submit checkout of order */}
                    <button 
                      onClick={handleCheckoutSale}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-emerald-600/10 text-center mt-4"
                    >
                      Authorize Sale & Print Invoice (कर बीजक प्रविष्ट)
                    </button>

                  </div>
                )}

              </div>
            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 4: PURCHASES PAGE (INWARD MOVEMENT) */}
          {/* ============================================================== */}
          {activeTab === 'purchases' && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200/80">
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-lg">Pharmacy Purchases & Distributary Intake logs</h3>
                  <p className="text-xs text-slate-400">Record inward stock from registered Nepalese suppliers directly to instantly credit quantity shelf margins.</p>
                </div>
                
                <button 
                  onClick={() => { setShowPurchaseModal(true); setPurchaseBasket([]); }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 transition"
                >
                  <Plus className="h-4 w-4" />
                  <span>Receive Wholesale Batch</span>
                </button>
              </div>

              {/* Purchase entries table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-light">
                <div className="p-4 border-b border-slate-100">
                  <span className="font-bold text-slate-800 text-sm">Purchase Inward Registry history</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <th className="p-4">PO Code / ID</th>
                        <th className="p-4">Supplier Partner</th>
                        <th className="p-4">Purchase Date</th>
                        <th className="p-4">Total Items Count</th>
                        <th className="p-4">Total Cost Amount</th>
                        <th className="p-4">Status Info</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 font-sans">
                      {purchases.map(pur => (
                        <tr key={pur.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-mono font-bold text-slate-800">{pur.orderNumber}</td>
                          <td className="p-4 font-semibold text-slate-900">{pur.supplierName}</td>
                          <td className="p-4 text-slate-500">{new Date(pur.purchaseDate).toLocaleString()}</td>
                          <td className="p-4">
                            <div className="space-y-1">
                              {pur.items.map((item, i) => (
                                <p key={i} className="text-[11px]">
                                  • {item.medicineName} x <span className="font-bold">{item.qtyPurchased} units</span>
                                </p>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 font-mono font-bold text-slate-900">{t.currencySymbol} {pur.totalCost}</td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                              Credited
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {purchases.length === 0 && (
                  <div className="p-10 text-center text-slate-400">
                    No supplier orders logged inside system currently. Check sample baseline presets.
                  </div>
                )}
              </div>

            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 5: SUPPLIERS MANAGEMENT */}
          {/* ============================================================== */}
          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200/80">
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-lg">Nepal Wholesale Supplier Partners</h3>
                  <p className="text-xs text-slate-400">Keep safe records of pharmaceutical supplier distributors contacts and physical address.</p>
                </div>
                
                <button 
                  onClick={() => setShowAddSupplierModal(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 transition"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.addNewSup}</span>
                </button>
              </div>

              {/* Suppliers visual network layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {suppliers.map(sup => (
                  <div key={sup.id} className="bg-white p-5 rounded-2xl border border-slate-200 hover:shadow-md transition text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="p-2.5 bg-emerald-55 border border-emerald-100 text-emerald-700 rounded-xl inline-flex mb-3">
                          <Building className="h-5 w-5" />
                        </span>
                        
                        <span className="text-[10px] font-bold text-slate-400 font-mono">SUPP-{sup.id.split('_')[1] || sup.id}</span>
                      </div>
                      
                      <h4 className="font-bold text-slate-800 text-md">{sup.name}</h4>
                      <p className="text-xs text-slate-400 mt-1">Contact: {sup.contactPerson}</p>

                      <div className="mt-4 space-y-1 text-xs text-slate-600">
                        <p>📍 {sup.address}</p>
                        <p>📞 {sup.phoneNumber}</p>
                        <p>✉️ {sup.email}</p>
                      </div>
                    </div>
                    
                    {user.role === 'owner' && (
                      <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
                        <button 
                          onClick={async () => {
                            if (confirm("Delete supplier registration?")) {
                              const res = await fetch(`/api/supplier/${sup.id}`, { method: 'DELETE' });
                              if (res.ok) {
                                triggerToast("Supplier deleted from registry.");
                                refreshState();
                              }
                            }
                          }}
                          className="text-[10px] text-red-500 hover:underline font-semibold"
                        >
                          Revoke supplier registration
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 6: AI BUSINESS ADVISORY PAGE */}
          {/* ============================================================== */}
          {activeTab === 'ai' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-5">
                  <Sparkle className="h-44 w-44 text-emerald-400" />
                </div>
                
                <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold tracking-widest uppercase rounded-full">
                  Gemini-Powered Smart Pharmacy Assistant
                </span>
                
                <h3 className="text-xl font-display font-bold text-white mt-3">Advanced Nepal Pharmacy Business Optimization</h3>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Smart Pharmacy AI reads live inventory thresholds, stock expiry calendars, cost pricing metadata, and tax sales records in real-time. Use it to forecast replenishment requests and calculate financial audit parameters.
                </p>
              </div>

              {/* Chat Interface Container */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md flex flex-col h-[500px]">
                
                {/* Chat header */}
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50 rounded-t-2xl">
                  <div className="flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-bold text-slate-800 text-xs">Live Advisory Session</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Conversations are sandboxed</span>
                </div>

                {/* Logs lists scrollable */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4">
                  {aiLogs.map((log, idx) => (
                    <div 
                      key={idx} 
                      className={`flex ${log.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                    >
                      <div className={`max-w-[80%] rounded-2xl p-4 text-xs shadow-xs text-left ${log.sender === 'user' ? 'bg-slate-900 text-white rounded-tr-none' : log.sender === 'system' ? 'bg-red-50 text-red-800 border border-red-100' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
                        {log.sender === 'assistant' && (
                          <div className="flex items-center space-x-1 mb-1.5 pb-1 border-b border-slate-200/40 text-emerald-700 font-bold">
                            <Sparkle className="h-3 w-3 shrink-0" />
                            <span>PHARMACY AI CO-PILOT</span>
                          </div>
                        )}
                        <p className="whitespace-pre-line leading-relaxed font-sans">{log.text}</p>
                        <p className={`text-[8px] mt-1.5 text-right ${log.sender === 'user' ? 'text-slate-400' : 'text-slate-400'}`}>
                          {log.time}
                        </p>
                      </div>
                    </div>
                  ))}

                  {aiThinking && (
                    <div className="flex justify-start">
                      <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl rounded-tl-none p-4 text-xs text-slate-700 flex items-center space-x-2.5">
                        <Loader2 className="h-4 w-4 animate-spin text-emerald-600 shrink-0" />
                        <span className="font-medium animate-pulse">Gemini 3.5 is analyzing current shelf inventory & sales ledgers...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sample helper tags */}
                <div className="px-5 py-2.5 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-2 shrink-0">
                  <span className="text-[10px] text-slate-400 font-semibold cursor-default self-center mr-1">Recommended prompts:</span>
                  {[
                    "Which medicines are low in stock?",
                    "What products should I reorder?",
                    "What was my profit this month?",
                    "Which medicines will expire soon?"
                  ].map((q) => (
                    <button 
                      key={q}
                      onClick={(e) => handleAskAI(undefined, q)}
                      className="bg-white hover:bg-emerald-50 text-[10px] font-semibold text-slate-700 hover:text-emerald-800 px-2.5 py-1.5 rounded-lg border border-slate-200 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input box */}
                <form onSubmit={handleAskAI} className="p-4 border-t border-slate-100 flex items-center space-x-2 shrink-0">
                  <input 
                    type="text" 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="Type custom business analysis questions directly (English or नेपाली)..."
                    className="flex-1 px-4 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
                    disabled={aiThinking}
                  />
                  <button 
                    type="submit" 
                    className="bg-slate-900 hover:bg-emerald-700 hover:shadow-md text-white p-2.5 rounded-xl transition"
                    disabled={aiThinking}
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

              </div>

            </div>
          )}


          {/* ============================================================== */}
          {/* TAB 7: REPORTS TAB (OWNER SPECIFIC AUDIT SCREEN) */}
          {/* ============================================================== */}
          {activeTab === 'reports' && user.role === 'owner' && (
            <div className="space-y-6">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 flex justify-between items-center">
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-lg">Pharmacy Operational Audit & Reports</h3>
                  <p className="text-xs text-slate-400">Analyze categorical breakdown metrics and cash-flow reports.</p>
                </div>
                
                <button 
                  onClick={() => alert("Excel Export triggered! Downloading formatted ledger sheets.")}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Download Audit Ledger</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Visual Sales Distribution Metric */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
                  <h4 className="font-display font-semibold text-slate-800 text-sm mb-4">May 2026 Sales distribution by payment provider</h4>
                  
                  {/* Clean SVG interactive bar indicator */}
                  <div className="space-y-4">
                    {[
                      { channel: 'e-sewa (डिजिटल वालेट)', color: 'bg-emerald-500 bg-opacity-90', share: 45, count: sales.filter(s => s.paymentMethod === 'e-sewa').length },
                      { channel: 'cash (नगद भुक्तानी)', color: 'bg-teal-500 bg-opacity-90', share: 30, count: sales.filter(s => s.paymentMethod === 'cash').length },
                      { channel: 'khalti (डिजिटल वालेट)', color: 'bg-indigo-500 bg-opacity-90', share: 15, count: sales.filter(s => s.paymentMethod === 'khalti').length },
                      { channel: 'card / POS (बैंक कार्ड)', color: 'bg-cyan-500 bg-opacity-90', share: 10, count: sales.filter(s => s.paymentMethod === 'card').length }
                    ].map((provider) => (
                      <div key={provider.channel} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-700">{provider.channel}</span>
                          <span className="text-slate-900 font-bold">{provider.share}% share ({provider.count} batches)</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${provider.color} rounded-full`} style={{ width: `${provider.share}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expiries clearance dashboard list */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-left">
                  <h4 className="font-display font-semibold text-slate-800 text-sm mb-4">Urgent Expiry Schedule action recommendations</h4>
                  
                  <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                    {medicines.filter(m => {
                      const exp = new Date(m.expiryDate).getTime();
                      const limit = new Date("2026-08-30").getTime();
                      return exp <= limit;
                    }).map((medObj) => (
                      <div key={medObj.id} className="p-3 bg-red-50/50 border border-red-100 rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-900">{medObj.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono">Batch: {medObj.batchNumber} • MRP: रू {medObj.sellingPrice}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-700">Expires: {medObj.expiryDate}</p>
                          <span className="shrink-0 text-[9px] bg-red-100 text-red-800 font-semibold px-2 py-0.5 rounded uppercase mt-1 inline-block">
                            Clear Stock Promo
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}


        </div>
      </main>

      {/* ==================================================================== */}
      {/* DIALOG 1: ADD / EDIT MEDICINE SPECS */}
      {/* ==================================================================== */}
      {showAddMedModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 text-left space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-lg font-display font-bold text-slate-900">
                {editingMed ? t.editMedicine : t.addMedicine}
              </h3>
              <button 
                onClick={() => setShowAddMedModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMedicine} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.medicineName}</label>
                <input 
                  type="text"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  placeholder="e.g. Paracetamol 500mg, Cetirizine 10mg"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.category}</label>
                <input 
                  type="text"
                  value={medCategory}
                  onChange={(e) => setMedCategory(e.target.value)}
                  placeholder="e.g. Antibiotics, Analgesics, Cardiac"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.batchNumber}</label>
                <input 
                  type="text"
                  value={medBatch}
                  onChange={(e) => setMedBatch(e.target.value)}
                  placeholder="e.g. BATCH-882"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.expiryDate}</label>
                <input 
                  type="date"
                  value={medExpiry}
                  onChange={(e) => setMedExpiry(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.lowStockThreshold}</label>
                <input 
                  type="number"
                  value={medThreshold}
                  onChange={(e) => setMedThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.purchaseCost} (रू)</label>
                <input 
                  type="number"
                  value={medCost}
                  onChange={(e) => setMedCost(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.sellingPrice} (रू)</label>
                <input 
                  type="number"
                  value={medPrice}
                  onChange={(e) => setMedPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  step="0.01"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.stockAvailable} Unit / Count</label>
                <input 
                  type="number"
                  value={medQty}
                  onChange={(e) => setMedQty(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <button 
                type="submit"
                className="sm:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2.5 rounded-lg text-center transition mt-3"
              >
                {editingMed ? t.saveChange : "Authorize Addition of Medicine Formulation"}
              </button>

            </form>
          </div>
        </div>
      )}


      {/* ==================================================================== */}
      {/* DIALOG 2: ADD SUPPLIER MODAL */}
      {/* ==================================================================== */}
      {showAddSupplierModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 text-left space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-md font-display font-bold text-slate-800">
                {t.addNewSup}
              </h3>
              <button 
                onClick={() => setShowAddSupplierModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSupplier} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Supplier Company Name</label>
                <input 
                  type="text"
                  value={supName}
                  onChange={(e) => setSupName(e.target.value)}
                  placeholder="e.g. Kathmandu Bio-Pharma Pvt Ltd"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Contact Representative Name</label>
                <input 
                  type="text"
                  value={supContact}
                  onChange={(e) => setSupContact(e.target.value)}
                  placeholder="e.g. Rabi Shrestha"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Telephone / Mobile No</label>
                <input 
                  type="text"
                  value={supPhone}
                  onChange={(e) => setSupPhone(e.target.value)}
                  placeholder="+977-1-4XXXXXX"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Email Coordinates</label>
                <input 
                  type="email"
                  value={supEmail}
                  onChange={(e) => setSupEmail(e.target.value)}
                  placeholder="orders@provider.np"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nepal Registration Address</label>
                <input 
                  type="text"
                  value={supAddress}
                  onChange={(e) => setSupAddress(e.target.value)}
                  placeholder="e.g. Tripureshwor, Kathmandu"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2.5 rounded-lg text-center transition mt-3"
              >
                Save Distributary Account
              </button>

            </form>
          </div>
        </div>
      )}


      {/* ==================================================================== */}
      {/* DIALOG 3: RECORD PURCHASE (INTAKE SPECS) */}
      {/* ==================================================================== */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 text-left space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-md font-display font-bold text-slate-800">
                {t.recordPurchaseOrder}
              </h3>
              <button 
                onClick={() => setShowPurchaseModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              
              {/* Select Supplier */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{t.selectSupplier}</label>
                <select 
                  value={activePurchaseSupplier}
                  onChange={(e) => setActivePurchaseSupplier(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                >
                  <option value="">Select a registered distributor...</option>
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.address})</option>
                  ))}
                </select>
              </div>

              {/* Choose medicines to purchase */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Add Medicines to Intake Order</label>
                <select 
                  onChange={(e) => handleAddToPurchaseBasket(e.target.value)}
                  defaultValue=""
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                >
                  <option value="">Choose medicine trade name from active list...</option>
                  {medicines.map(m => (
                    <option key={m.id} value={m.id}>{m.name} [MRP: रू {m.sellingPrice}]</option>
                  ))}
                </select>
              </div>

              {/* Basket list for purchase order */}
              <div className="border border-slate-100 rounded-xl max-h-[200px] overflow-y-auto p-2 bg-slate-50">
                {purchaseBasket.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 py-6">Select a medicine above to initiate purchase draft.</p>
                ) : (
                  <div className="space-y-2">
                    {purchaseBasket.map((item, index) => {
                      const originMed = medicines.find(m => m.id === item.medicineId);
                      return (
                        <div key={item.medicineId} className="flex flex-col sm:flex-row sm:items-center justify-between p-2 bg-white rounded-lg border border-slate-200 text-xs gap-3">
                          <div className="font-semibold text-slate-800">{originMed?.name}</div>
                          
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1.5">
                              <span className="text-slate-400 font-medium">Qty:</span>
                              <input 
                                type="number" 
                                value={item.qtyPurchased}
                                onChange={(e) => handleUpdatePurchaseBasket(index, 'qtyPurchased', Number(e.target.value))}
                                className="w-16 px-1.5 py-0.5 border border-slate-200 rounded text-center outline-none font-bold"
                                min="1"
                              />
                            </div>

                            <div className="flex items-center space-x-1.5">
                              <span className="text-slate-400 font-medium">Unit Cost (रू):</span>
                              <input 
                                type="number" 
                                value={item.unitCost}
                                onChange={(e) => handleUpdatePurchaseBasket(index, 'unitCost', Number(e.target.value))}
                                className="w-16 px-1.5 py-0.5 border border-slate-200 rounded text-center outline-none font-bold"
                                min="0.01"
                                step="0.1"
                              />
                            </div>

                            <button 
                              type="button"
                              onClick={() => handleRemoveFromPurchaseBasket(index)}
                              className="text-red-500 hover:text-red-700 font-bold shrink-0 block px-1"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Grand Cost of Inward flow */}
              {purchaseBasket.length > 0 && (
                <div className="flex justify-between items-center text-slate-900 border-t border-slate-100 pt-3 text-xs">
                  <span className="font-bold text-slate-600">Calculated Purchase Order Total Cost:</span>
                  <span className="text-sm font-mono font-bold text-slate-900">
                    {t.currencySymbol} {purchaseBasket.reduce((sum, item) => sum + (item.qtyPurchased * item.unitCost), 0).toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button 
                  onClick={handleCheckoutPurchase}
                  className="bg-slate-900 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-3 rounded-xl transition"
                >
                  Confirm Inward Intake & Auto-Update Inventory
                </button>
              </div>

            </div>
          </div>
        </div>
      )}


      {/* ==================================================================== */}
      {/* DIALOG 4: NEPAL STANDARDS compliant TAX INVOICE POPUP FOR PRINTING */}
      {/* ==================================================================== */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in print:bg-white print:p-0">
          <div className="bg-white text-slate-900 rounded-2xl p-6 md:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-left space-y-4 border border-slate-100 print:border-none print:shadow-none print:max-h-full print:w-full">
            
            {/* Top Close trigger */}
            <button 
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold print:hidden"
            >
              ✕
            </button>

            {/* Bill Sheet starts here */}
            <div id="printable-bill" className="space-y-4 font-sans text-xs bg-white text-black p-1">
              
              {/* Header Pharmacy Metadata */}
              <div className="text-center space-y-1 pb-3 border-b border-dashed border-slate-300">
                <h2 className="text-lg font-display font-extrabold tracking-neutral tracking-tight uppercase">SMART PHARMACY NEPAL PVT. LTD.</h2>
                <p className="text-[10px] text-slate-600">Tripureshwor-11, Kathmandu, Nepal | Phone: +977-1-4432929</p>
                <p className="text-[10px] font-bold text-slate-800">{t.nepalTaxInvoice}</p>
                <p className="text-[10px] font-mono font-bold text-slate-900">{t.vatRegNumber}</p>
              </div>

              {/* Invoice Coordinates metadata */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-800 py-1.5">
                <div>
                  <p><span className="font-semibold">Invoice No:</span> {selectedInvoice.invoiceNumber}</p>
                  <p><span className="font-semibold">Tx Date:</span> {new Date(selectedInvoice.saleDate).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p><span className="font-semibold">Transaction:</span> SECURE RETAIL SALES</p>
                  <p><span className="font-semibold">Served By:</span> {selectedInvoice.employeeName}</p>
                </div>
              </div>

              {/* Items specification table */}
              <table className="w-full text-left text-[10px] border-t border-b border-dashed border-slate-300 py-2">
                <thead>
                  <tr className="font-bold text-slate-900 text-[9px] uppercase">
                    <th className="py-1">Trade Formulation</th>
                    <th className="py-1 text-center">Batch ID</th>
                    <th className="py-1 text-center">Qty / Count</th>
                    <th className="py-1 text-right">MRP Cost</th>
                    <th className="py-1 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dashed divide-slate-200">
                  {selectedInvoice.items.map((itm, index) => (
                    <tr key={index} className="text-slate-800">
                      <td className="py-1.5 font-semibold text-black">{itm.medicineName}</td>
                      <td className="py-1.5 text-center font-mono">{itm.batchNumber}</td>
                      <td className="py-1.5 text-center font-bold">{itm.qtySold} tablets</td>
                      <td className="py-1.5 text-right font-mono">रू {itm.unitPrice}</td>
                      <td className="py-1.5 text-right font-mono font-bold">रू {itm.lineTotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Math breakdown summary */}
              <div className="space-y-1.5 text-[10px] border-b border-dashed border-slate-300 pb-3">
                
                <div className="flex justify-between">
                  <span className="text-slate-600">{t.subtotal}</span>
                  <span className="font-mono">रू {selectedInvoice.subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-medium">
                  <span className="text-slate-600">{t.discount}</span>
                  <span className="font-mono text-red-600">- रू {selectedInvoice.discount.toFixed(2)}</span>
                </div>

                {/* Nepal 13% standard VAT */}
                <div className="flex justify-between">
                  <span className="text-slate-600">{t.vatAmount} [13%]</span>
                  <span className="font-mono">रू {selectedInvoice.tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-xs font-bold text-black border-t border-dotted border-slate-200 pt-1.5 uppercase">
                  <span>{t.netPayable} (नेपाली कुल रकम)</span>
                  <span className="font-mono text-xs">रू {selectedInvoice.netTotal.toFixed(2)}</span>
                </div>

              </div>

              {/* Bottom legal notice */}
              <div className="text-center space-y-1 py-1 text-[9px] text-slate-500">
                <p>Payment Mode: <span className="font-bold uppercase text-black">{selectedInvoice.paymentMethod}</span></p>
                <p>Computerized compliance invoice. Thank you for visiting Smart Pharmacy.</p>
                <p className="font-nepali font-semibold text-[10px] text-slate-800">स्वास्थ्य नै सबैभन्दा ठूलो धन हो | औषधिको समयमा सेवन गरौँ</p>
              </div>

            </div>

            {/* Print trigger and visual layout controls */}
            <div className="flex space-x-3 pt-4 border-t border-slate-100 print:hidden justify-end">
              <button 
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition"
              >
                Close View
              </button>
              
              <button 
                onClick={triggerPrintBill}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center space-x-1.5"
              >
                <Printer className="h-4 w-4" />
                <span>Physical Thermal Print</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
