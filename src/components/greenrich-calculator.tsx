"use client";

import { useEffect, useState, useRef } from "react";
import { useForm, FormProvider, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { useReactToPrint } from "react-to-print";

import { calculatorSchema, type CalculatorValues, type Appliance, type CalculationResults } from "@/lib/schemas";
import { calculateAll } from "@/lib/calculations";
import { APPLIANCES, type ApplianceData } from "@/data/appliances";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Combobox } from "@/components/ui/combobox";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Icons } from "@/components/icons";

import { Plus, Trash2, Info, Power, Battery, Sun, Zap, HelpCircle, FileDown, RotateCcw, Copy, Check, Lightbulb, Tv, Wind, Refrigerator } from "lucide-react";

const defaultValues: CalculatorValues = {
  appliances: [
    { id: uuidv4(), name: "LED Bulb", wattage: 10, quantity: 4, hours: 6 },
    { id: uuidv4(), name: "Refrigerator", wattage: 150, quantity: 1, hours: 8 },
    { id: uuidv4(), name: "Television", wattage: 100, quantity: 1, hours: 4 },
  ],
  applicationType: "household",
  systemVoltage: "24",
  backupDuration: 4,
  solarPanelSize: undefined
};

export function GreenrichCalculator() {
  const form = useForm<CalculatorValues>({
    resolver: zodResolver(calculatorSchema),
    defaultValues,
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "appliances",
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [summaryDialogOpen, setSummaryDialogOpen] = useState(false);

  useEffect(() => {
    const subscription = form.watch((value) => {
      const parsedValues = calculatorSchema.safeParse(value);
      if (parsedValues.success) {
        setResults(calculateAll(parsedValues.data));
      } else {
        setResults(null);
      }
    });

    const initialParsedValues = calculatorSchema.safeParse(form.getValues());
    if (initialParsedValues.success) {
        setResults(calculateAll(initialParsedValues.data));
    }

    return () => subscription.unsubscribe();
  }, [form]);

  const applianceOptions = APPLIANCES.map(app => ({ value: app.name, label: `${app.name} (~${app.wattage}W)` }));

  const handleApplianceSelect = (name: string, index: number) => {
    const selectedAppliance = APPLIANCES.find(app => app.name === name);
    if (selectedAppliance) {
      form.setValue(`appliances.${index}.name`, selectedAppliance.name);
      form.setValue(`appliances.${index}.wattage`, selectedAppliance.wattage);
    }
  };

  const resetForm = () => {
    form.reset(defaultValues);
  }

  const getResultValue = (value: number | undefined, suffix: string = '', precision: number = 2) => {
    if (value === undefined || value === null || isNaN(value)) {
      return '...';
    }
    return `${value.toFixed(precision)} ${suffix}`;
  };

  return (
    <TooltipProvider>
      <FormProvider {...form}>
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left column */}
            <div className="lg:col-span-3 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><Lightbulb className="text-primary"/>Your Appliances</CardTitle>
                  <CardDescription>Add the appliances you want to power. You can search from a list or add a custom one.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <AnimatePresence>
                      {fields.map((field, index) => (
                        <motion.div
                          key={field.id}
                          layout
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -300 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-start gap-2 p-3 bg-background rounded-lg border"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-grow">
                             <FormField
                                control={form.control}
                                name={`appliances.${index}.name`}
                                render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Appliance</FormLabel>
                                    <FormControl>
                                        <Combobox
                                            options={applianceOptions}
                                            value={field.value}
                                            onChange={(value) => handleApplianceSelect(value, index)}
                                            placeholder="Search appliances..."
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`appliances.${index}.wattage`}
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Wattage (W)</FormLabel>
                                    <FormControl>
                                    <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`appliances.${index}.quantity`}
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Quantity</FormLabel>
                                    <FormControl>
                                    <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => remove(index)} className="mt-8 text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  <Button type="button" onClick={() => append({ id: uuidv4(), name: "", wattage: 0, quantity: 1, hours: 1 })} className="mt-6">
                    <Plus className="mr-2 h-4 w-4" /> Add Appliance
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><Zap className="text-primary"/>System Configuration</CardTitle>
                  <CardDescription>Tell us about your power needs and system preferences.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <FormField
                        control={form.control}
                        name="backupDuration"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center">Backup Duration (Hours)
                            <Tooltip>
                                <TooltipTrigger asChild><Info className="h-3 w-3 ml-1" /></TooltipTrigger>
                                <TooltipContent><p>How long you want to power your appliances <br/> when there's no other power source.</p></TooltipContent>
                            </Tooltip>
                            </FormLabel>
                            <FormControl>
                                <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="systemVoltage"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center">System Voltage
                            <Tooltip>
                                <TooltipTrigger asChild><Info className="h-3 w-3 ml-1" /></TooltipTrigger>
                                <TooltipContent><p>The operational voltage of your battery bank. <br/> Higher voltage is generally more efficient.</p></TooltipContent>
                            </Tooltip>
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select voltage" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="12">12V</SelectItem>
                                <SelectItem value="24">24V</SelectItem>
                                <SelectItem value="48">48V</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
              </Card>
            </div>

            {/* Right column */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><FileDown className="text-primary"/>Your Solar Estimate</CardTitle>
                  <CardDescription>Here's what we recommend based on your inputs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                    <div className="flex justify-between items-center p-4 bg-secondary/50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Power className="h-6 w-6 text-primary"/>
                            <div>
                                <p className="font-semibold">Total Load</p>
                                <p className="text-xs text-muted-foreground">Combined power of all appliances.</p>
                            </div>
                        </div>
                        <p className="font-headline text-xl font-semibold">{getResultValue(results?.totalLoad, 'W', 0)}</p>
                    </div>

                    <Separator />
                    
                    <p className="font-headline text-lg">Inverter Recommendation</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                                <Zap className="h-4 w-4 text-muted-foreground"/>
                                <p>Rating (kVA)</p>
                                <Tooltip>
                                    <TooltipTrigger asChild><Info className="h-3 w-3" /></TooltipTrigger>
                                    <TooltipContent><p>Recommended inverter size, including a 25% <br/> safety margin for load spikes.</p></TooltipContent>
                                </Tooltip>
                            </div>
                            <p className="font-semibold">{getResultValue(results?.inverterSizeKVA, 'kVA')}</p>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                           <div className="flex items-center gap-2">
                                <HelpCircle className="h-4 w-4 text-muted-foreground"/>
                                <p>Power Factor</p>
                            </div>
                            <p className="font-semibold">{results?.powerFactor || '0.8'}</p>
                        </div>
                    </div>
                    
                    <Separator />

                    <p className="font-headline text-lg">Battery Bank Recommendation</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                       <div className="flex justify-between items-center p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                                <Battery className="h-4 w-4 text-muted-foreground"/>
                                <p>Bank Size (kWh)</p>
                                <Tooltip>
                                    <TooltipTrigger asChild><Info className="h-3 w-3" /></TooltipTrigger>
                                    <TooltipContent><p>Total energy storage needed to meet <br/> your backup duration requirement.</p></TooltipContent>
                                </Tooltip>
                            </div>
                            <p className="font-semibold">{getResultValue(results?.batteryBankKWh, 'kWh')}</p>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                                <Battery className="h-4 w-4 text-muted-foreground"/>
                                <p>Bank Size (Ah)</p>
                            </div>
                            <p className="font-semibold">{getResultValue(results?.batteryBankAh, 'Ah', 0)}</p>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                                <Battery className="h-4 w-4 text-muted-foreground"/>
                                <p>Total Batteries</p>
                                 <Tooltip>
                                    <TooltipTrigger asChild><Info className="h-3 w-3" /></TooltipTrigger>
                                    <TooltipContent><p>Assuming 200Ah, 12V batteries. <br/> {results?.batteryConfiguration}</p></TooltipContent>
                                </Tooltip>
                            </div>
                            <p className="font-semibold">{getResultValue(results?.totalBatteries, '', 0)}</p>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                             <div className="flex items-center gap-2">
                                <HelpCircle className="h-4 w-4 text-muted-foreground"/>
                                <p>Depth of Discharge</p>
                            </div>
                            <p className="font-semibold">{(results?.depthOfDischarge || 0.8) * 100}%</p>
                        </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                        <Button onClick={resetForm} variant="outline" className="w-full">
                            <RotateCcw className="mr-2 h-4 w-4" /> Reset
                        </Button>
                         <Dialog open={summaryDialogOpen} onOpenChange={setSummaryDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                <FileDown className="mr-2 h-4 w-4" /> View Summary
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl print:shadow-none print:border-none print:!bg-white">
                                <SummaryReport values={form.getValues()} results={results} onClose={() => setSummaryDialogOpen(false)} />
                            </DialogContent>
                        </Dialog>
                    </div>

                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </FormProvider>
    </TooltipProvider>
  );
}

const SummaryReport = ({ values, results, onClose }: { values: CalculatorValues, results: CalculationResults | null, onClose: () => void }) => {
    const [copied, setCopied] = useState(false);
    const componentRef = useRef(null);

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: "Greenrich Solar Power Summary",
    });

    const copyToClipboard = () => {
        const text = JSON.stringify({ summary: { values, results } }, null, 2);
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
    
    return (
        <div>
            <div ref={componentRef} className="print:text-black p-6">
                <DialogHeader className="print:text-black">
                    <DialogTitle className="font-headline text-3xl flex items-center gap-2 print:text-black"><Icons.logo className="h-8 w-8 text-primary print:text-green-600"/>Greenrich Solar Power Summary</DialogTitle>
                    <DialogDescription className="print:text-gray-600">
                        A detailed breakdown of your power needs and our recommended solution. Generated on {new Date().toLocaleDateString()}.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto p-1 pr-4 mt-4 print:max-h-full print:overflow-y-visible">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                    {/* Column 1: Inputs */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-headline text-lg border-b pb-2 mb-2">Your Appliances</h3>
                            <ul className="space-y-1 text-sm">
                                {values.appliances.map(app => (
                                    <li key={app.id} className="flex justify-between">
                                        <span>{app.quantity}x {app.name}</span>
                                        <span className="text-muted-foreground print:text-gray-500">{app.wattage} W</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-headline text-lg border-b pb-2 mb-2">Configuration</h3>
                            <ul className="space-y-1 text-sm">
                                <li className="flex justify-between"><span>Backup Duration</span><span className="font-medium">{values.backupDuration} hours</span></li>
                                <li className="flex justify-between"><span>System Voltage</span><span className="font-medium">{values.systemVoltage} V</span></li>
                                <li className="flex justify-between"><span>Application Type</span><span className="font-medium capitalize">{values.applicationType}</span></li>
                            </ul>
                        </div>
                    </div>
                     {/* Column 2: Results */}
                     <div className="space-y-6">
                        <div>
                            <h3 className="font-headline text-lg border-b pb-2 mb-2">System Recommendation</h3>
                            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 print:bg-green-50 print:border-green-200">
                                 <ul className="space-y-2 text-sm">
                                    <li className="flex justify-between text-base">
                                        <span className="font-semibold">Total Load</span>
                                        <span className="font-bold font-headline">{results?.totalLoad.toFixed(0)} W</span>
                                    </li>
                                    <Separator className="my-2 bg-primary/20"/>
                                    <li className="flex justify-between">
                                        <span>Recommended Inverter</span>
                                        <span className="font-medium">{results?.inverterSizeKVA.toFixed(2)} kVA</span>
                                    </li>
                                    <Separator className="my-2 bg-primary/20"/>
                                    <li className="flex justify-between">
                                        <span>Battery Bank Size</span>
                                        <span className="font-medium">{results?.batteryBankKWh.toFixed(2)} kWh / {results?.batteryBankAh.toFixed(0)} Ah</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Total Batteries Required</span>
                                        <span className="font-medium">{results?.totalBatteries} ({results?.batteryConfiguration})</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                     </div>
                </div>
                <Alert className="print:hidden">
                    <Copy className="h-4 w-4" />
                    <AlertTitle>Share or Save</AlertTitle>
                    <AlertDescription className="flex justify-between items-center">
                        You can copy the raw data of this summary to your clipboard.
                        <Button variant="outline" size="sm" onClick={copyToClipboard}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            <span className="ml-2">{copied ? "Copied!" : "Copy JSON"}</span>
                        </Button>
                    </AlertDescription>
                </Alert>
                </div>
            </div>
            <div className="flex justify-end gap-2 p-6 pt-0 print:hidden">
                 <Button variant="outline" onClick={onClose}>Close</Button>
                <Button onClick={handlePrint}>Print / Save as PDF</Button>
            </div>
        </div>
    )
}

    