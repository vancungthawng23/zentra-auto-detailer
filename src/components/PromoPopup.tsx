import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const PromoPopup = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const dismissed = sessionStorage.getItem("promo-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setOpen(false);
    sessionStorage.setItem("promo-dismissed", "true");
  };

  const handleBook = () => {
    handleDismiss();
    navigate("/book");
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleDismiss(); }}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden border-none bg-transparent shadow-2xl [&>button]:hidden">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="relative rounded-2xl overflow-hidden"
        >
          {/* Background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/85" />

          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/20 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-primary/15 blur-2xl" />

          {/* Content */}
          <div className="relative z-10 px-8 py-10 text-center">
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
            >
              <X className="h-4 w-4 text-background/70" />
            </button>

            {/* Badge */}
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-primary">
                Limited Time
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-5xl md:text-6xl font-display font-black text-background mb-1">
                10–25<span className="text-primary">%</span> Off
              </h2>
              <p className="text-lg text-background/70 mb-8">
                your first detailing service
              </p>
            </motion.div>

            {/* Divider */}
            <div className="w-16 h-0.5 bg-primary/40 mx-auto mb-8" />

            {/* CTA */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={handleBook}
                size="lg"
                className="w-full text-base font-bold h-14 rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
              >
                Book Now & Save
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 bg-background/10 border border-background/20 rounded-lg px-4 py-3"
            >
              <p className="text-xs text-background/50 mb-1">Use promo code</p>
              <p className="text-lg font-bold tracking-widest text-primary">FIRST20</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-xs text-background/40 mt-4"
            >
              New customers only · Enter code at booking
            </motion.p>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default PromoPopup;
