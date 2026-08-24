export const vehicleMakesModels: Record<string, string[]> = {
  Acura: ["ILX", "Integra", "MDX", "RDX", "TLX"],
  "Alfa Romeo": ["Giulia", "Stelvio", "Tonale"],
  Audi: ["A3", "A4", "A5", "A6", "A7", "A8", "e-tron", "Q3", "Q5", "Q7", "Q8", "RS5", "RS7", "S4", "S5", "TT"],
  BMW: ["2 Series", "3 Series", "4 Series", "5 Series", "7 Series", "8 Series", "i4", "iX", "M3", "M4", "M5", "X1", "X3", "X5", "X7", "Z4"],
  Buick: ["Enclave", "Encore", "Encore GX", "Envision", "Envista"],
  Cadillac: ["CT4", "CT5", "Escalade", "Lyriq", "XT4", "XT5", "XT6"],
  Chevrolet: ["Blazer", "Camaro", "Colorado", "Corvette", "Equinox", "Malibu", "Silverado", "Suburban", "Tahoe", "Trailblazer", "Traverse", "Trax"],
  Chrysler: ["300", "Pacifica", "Voyager"],
  Dodge: ["Challenger", "Charger", "Durango", "Hornet"],
  Ferrari: ["296 GTB", "F8 Tributo", "Portofino", "Roma", "SF90"],
  Fiat: ["500", "500X"],
  Ford: ["Bronco", "Bronco Sport", "Edge", "Escape", "Expedition", "Explorer", "F-150", "Maverick", "Mustang", "Ranger"],
  Genesis: ["G70", "G80", "G90", "GV60", "GV70", "GV80"],
  GMC: ["Acadia", "Canyon", "Hummer EV", "Sierra", "Terrain", "Yukon"],
  Honda: ["Accord", "Civic", "CR-V", "HR-V", "Odyssey", "Passport", "Pilot", "Ridgeline"],
  Hyundai: ["Elantra", "Ioniq 5", "Ioniq 6", "Kona", "Palisade", "Santa Cruz", "Santa Fe", "Sonata", "Tucson", "Venue"],
  Infiniti: ["Q50", "Q60", "QX50", "QX55", "QX60", "QX80"],
  Jaguar: ["E-Pace", "F-Pace", "F-Type", "I-Pace", "XF"],
  Jeep: ["Cherokee", "Compass", "Gladiator", "Grand Cherokee", "Grand Wagoneer", "Renegade", "Wagoneer", "Wrangler"],
  Kia: ["Carnival", "EV6", "Forte", "K5", "Niro", "Rio", "Seltos", "Sorento", "Soul", "Sportage", "Stinger", "Telluride"],
  Lamborghini: ["Huracán", "Revuelto", "Urus"],
  "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
  Lexus: ["ES", "GX", "IS", "LC", "LS", "LX", "NX", "RC", "RX", "RZ", "TX", "UX"],
  Lincoln: ["Aviator", "Corsair", "Nautilus", "Navigator"],
  Maserati: ["Ghibli", "GranTurismo", "Grecale", "Levante", "MC20", "Quattroporte"],
  Mazda: ["CX-30", "CX-5", "CX-50", "CX-70", "CX-90", "Mazda3", "MX-5 Miata"],
  "Mercedes-Benz": ["A-Class", "C-Class", "CLA", "CLS", "E-Class", "EQB", "EQE", "EQS", "G-Class", "GLA", "GLB", "GLC", "GLE", "GLS", "S-Class", "SL"],
  Mini: ["Clubman", "Convertible", "Cooper", "Countryman"],
  Mitsubishi: ["Eclipse Cross", "Mirage", "Outlander", "Outlander Sport"],
  Nissan: ["Altima", "Ariya", "Frontier", "Kicks", "Leaf", "Maxima", "Murano", "Pathfinder", "Rogue", "Sentra", "Titan", "Versa", "Z"],
  Porsche: ["718 Boxster", "718 Cayman", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
  Ram: ["1500", "2500", "3500", "ProMaster"],
  Rivian: ["R1S", "R1T"],
  Rolls_Royce: ["Cullinan", "Ghost", "Phantom", "Spectre", "Wraith"],
  Subaru: ["Ascent", "BRZ", "Crosstrek", "Forester", "Impreza", "Legacy", "Outback", "Solterra", "WRX"],
  Tesla: ["Model 3", "Model S", "Model X", "Model Y", "Cybertruck"],
  Toyota: ["4Runner", "bZ4X", "Camry", "Corolla", "Crown", "GR86", "GR Supra", "Grand Highlander", "Highlander", "Land Cruiser", "Prius", "RAV4", "Sequoia", "Tacoma", "Tundra", "Venza"],
  Volkswagen: ["Atlas", "Atlas Cross Sport", "Golf", "GTI", "ID.4", "Jetta", "Taos", "Tiguan"],
  Volvo: ["C40", "S60", "S90", "V60", "V90", "XC40", "XC60", "XC90"],
};

export const vehicleMakes = Object.keys(vehicleMakesModels).sort();

/* ---- Automatic vehicle size detection ---- */

const THIRD_ROW_MODELS = [
  "Suburban", "Tahoe", "Traverse", "Expedition", "Explorer", "Pilot", "Palisade", "Telluride",
  "Atlas", "Highlander", "Grand Highlander", "Sequoia", "Yukon", "Acadia", "Escalade", "Navigator",
  "Aviator", "QX60", "QX80", "MDX", "Odyssey", "Pacifica", "Voyager", "Carnival", "Sienna",
  "Model X", "R1S", "GLS", "GLB", "X7", "Wagoneer", "Grand Wagoneer", "Ascent", "Enclave",
  "Land Cruiser", "Durango", "CX-90", "TX", "LX", "GX", "Discovery", "Range Rover", "Defender",
  "Kodiaq", "9 Passenger", "ProMaster", "Countryman", "XC90", "EQB", "Grand Cherokee L",
];

const TRUCK_SUV_MODELS = [
  // Trucks
  "Silverado", "Sierra", "F-150", "Ranger", "Maverick", "Colorado", "Canyon", "Tacoma", "Tundra",
  "Titan", "Frontier", "Ridgeline", "Gladiator", "Santa Cruz", "Cybertruck", "R1T", "1500", "2500", "3500",
  "Hummer EV",
  // SUVs / crossovers
  "MDX", "RDX", "Stelvio", "Tonale", "Q3", "Q5", "Q7", "Q8", "e-tron", "X1", "X3", "X5", "iX",
  "Encore", "Encore GX", "Envision", "Envista", "XT4", "XT5", "XT6", "Lyriq", "Blazer", "Equinox",
  "Trailblazer", "Trax", "Hornet", "500X", "Bronco", "Bronco Sport", "Edge", "Escape", "Mustang Mach-E",
  "GV60", "GV70", "GV80", "Terrain", "CR-V", "HR-V", "Passport", "Ioniq 5", "Kona", "Santa Fe",
  "Tucson", "Venue", "QX50", "QX55", "E-Pace", "F-Pace", "I-Pace", "Cherokee", "Compass",
  "Renegade", "Wrangler", "EV6", "Niro", "Seltos", "Sorento", "Soul", "Sportage", "Urus",
  "Discovery Sport", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar", "NX", "RX", "RZ", "UX",
  "Corsair", "Nautilus", "Grecale", "Levante", "CX-30", "CX-5", "CX-50", "CX-70", "GLA", "GLC", "GLE",
  "G-Class", "EQE SUV", "Clubman", "Eclipse Cross", "Outlander", "Outlander Sport", "Ariya", "Kicks",
  "Murano", "Pathfinder", "Rogue", "Cayenne", "Macan", "Crosstrek", "Forester", "Outback", "Solterra",
  "Model Y", "bZ4X", "RAV4", "Venza", "4Runner", "Atlas Cross Sport", "ID.4", "Taos", "Tiguan",
  "C40", "XC40", "XC60", "Cullinan",
];

const COUPE_MODELS = [
  "Camaro", "Corvette", "Mustang", "Challenger", "GR86", "BRZ", "MX-5 Miata", "Z", "TT", "Z4",
  "M3", "M4", "2 Series", "4 Series", "8 Series", "RC", "LC", "F-Type", "911", "718 Boxster",
  "718 Cayman", "Q60", "GranTurismo", "MC20", "Huracán", "Revuelto", "296 GTB", "F8 Tributo",
  "Roma", "Portofino", "SF90", "GR Supra", "Convertible", "Cooper", "500", "Spectre", "Wraith",
  "SL", "CLA", "RS5", "S5", "A5",
];

const norm = (s: string) => s.trim().toLowerCase();

/**
 * Infers the pricing size category from the selected make/model.
 * Returns one of: "3rd-row" | "suv_truck" | "coupe" | "sedan"
 */
export const detectVehicleSize = (make: string, model: string): string => {
  if (!model) return "";
  const m = norm(model);
  if (THIRD_ROW_MODELS.some((x) => norm(x) === m)) return "3rd-row";
  if (TRUCK_SUV_MODELS.some((x) => norm(x) === m)) return "suv_truck";
  if (COUPE_MODELS.some((x) => norm(x) === m)) return "coupe";
  return "sedan";
};
