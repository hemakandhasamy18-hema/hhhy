import { ExpenseCategory } from "./types";

export interface OCRScanResult {
  merchant: string;
  amount: number;
  taxAmount: number;
  date: string;
  category: ExpenseCategory;
  items: { name: string; price: number }[];
  confidence: number;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Cash';
  tags: string[];
}

export async function parseReceiptOCR(file: File | string): Promise<OCRScanResult> {
  // Simulate OCR processing time
  await new Promise((res) => setTimeout(res, 1800));

  const fileName = typeof file === "string" ? file : file.name;
  const lowerName = fileName.toLowerCase();

  if (lowerName.includes("restaurant") || lowerName.includes("food") || lowerName.includes("bistro") || lowerName.includes("cafe")) {
    return {
      merchant: "The Belgian Waffle & Bistro",
      amount: 1450,
      taxAmount: 72.5,
      date: new Date().toISOString(),
      category: "FOOD",
      confidence: 97.4,
      paymentMethod: "Credit Card",
      tags: ["Dining", "Dessert", "Weekend"],
      items: [
        { name: "Nutella Overload Waffle", price: 380 },
        { name: "Truffle Pasta", price: 620 },
        { name: "Cold Brew Tonic (x2)", price: 450 },
      ],
    };
  }

  if (lowerName.includes("pharmacy") || lowerName.includes("med") || lowerName.includes("apollo") || lowerName.includes("hospital")) {
    return {
      merchant: "Apollo Pharmacy & Healthcare",
      amount: 2890,
      taxAmount: 144.5,
      date: new Date().toISOString(),
      category: "MEDICAL",
      confidence: 98.9,
      paymentMethod: "UPI",
      tags: ["Medicine", "Wellness", "Prescription"],
      items: [
        { name: "Multivitamin Daily Pack", price: 850 },
        { name: "Blood Glucose Strips", price: 1240 },
        { name: "Antiseptic Spray & Bandages", price: 800 },
      ],
    };
  }

  if (lowerName.includes("fuel") || lowerName.includes("petrol") || lowerName.includes("uber") || lowerName.includes("transport")) {
    return {
      merchant: "Shell EV Supercharging Hub",
      amount: 1280,
      taxAmount: 64,
      date: new Date().toISOString(),
      category: "TRANSPORT",
      confidence: 96.8,
      paymentMethod: "UPI",
      tags: ["EV", "Travel", "Energy"],
      items: [
        { name: "DC Fast Charging (32 kWh)", price: 1120 },
        { name: "Convenience Store Drink", price: 160 },
      ],
    };
  }

  // Default smart receipt
  return {
    merchant: "Nature's Basket Gourmet Mart",
    amount: 3240,
    taxAmount: 162,
    date: new Date().toISOString(),
    category: "FOOD",
    confidence: 98.2,
    paymentMethod: "UPI",
    tags: ["Groceries", "Organic", "Pantry"],
    items: [
      { name: "Almond Milk 1L (x2)", price: 580 },
      { name: "Imported Avocados & Berries", price: 1140 },
      { name: "Sourdough Artisanal Bread", price: 320 },
      { name: "Extra Virgin Olive Oil 500ml", price: 1200 },
    ],
  };
}
