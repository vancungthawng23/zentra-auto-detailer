import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { vehicleMakes, vehicleMakesModels, detectVehicleSize } from "@/data/vehicleData";
import { SERVICE_PRICES, getOriginalPrice } from "@/data/pricingData";

export interface VehicleEntry {
  make: string;
  model: string;
  size: string;
  year: string;
}

interface VehicleStepProps {
  vehicles: VehicleEntry[];
  onChange: (vehicles: VehicleEntry[]) => void;
  service: string;
}

const VehicleStep = ({ vehicles, onChange, service }: VehicleStepProps) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i);
  const updateVehicle = (index: number, field: keyof VehicleEntry, value: string) => {
    const updated = [...vehicles];
    if (field === "make") {
      updated[index] = { make: value, model: "", size: "", year: updated[index].year };
    } else if (field === "model") {
      updated[index] = { ...updated[index], model: value, size: detectVehicleSize(updated[index].make, value) };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    onChange(updated);
  };

  const addVehicle = () => {
    onChange([...vehicles, { make: "", model: "", size: "", year: "" }]);
  };

  const removeVehicle = (index: number) => {
    onChange(vehicles.filter((_, i) => i !== index));
  };

  const prices = SERVICE_PRICES[service] || SERVICE_PRICES["interior"];
  const showPrices = !!service;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-display font-bold">Vehicle Info</h2>
        <p className="text-sm text-muted-foreground mt-1">Tell us about your vehicle — we'll figure out the size category for you.</p>
      </div>

      {vehicles.map((v, i) => (
        <div key={i} className="space-y-4 p-4 rounded-lg border border-border relative">
          {vehicles.length > 1 && (
            <>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Vehicle {i + 1}</span>
              <button
                onClick={() => removeVehicle(i)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Remove vehicle"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          )}

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Year</Label>
              <Select value={v.year} onValueChange={(val) => updateVehicle(i, "year", val)}>
                <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
                <SelectContent>
                  {years.map((yr) => (
                    <SelectItem key={yr} value={String(yr)}>{yr}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Make</Label>
              <Select value={v.make} onValueChange={(val) => updateVehicle(i, "make", val)}>
                <SelectTrigger><SelectValue placeholder="Select make" /></SelectTrigger>
                <SelectContent>
                  {vehicleMakes.map((make) => (
                    <SelectItem key={make} value={make}>{make}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Model</Label>
              <Select value={v.model} onValueChange={(val) => updateVehicle(i, "model", val)} disabled={!v.make}>
                <SelectTrigger><SelectValue placeholder={v.make ? "Select model" : "Select make first"} /></SelectTrigger>
                <SelectContent>
                  {v.make && vehicleMakesModels[v.make]?.map((model) => (
                    <SelectItem key={model} value={model}>{model}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Vehicle Size {v.size && <span className="text-xs font-normal text-primary ml-1">Auto-detected — change if needed</span>}</Label>
            <Select value={v.size} onValueChange={(val) => updateVehicle(i, "size", val)}>
              <SelectTrigger><SelectValue placeholder="Select size" /></SelectTrigger>
              <SelectContent>
                {Object.entries(prices).map(([key, { label, price }]) => {
                  const isPremium = service === "premium";
                  const originalPrice = isPremium ? getOriginalPrice(key) : null;
                  return (
                    <SelectItem key={key} value={key}>
                      <span className="flex items-center gap-2">
                        {label}
                        {showPrices && (
                          <>
                            {" — "}
                            {isPremium && originalPrice && (
                              <span className="line-through text-muted-foreground">${originalPrice}</span>
                            )}
                            <span className={isPremium ? "text-primary font-semibold" : ""}>
                              Starting at ${price}
                            </span>
                          </>
                        )}
                      </span>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      ))}

      <Button type="button" variant="outline" size="sm" onClick={addVehicle} className="w-full border-dashed">
        <Plus className="mr-2 h-4 w-4" /> Add Another Vehicle
      </Button>
    </div>
  );
};

export default VehicleStep;
