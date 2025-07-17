export type ApplianceData = {
    name: string;
    wattage: number;
};

export const APPLIANCES: ApplianceData[] = [
    { name: "LED Bulb", wattage: 10 },
    { name: "CFL Bulb", wattage: 20 },
    { name: "Incandescent Bulb", wattage: 60 },
    { name: "Fan", wattage: 75 },
    { name: "Television", wattage: 100 },
    { name: "Laptop", wattage: 65 },
    { name: "Desktop Computer", wattage: 200 },
    { name: "Refrigerator", wattage: 150 },
    { name: "Freezer", wattage: 200 },
    { name: "Microwave Oven", wattage: 1000 },
    { name: "Washing Machine", wattage: 500 },
    { name: "Dishwasher", wattage: 1200 },
    { name: "Air Conditioner (1 Ton)", wattage: 1200 },
    { name: "Water Heater", wattage: 3000 },
    { name: "Iron", wattage: 1100 },
    { name: "Coffee Maker", wattage: 800 },
    { name: "Toaster", wattage: 900 },
    { name: "Blender", wattage: 300 },
    { name: "Router", wattage: 10 },
    { name: "Phone Charger", wattage: 15 },
    { name: "Electric Kettle", wattage: 1500 },
    { name: "Custom Appliance", wattage: 100 },
];
