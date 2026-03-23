export interface SizePrice {
  label: string;
  price: number;
}

const INTERIOR_PRICES: Record<string, SizePrice> = {
  coupe: { label: "Coupe", price: 105 },
  sedan: { label: "Sedan", price: 115 },
  suv_truck: { label: "SUV/Truck", price: 125 },
  "3rd_row": { label: "3rd Row", price: 145 },
};

const EXTERIOR_PRICES: Record<string, SizePrice> = {
  coupe: { label: "Coupe", price: 125 },
  sedan: { label: "Sedan", price: 135 },
  suv_truck: { label: "SUV/Truck", price: 145 },
  "3rd_row": { label: "3rd Row", price: 165 },
};

// Premium = Interior + Exterior – 15%
const PREMIUM_PRICES: Record<string, SizePrice> = Object.keys(INTERIOR_PRICES).reduce(
  (acc, key) => {
    const combined = INTERIOR_PRICES[key].price + EXTERIOR_PRICES[key].price;
    const discounted = Math.round(combined * 0.85);
    acc[key] = { label: INTERIOR_PRICES[key].label, price: discounted };
    return acc;
  },
  {} as Record<string, SizePrice>,
);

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
  return INTERIOR_PRICES[size]?.label || size;
};
