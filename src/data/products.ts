
export type Product = {
  name: string;
  category: "Panels" | "Batteries" | "Inverters" | "Accessories";
  description: string;
  features: string[];
  image: string;
  aiHint: string;
};

export const PRODUCTS: Product[] = [
  {
    name: "High-Efficiency Solar Panels",
    category: "Panels",
    description: "Top-tier monocrystalline solar panels that offer maximum efficiency and a 25-year performance warranty, ensuring you get the most out of every ray of sunlight.",
    features: ["Up to 23% Efficiency", "Durable Monocrystalline Cells", "25-Year Performance Warranty", "All-Weather Resistant"],
    image: "https://picsum.photos/600/400",
    aiHint: "solar panels"
  },
  {
    name: "Advanced Lithium-Ion Battery",
    category: "Batteries",
    description: "Secure your energy independence with our advanced lithium-ion (LiFePO4) battery solutions. Store excess energy for use during power outages or at night.",
    features: ["10kWh Capacity", "10-Year Warranty", "High Depth of Discharge (DoD)", "Scalable & Modular Design"],
    image: "https://picsum.photos/600/401",
    aiHint: "solar battery"
  },
  {
    name: "Hybrid Solar Inverter",
    category: "Inverters",
    description: "The heart of your solar system. A high-efficiency hybrid inverter that converts DC power from your panels into usable AC power and manages battery charging.",
    features: ["5kW to 15kW Models", "Pure Sine Wave Output", "Built-in MPPT Controller", "Grid-tie & Off-grid Capable"],
    image: "https://picsum.photos/600/402",
    aiHint: "power inverter"
  },
  {
    name: "Solar Mounting Racks",
    category: "Accessories",
    description: "Durable and versatile mounting systems for all roof types. Engineered for quick installation and to withstand harsh weather conditions.",
    features: ["Anodized Aluminum", "Corrosion Resistant", "Adjustable Tilt Angles", "Compatible with all panel sizes"],
    image: "https://picsum.photos/600/403",
    aiHint: "metal rack"
  },
  {
    name: "Solar Monitoring System",
    category: "Accessories",
    description: "Track your energy production and consumption in real-time. Our monitoring system provides detailed analytics on your desktop or mobile device.",
    features: ["Real-time Data", "Mobile & Web App", "Performance Alerts", "Historical Data Analysis"],
    image: "https://picsum.photos/600/404",
    aiHint: "dashboard analytics"
  },
  {
    name: "PV Combiner Box",
    category: "Accessories",
    description: "An essential safety component that combines the output of multiple strings of solar panels into a single circuit, with built-in fusing and circuit protection.",
    features: ["Overcurrent Protection", "Surge Protection", "NEMA 4X Enclosure", "Supports up to 6 strings"],
    image: "https://picsum.photos/600/405",
    aiHint: "electrical box"
  },
];
