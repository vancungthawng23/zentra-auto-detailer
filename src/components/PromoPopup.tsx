import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import promoImage from "@/assets/promo-wash.jpg";

const PromoPopup = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setOpen(false);
  };

  const handleBook = () => {
    handleDismiss();
    navigate("/book");
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleDismiss(); }}>
        <DialogContent className="max-w-[92vw] sm:max-w-2xl p-0 overflow-hidden border-none bg-background shadow-2xl [&>button]:hidden rounded-2xl max-h-[85vh]">
          {/* Close button */}
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-foreground/10 hover:bg-foreground/20 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4 text-foreground/70" />
          </button>

          <div className="flex flex-col sm:flex-row">
            {/* Image side */}
            <div className="sm:w-1/2 h-32 sm:h-auto">
              <img
                src={promoImage}
                alt="Professional auto detailing"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content side */}
            <div className="sm:w-1/2 p-5 sm:p-8 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-primary uppercase leading-tight mb-2 sm:mb-4">
                Fresh Ride,<br />Clean Car!
              </h2>

              <p className="text-foreground/80 text-sm mb-0.5 sm:mb-1">
                Get 10–25% off your first detail!
              </p>
              <p className="text-foreground/60 text-xs sm:text-sm mb-3 sm:mb-6">
                Start fresh with a professionally detailed ride.
              </p>

              <Button
                onClick={handleBook}
                size="lg"
                className="w-full text-sm sm:text-base font-bold h-10 sm:h-12 rounded-xl"
              >
                Book Now & Save
              </Button>

              <div className="mt-3 sm:mt-4 bg-accent/50 border border-accent rounded-lg px-4 py-2 text-center">
                <p className="text-xs text-muted-foreground mb-0.5">Use promo code</p>
                <p className="text-base sm:text-lg font-bold tracking-widest text-primary">FIRST10</p>
              </div>

              <p className="text-xs text-muted-foreground mt-2 sm:mt-3 text-center">
                New customers only · Enter code at booking
              </p>
            </div>
          </div>
        </DialogContent>
    </Dialog>
  );
};

export default PromoPopup;
