import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarIcon, Check, ChevronLeft, ChevronRight, Tag, BadgePercent } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import VehicleStep, { VehicleEntry } from "@/components/booking/VehicleStep";
import { SERVICE_PRICES, getVehiclePrice, getSizeLabel, getOriginalPrice } from "@/data/pricingData";
import { Sparkles } from "lucide-react";

const steps = ["Vehicle", "Service", "Date & Time", "Contact", "Confirm"];

const VALID_PROMO_CODES: Record<string, number> = {
  "FIRST10": 10,
  "FIRST15": 15,
  "FIRST20": 20,
  "FIRST25": 25,
  "DETAIL10": 10,
};

const services = [
  {
    id: "interior",
    name: "Interior Detail",
    time: "1 – 1.5 hrs",
    description: "Full vacuum, deep clean, leather conditioning & more",
    startingAt: 75,
  },
  {
    id: "exterior",
    name: "Exterior Detail",
    time: "1 – 1.5 hrs",
    description: "Hand wash, tire & wheel care & more",
    startingAt: 75,
  },
  {
    id: "premium",
    name: "Zentra Premium Detail",
    time: "1.5 – 3 hrs",
    description: "Interior + Exterior combined — best value",
    startingAt: 140,
    badge: "Best Value",
  },
];

const timeSlots = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"];

