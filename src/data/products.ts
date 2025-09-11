
export type Product = {
  name: string;
  category: "Panels" | "Batteries" | "Inverters" | "Accessories" | "Portable";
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
    image: "/images/products/solar-panels.jpg",
    aiHint: "solar panels"
  },
  {
    name: "Advanced Lithium-Ion Battery",
    category: "Batteries",
    description: "Secure your energy independence with our advanced lithium-ion (LiFePO4) battery solutions. Store excess energy for use during power outages or at night.",
    features: ["10kWh Capacity", "10-Year Warranty", "High Depth of Discharge (DoD)", "Scalable & Modular Design"],
    image: "/images/products/battery.jpg",
    aiHint: "solar battery"
  },
  {
    name: "Greenrich UP5000 Lithium Battery",
    category: "Batteries",
    description: "Reliable and efficient 5kWh lithium battery from Greenrich, perfect for residential solar systems. Price: K19,394.00",
    features: ["4.8kWh Nominal Energy", "51.2V System", "100Ah Capacity", "Long Cycle Life"],
    image: "/images/products/greenrich-up5000.jpg",
    aiHint: "solar battery"
  },
  {
    name: "Greenrich WM5000 Wall Mounting Lithium Battery",
    category: "Batteries",
    description: "A space-saving wall-mountable 5kWh lithium battery. Sleek design and powerful performance. Price: K 20,606.00",
    features: ["4.8kWh Nominal Energy", "Wall-Mount Design", "Integrated BMS", "Parallel Connection up to 16 units"],
    image: "/images/products/greenrich-wm5000.jpg",
    aiHint: "wall battery"
  },
  {
    name: "Greenrich UP6100 Lithium Battery",
    category: "Batteries",
    description: "A higher capacity 6.1kWh lithium battery for more demanding energy needs. Price: K 23,939.00",
    features: ["6.1kWh Nominal Energy", "51.2V System", "120Ah Capacity", "High-Performance Cells"],
    image: "/images/products/greenrich-up6100.jpg",
    aiHint: "solar battery"
  },
  {
    name: "SSRE EU10K 10kWh Battery",
    category: "Batteries",
    description: "A high-capacity 10kWh battery from SSRE, ideal for larger homes and small businesses. Price: K 37,878.00",
    features: ["10.24kWh Nominal Energy", "51.2V System", "200Ah Capacity", "Robust and reliable"],
    image: "/images/products/ssre-eu10k.jpg",
    aiHint: "large battery"
  },
  {
    name: "Hybrid Solar Inverter",
    category: "Inverters",
    description: "The heart of your solar system. A high-efficiency hybrid inverter that converts DC power from your panels into usable AC power and manages battery charging.",
    features: ["5kW to 15kW Models", "Pure Sine Wave Output", "Built-in MPPT Controller", "Grid-tie & Off-grid Capable"],
    image: "/images/products/inverter.jpg",
    aiHint: "power inverter"
  },
   {
    name: "Growatt SPF5000 Inverter",
    category: "Inverters",
    description: "A reliable 5kW off-grid inverter from Growatt, known for its robust performance. Price: K 10,600.00",
    features: ["5kW Power Output", "48V System", "High PV input voltage", "Built-in MPPT controller"],
    image: "/images/products/growatt-spf5000.jpg",
    aiHint: "power inverter"
  },
  {
    name: "Greenrich Hybrid Inverter 6kW",
    category: "Inverters",
    description: "A powerful 6kW hybrid inverter from Greenrich, perfect for residential and small commercial use. Price: K 26,000.00",
    features: ["6kW Hybrid Inverter", "48V System", "Pure Sine Wave", "Parallel capability"],
    image: "/images/products/greenrich-hybrid-6kw.jpg",
    aiHint: "hybrid inverter"
  },
  {
    name: "Greenrich Hybrid Inverter 8kW",
    category: "Inverters",
    description: "An 8kW hybrid inverter from Greenrich, offering high performance for larger systems. Price: K 39,500.00",
    features: ["8kW Hybrid Inverter", "48V System", "Advanced MPPT tracking", "Grid-tie with backup"],
    image: "/images/products/greenrich-hybrid-8kw.jpg",
    aiHint: "large inverter"
  },
  {
    name: "KAPA Energie Q300 Portable Power Station",
    category: "Portable",
    description: "Compact and lightweight power station for camping, and emergencies. Price: K 4,303.43",
    features: ["300W Output", "Multiple Charging Ports", "Solar Charging Ready", "Easy to carry"],
    image: "/images/products/kapa-q300.jpg",
    aiHint: "portable power"
  },
  {
    name: "KAPA Energie Q600 Portable Power Station",
    category: "Portable",
    description: "A versatile and powerful portable power station for all your outdoor adventures. Price: K 7,620.66",
    features: ["600W Output", "AC/DC/USB Ports", "LCD Display", "Fast Recharging"],
    image: "/images/products/kapa-q600.jpg",
    aiHint: "portable power"
  },
  {
    name: "KAPA Energie Q2400 Portable Power Station",
    category: "Portable",
    description: "High-capacity power station to run demanding appliances and tools off-grid. Price: K 26,896.44",
    features: ["2400W High Power Output", "Large Battery Capacity", "UPS Functionality", "Pure Sine Wave"],
    image: "/images/products/kapa-q2400.jpg",
    aiHint: "large powerstation"
  },
  {
    name: "Kapa Energie-Li 1000",
    category: "Portable",
    description: "A reliable lithium-based portable power solution with a built-in inverter. Price: K 15,689.59",
    features: ["1000W Inverter", "Lithium Battery", "Compact Design", "Solar Compatible"],
    image: "/images/products/kapa-li-1000.jpg",
    aiHint: "power station"
  },
  {
    name: "Kapa Energies 1000 (Gel Battery)",
    category: "Portable",
    description: "An affordable 1000W portable power station with a durable Gel battery. Price: K 10,086.16",
    features: ["1000W Inverter", "Deep Cycle Gel Battery", "Multiple Outputs", "Cost-Effective"],
    image: "/images/products/kapa-gel-1000.jpg",
    aiHint: "power station"
  },
  {
    name: "Solar Mounting Racks",
    category: "Accessories",
    description: "Durable and versatile mounting systems for all roof types. Engineered for quick installation and to withstand harsh weather conditions.",
    features: ["Anodized Aluminum", "Corrosion Resistant", "Adjustable Tilt Angles", "Compatible with all panel sizes"],
    image: "/images/products/mounting-racks.jpg",
    aiHint: "metal rack"
  },
  {
    name: "Solar Monitoring System",
    category: "Accessories",
    description: "Track your energy production and consumption in real-time. Our monitoring system provides detailed analytics on your desktop or mobile device.",
    features: ["Real-time Data", "Mobile & Web App", "Performance Alerts", "Historical Data Analysis"],
    image: "/images/products/monitoring-system.jpg",
    aiHint: "dashboard analytics"
  },
  {
    name: "PV Combiner Box",
    category: "Accessories",
    description: "An essential safety component that combines the output of multiple strings of solar panels into a single circuit, with built-in fusing and circuit protection.",
    features: ["Overcurrent Protection", "Surge Protection", "NEMA 4X Enclosure", "Supports up to 6 strings"],
    image: "/images/products/combiner-box.jpg",
    aiHint: "electrical box"
  }
];
