import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import interiorImage from "@/assets/interior-detail.jpg";
import exteriorImage from "@/assets/exterior-detail.jpg";
import premiumImage from "@/assets/premium-detail.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const packages = [
  {
    title: "Interior Detail",
    time: "1.5 – 2 hours",
    image: interiorImage,
    features: [
      "Full vacuum (seats, carpets, trunk)",
      "Dashboard & console deep clean",
      "Door panels & jambs wiped down",
      "Leather/vinyl conditioning",
      "Stain & spot removal",
      "Window cleaning (inside)",
      "Air freshener application",
      "Cup holders & crevice detail",
    ],
  },
  {
    title: "Exterior Detail",
    time: "1.5 – 2 hours",
    image: exteriorImage,
    features: [
      "Hand wash & dry",
      "Clay bar treatment",
      "One-step polish",
      "Wax/sealant application",
      "Tire & wheel cleaning + dressing",
      "Trim restoration",
      "Window treatment (outside)",
      "Door jambs cleaned",
    ],
  },
  {
    title: "Zentra Premium Detail",
    time: "2.5 – 3 hours",
    image: premiumImage,
    highlight: true,
    features: [
      "Everything in Interior + Exterior",
      "Multi-step paint correction",
      "Ceramic coating prep",
      "Engine bay detail",
      "Headlight restoration",
      "Exhaust tip polishing",
      "Detailed wheel barrel cleaning",
      "Full interior steam clean",
    ],
  },
];

const pricing = [
  { size: "Coupe", interior: 75, exterior: 75, original: 150, premium: Math.round(150 * 0.85) },
  { size: "Sedan", interior: 75, exterior: 75, original: 150, premium: Math.round(150 * 0.85) },
  { size: "SUV/Truck", interior: 85, exterior: 85, original: 170, premium: Math.round(170 * 0.85) },
  { size: "3rd Row", interior: 85, exterior: 85, original: 170, premium: Math.round(170 * 0.85) },
];

const Services = () => (
  <>
    <section className="py-20">
      <div className="container">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-14">
          <p className="text-primary font-semibold uppercase tracking-wide text-sm mb-2">What We Offer</p>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">Our Detailing Packages</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Every vehicle gets the attention it deserves. Choose the package that fits your needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <motion.div key={pkg.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: i * 0.15 } } }}>
              <Card className={`overflow-hidden h-full flex flex-col ${pkg.highlight ? "ring-2 ring-primary" : ""}`}>
                <div className="aspect-video overflow-hidden relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                  {pkg.highlight && (
                    <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
                  )}
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-display font-bold">{pkg.title}</h2>
                    <span className="text-xs font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full">{pkg.time}</span>
                  </div>
                  <ul className="space-y-3 flex-1 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={pkg.highlight ? "" : "variant-outline"}>
                    <Link to="/book">Book This Service</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Pricing Section */}
    <section className="py-20 bg-secondary">
      <div className="container max-w-4xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Pricing</h2>
          <p className="text-muted-foreground text-sm mb-1">Starting prices by vehicle size. Premium = Interior + Exterior at 15% off.</p>
          <div className="w-12 h-1 bg-primary rounded mb-8" />

          {/* Table header */}
          <div className="grid grid-cols-4 gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground pb-3 border-b border-border">
            <span>Vehicle Size</span>
            <span className="text-center">Interior</span>
            <span className="text-center">Exterior</span>
            <span className="text-center text-primary">Premium</span>
          </div>

          {pricing.map((item, i) => (
            <motion.div
              key={item.size}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.4, delay: i * 0.1 } } }}
              className="grid grid-cols-4 gap-2 items-center py-4 border-b border-border text-sm"
            >
              <span className="font-bold text-foreground">{item.size}</span>
              <span className="text-center">${item.interior}</span>
              <span className="text-center">${item.exterior}</span>
              <span className="text-center font-bold text-primary flex flex-col items-center">
                <span className="line-through text-muted-foreground text-xs font-normal">${item.original}</span>
                <span>${item.premium}</span>
              </span>
            </motion.div>
          ))}

          <p className="text-sm text-muted-foreground mt-6">
            This is a mobile detail. Services will be conducted at YOUR location. Final pricing may vary based on vehicle condition.
          </p>
          <div className="w-12 h-1 bg-primary rounded mt-6" />
        </motion.div>
      </div>
    </section>
  </>
);

export default Services;
