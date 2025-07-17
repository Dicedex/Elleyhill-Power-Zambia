import { type CalculatorValues, type CalculationResults } from './schemas';

const INVERTER_SAFETY_MARGIN = 1.25; // 25%
const POWER_FACTOR = 0.8;
const BATTERY_DEPTH_OF_DISCHARGE = 0.8; // 80%
const BATTERY_VOLTAGE = 12; // Assuming 12V batteries
const SINGLE_BATTERY_AH = 200; // Assuming 200Ah batteries

export function calculateAll(values: CalculatorValues): CalculationResults {
    const totalLoad = values.appliances.reduce((sum, app) => sum + (app.wattage * app.quantity), 0);

    const inverterSizeKVA = (totalLoad / POWER_FACTOR) * INVERTER_SAFETY_MARGIN / 1000;

    const systemVoltage = parseInt(values.systemVoltage, 10);
    const backupDuration = values.backupDuration;

    const totalEnergyWh = totalLoad * backupDuration;
    const batteryBankKWh = totalEnergyWh / 1000;
    
    const requiredEnergyWh = totalEnergyWh / BATTERY_DEPTH_OF_DISCHARGE;
    const batteryBankAh = requiredEnergyWh / systemVoltage;

    const batteriesInSeries = Math.ceil(systemVoltage / BATTERY_VOLTAGE);
    const requiredStrings = Math.ceil(batteryBankAh / SINGLE_BATTERY_AH);
    const totalBatteries = batteriesInSeries * requiredStrings;

    const batteryConfiguration = `${batteriesInSeries} batteries in series to make a ${systemVoltage}V string, with ${requiredStrings} such strings in parallel.`;

    return {
        totalLoad,
        inverterSizeKVA,
        powerFactor: POWER_FACTOR,
        batteryBankKWh,
        batteryBankAh,
        systemVoltage: systemVoltage,
        depthOfDischarge: BATTERY_DEPTH_OF_DISCHARGE,
        totalBatteries,
        batteryConfiguration
    };
}
