import { z } from "zod";

export const applianceSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Appliance name is required."),
  wattage: z.number({invalid_type_error: "Must be a number"}).min(1, "Wattage must be at least 1."),
  quantity: z.number({invalid_type_error: "Must be a number"}).min(1, "Quantity must be at least 1."),
  hours: z.number().min(0).max(24).optional(),
});

export const calculatorSchema = z.object({
  appliances: z.array(applianceSchema).min(1, "Please add at least one appliance."),
  applicationType: z.enum(["household", "company", "industrial"]),
  systemVoltage: z.enum(["12", "24", "48"]),
  backupDuration: z.number({invalid_type_error: "Must be a number"}).min(1, "Backup duration must be at least 1 hour."),
  solarPanelSize: z.number().min(0).optional(),
});

export type Appliance = z.infer<typeof applianceSchema>;
export type CalculatorValues = z.infer<typeof calculatorSchema>;

export type CalculationResults = {
    totalLoad: number;
    inverterSizeKVA: number;
    powerFactor: number;
    batteryBankKWh: number;
    batteryBankAh: number;
    systemVoltage: number;
    depthOfDischarge: number;
    totalBatteries: number;
    batteryConfiguration: string;
}
