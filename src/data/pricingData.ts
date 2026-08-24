export interface SizePrice {
  label: string;
  price: number;
}

const SIZES: Record<string, SizePrice> = {
  coupe: { label: "Coupe", price: 75 },
  sedan: { label: "Sedan", price: 75 },
  suv_truck: { label: "SUV/Truck", price: 90 },
  "3rd-row": { label: "3rd Row", price: 90 },
};

const INTERIOR_PRICES: Record<string, SizePrice> = { ...SIZES };
const EXTERIOR_PRICES: Record<string, SizePrice> = { ...SIZES };

// Premium = Interior + Exterior bundled at a discount
const PREMIUM_PRICES: Record<string, SizePrice> = {
  coupe: { label: "Coupe", price: 140 },
  sedan: { label: "Sedan", price: 140 },
  suv_truck: { label: "SUV/Truck", price: 160 },
  "3rd-row": { label: "3rd Row", price: 160 },
};

export const SERVICE_PRICES: Record<string, Record<string, SizePrice>> = {
  interior: INTERIOR_PRICES,
  exterior: EXTERIOR_PRICES,
  premium: PREMIUM_PRICES,
};

export const getVehiclePrice = (service: string, size: string): number => {
  return SERVICE_PRICES[service]?.[size]?.price || 0;
};

export const getOriginalPrice = (size: string): number => {
  return (INTERIOR_PRICES[size]?.price || 0) + (EXTERIOR_PRICES[size]?.price || 0);
};

export const getSizeLabel = (size: string): string => {
  return SIZES[size]?.label || size;
};
