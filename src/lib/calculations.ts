import { type CalculatorValues, type CalculationResults } from './schemas';

const INVERTER_SAFETY_MARGIN = 1.25; // 25%
const POWER_FACTOR = 0.8;
const BATTERY_DEPTH_OF_DISCHARGE = 0.8; // 80%
const BATTERY_VOLTAGE = 12; // Assuming 12V batteries
const SINGLE_BATTERY_AH = 200; // Assuming 200Ah batteries

export function calculateAll(values: CalculatorValues): CalculationResults {
    const totalLoad = values.appliances.reduce((sum, app) => sum + (app.wattage * app.quantity), 0);

    const inverterSizeKW = (totalLoad * INVERTER_SAFETY_MARGIN) / 1000;

    const systemVoltage = parseInt(values.systemVoltage, 10);
    const backupDuration = values.backupDuration;

    const totalEnergyWh = totalLoad * backupDuration;
    const batteryBankKWh = totalEnergyWh / 1000;
    
    const requiredEnergyWh = totalEnergyWh / BATTERY_DEPTH_OF_DISCHARGE;
    const batteryBankAh = requiredEnergyWh / systemVoltage;

    return {
        totalLoad,
        inverterSizeKW,
        powerFactor: POWER_FACTOR,
        batteryBankKWh,
        batteryBankAh,
        systemVoltage: systemVoltage,
        depthOfDischarge: BATTERY_DEPTH_OF_DISCHARGE,
    };
}