const BookAppointment = () => {
  const { toast } = useToast();
  const formTopRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  const goToStep = (newStep: number) => {
    setStep(newStep);
    setTimeout(() => formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };
  const [service, setService] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [vehicles, setVehicles] = useState<VehicleEntry[]>([{ make: "", model: "", size: "", year: "" }]);
  const [contact, setContact] = useState({ name: "", email: "", phone: "", address: "" });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectedService = services.find(s => s.id === service);
  const prices = SERVICE_PRICES[service] || SERVICE_PRICES["interior"];
  const basePrice = vehicles.reduce((sum, v) => sum + getVehiclePrice(service, v.size), 0);
  const discountAmount = appliedPromo ? (basePrice * appliedPromo.discount) / 100 : 0;
  const finalPrice = basePrice - discountAmount;

  const applyPromoCode = () => {
    const code = promoCode.trim().toUpperCase();
    const discount = VALID_PROMO_CODES[code];
    if (discount) {
      setAppliedPromo({ code, discount });
      setPromoError("");
      toast({ title: "Promo Applied!", description: `${discount}% discount has been applied.` });
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid promo code");
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    setPromoError("");
  };

  const canNext = () => {
    if (step === 0) return vehicles.every(v => !!v.year && !!v.make && !!v.model && !!v.size);
    if (step === 1) return !!service;
    if (step === 2) return !!date && !!time;
    if (step === 3) return !!contact.name && !!contact.email && !!contact.phone && !!contact.address && agreedToTerms;
    return true;
  };

  const handleSubmit = async () => {
    if (!date) return;
    setSubmitting(true);
    try {
      const bookings = vehicles.map(v => ({
        service: selectedService?.name || service,
        booking_date: format(date, "yyyy-MM-dd"),
        booking_time: time,
        vehicle_year: v.year,
        vehicle_make: v.make,
        vehicle_model: v.model,
        vehicle_size: v.size,
        customer_name: contact.name.trim(),
        customer_email: contact.email.trim(),
        customer_phone: contact.phone.trim(),
        customer_address: contact.address.trim(),
        status: "pending",
        promo_code: appliedPromo?.code || null,
        discount_percent: appliedPromo?.discount || 0,
        price: (() => { const vPrice = getVehiclePrice(service, v.size); return appliedPromo ? vPrice * (1 - appliedPromo.discount / 100) : vPrice; })(),
      } as any));

      const { error } = await supabase.from("bookings").insert(bookings);

      if (error) throw error;
      setSubmitted(true);
      toast({ title: "Booking Confirmed!", description: "We'll reach out to confirm your appointment." });
    } catch (err: any) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="py-20">
        <div className="container max-w-lg">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-display font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-muted-foreground mb-6">Thank you, {contact.name}. We'll contact you to confirm your {services.find(s => s.id === service)?.name} on {date && format(date, "MMMM d, yyyy")} at {time}.</p>
            <Card>
              <CardContent className="p-6 text-left space-y-2 text-sm">
                <p><span className="font-semibold">Service:</span> {selectedService?.name}</p>
                <p><span className="font-semibold">Date:</span> {date && format(date, "MMMM d, yyyy")}</p>
                <p><span className="font-semibold">Time:</span> {time}</p>
                {vehicles.map((v, i) => (
                  <p key={i}><span className="font-semibold">Vehicle{vehicles.length > 1 ? ` ${i + 1}` : ""}:</span> {v.year} {v.make} {v.model} ({v.size})</p>
                ))}
                <p><span className="font-semibold">Address:</span> {contact.address}</p>
                {appliedPromo && (
                  <div className="pt-2 mt-2 border-t border-border">
                    <p className="text-primary font-semibold">🎉 {appliedPromo.discount}% discount applied (Code: {appliedPromo.code})</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="container max-w-2xl">
        <div ref={formTopRef} className="text-center mb-10">
          <p className="text-primary font-semibold uppercase tracking-wide text-sm mb-2">Schedule Your Detail</p>
          <h1 className="text-3xl md:text-5xl font-display font-bold">Book Appointment</h1>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors", i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className={cn("hidden sm:block w-8 md:w-16 h-0.5 mx-1", i < step ? "bg-primary" : "bg-muted")} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            <Card>
              <CardContent className="p-6 md:p-8">
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-display font-bold mb-4">Choose a Service</h2>
                    {services.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setService(s.id)}
                        className={cn(
                          "w-full text-left p-5 rounded-xl border-2 transition-all relative",
                          service === s.id
                            ? "border-primary bg-accent shadow-sm"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        {"badge" in s && s.badge && (
                          <span className="absolute -top-2.5 right-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-0.5 rounded-full flex items-center gap-1">
                            <Sparkles className="h-3 w-3" /> {s.badge}
                          </span>
                        )}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-base">{s.name}</span>
                            <p className="text-xs text-muted-foreground mt-1">{s.description}</p>
                          </div>
                          <div className="text-right shrink-0 ml-4">
                            <span className="text-sm font-bold">${getVehiclePrice(s.id, vehicles[0]?.size) || s.startingAt}{vehicles.length > 1 ? " / vehicle" : ""}</span>
                            <p className="text-[10px] text-muted-foreground">{s.time}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-display font-bold">Pick Date & Time</h2>
                    <div>
                      <Label className="mb-2 block">Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className={cn("w-full justify-start text-left", !date && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : "Select a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => { const today = new Date(); today.setHours(0,0,0,0); const maxDate = new Date(); maxDate.setMonth(maxDate.getMonth() + 2); return d < today || d > maxDate; }} className="pointer-events-auto" />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div>
                      <Label className="mb-2 block">Time</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map((t) => (
                          <button key={t} onClick={() => setTime(t)} className={cn("py-2 px-3 rounded-lg border text-sm font-medium transition-all", time === t ? "border-primary bg-accent text-accent-foreground" : "border-border hover:border-primary/50")}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 0 && (
                  <VehicleStep vehicles={vehicles} onChange={setVehicles} service={service} />
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-display font-bold mb-4">Contact Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} maxLength={100} />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input type="tel" inputMode="numeric" placeholder="(555) 555-5555" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value.replace(/[^0-9()\-\s+]/g, '') })} maxLength={20} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} maxLength={255} />
                    </div>
                     <div className="space-y-2">
                       <Label>Service Address</Label>
                       <Input placeholder="Where should we come?" value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} maxLength={300} />
                     </div>

                     {/* Agreement section */}
                     <div className="mt-4 p-4 rounded-xl border border-border bg-muted/50 space-y-3">
                       <h3 className="text-sm font-semibold">Service Agreement</h3>
                       <div className="text-xs text-muted-foreground space-y-2 max-h-32 overflow-y-auto pr-2">
                         <p>By booking a detailing service with Zentra Auto Detailing, you agree to the following:</p>
                         <ul className="list-disc pl-4 space-y-1">
                           <li>You authorize Zentra Auto Detailing to perform the selected detailing service on your vehicle at the specified location.</li>
                           <li>You understand that final pricing may vary based on vehicle condition and size, and will be confirmed before service begins.</li>
                           <li>Cancellations must be made at least 24 hours in advance. Failure to cancel within 24 hours will be subject to a $25 cancellation fee.</li>
                           <li>Zentra Auto Detailing is not responsible for pre-existing damage, scratches, or mechanical issues with the vehicle.</li>
                           <li>You confirm that all information provided is accurate and that you are the owner or authorized representative of the vehicle.</li>
                           <li>Promo codes and discounts are subject to terms and conditions and may not be combined with other offers.</li>
                         </ul>
                       </div>
                       <div className="flex items-start gap-3 pt-2 border-t border-border">
                         <Checkbox
                           id="agreement"
                           checked={agreedToTerms}
                           onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                         />
                         <label htmlFor="agreement" className="text-sm leading-tight cursor-pointer">
                           I have read and agree to the service agreement and terms above.
                         </label>
                       </div>
                     </div>
                   </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-display font-bold mb-4">Confirm Booking</h2>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Service</span><span className="font-semibold">{selectedService?.name}</span></div>
                      <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Date</span><span className="font-semibold">{date && format(date, "MMMM d, yyyy")}</span></div>
                      <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Time</span><span className="font-semibold">{time}</span></div>
                       {vehicles.map((v, i) => {
                         const isPremium = service === "premium";
                         const vPrice = getVehiclePrice(service, v.size);
                         const origPrice = isPremium ? getOriginalPrice(v.size) : null;
                         return (
                           <div key={i} className="flex justify-between py-2 border-b">
                             <span className="text-muted-foreground">Vehicle{vehicles.length > 1 ? ` ${i + 1}` : ""}</span>
                              <span className="font-semibold">
                                {v.year} {v.make} {v.model} ({getSizeLabel(v.size)}) —{" "}
                               {isPremium && origPrice && (
                                 <span className="line-through text-muted-foreground font-normal">${origPrice}</span>
                               )}{" "}
                               ${vPrice}
                             </span>
                           </div>
                         );
                       })}
                       <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Name</span><span className="font-semibold">{contact.name}</span></div>
                       <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Phone</span><span className="font-semibold">{contact.phone}</span></div>
                       <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Email</span><span className="font-semibold">{contact.email}</span></div>
                       <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">Address</span><span className="font-semibold">{contact.address}</span></div>
                    </div>
                       
                    {/* Promo Code Section */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-dashed border-primary/30 bg-accent/30">
                      <div className="flex items-center gap-2 mb-3">
                        <Tag className="h-4 w-4 text-primary" />
                        <span className="text-sm font-semibold">Have a promo code?</span>
                      </div>
                      {appliedPromo ? (
                        <div className="flex items-center justify-between bg-primary/10 rounded-lg px-4 py-3">
                          <div className="flex items-center gap-2">
                            <BadgePercent className="h-5 w-5 text-primary" />
                            <span className="font-bold text-primary">{appliedPromo.code}</span>
                            <span className="text-sm text-muted-foreground">– {appliedPromo.discount}% off</span>
                          </div>
                          <Button variant="ghost" size="sm" onClick={removePromo} className="text-destructive hover:text-destructive">
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Input
                            placeholder="Enter promo code"
                            value={promoCode}
                            onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoError(""); }}
                            maxLength={20}
                            className="uppercase tracking-wide"
                          />
                          <Button onClick={applyPromoCode} disabled={!promoCode.trim()} variant="outline">
                            Apply
                          </Button>
                        </div>
                      )}
                      {promoError && <p className="text-destructive text-xs mt-2">{promoError}</p>}
                    </div>

                    {/* Pricing summary — after promo */}
                    <div className="pt-4 mt-2 space-y-1">
                      {service === "premium" && (
                        <div className="flex justify-between py-1 text-muted-foreground text-sm">
                          <span>Original Total (Int. + Ext.)</span>
                          <span className="line-through">${vehicles.reduce((sum, v) => sum + getOriginalPrice(v.size), 0)}</span>
                        </div>
                      )}
                      {(appliedPromo || service === "premium") && (
                        <div className="flex justify-between py-1 text-sm">
                          <span className="text-muted-foreground">Subtotal {service === "premium" ? "(bundle discount)" : ""}</span>
                          <span className={appliedPromo ? "line-through text-muted-foreground" : "font-semibold"}>${basePrice}</span>
                        </div>
                      )}
                      {appliedPromo && (
                        <div className="flex justify-between py-1 text-sm text-primary">
                          <span>Promo ({appliedPromo.code} – {appliedPromo.discount}% off)</span>
                          <span>-${Math.round(discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-2 border-t border-border mt-2">
                        <span className="font-bold">Estimated Total</span>
                        <span className="font-bold text-xl text-primary">Starting at ${Math.round(finalPrice)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  <Button variant="outline" onClick={() => goToStep(step - 1)} disabled={step === 0}>
                    <ChevronLeft className="mr-1 h-4 w-4" /> Back
                  </Button>
                  {step < 4 ? (
                    <Button onClick={() => goToStep(step + 1)} disabled={!canNext()}>
                      Next <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} disabled={submitting}>
                      {submitting ? "Submitting..." : "Confirm Booking"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BookAppointment;
