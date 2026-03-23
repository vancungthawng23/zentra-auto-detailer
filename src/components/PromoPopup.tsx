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
        <DialogContent className="max-w-[92vw] sm:max-w-lg p-0 overflow-hidden border-none bg-background shadow-2xl [&>button]:hidden rounded-2xl">
          {/* Close button */}
          <button
            onClick={handleDismiss}
            className="absolute top-2 right-2 z-20 w-7 h-7 rounded-full bg-foreground/10 hover:bg-foreground/20 flex items-center justify-center transition-colors"
          >
            <X className="h-3.5 w-3.5 text-foreground/70" />
          </button>

          <div className="flex flex-row">
            {/* Image side */}
            <div className="w-2/5 min-h-[260px]">
              <img
                src={promoImage}
                alt="Professional auto detailing"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content side */}
            <div className="w-3/5 p-4 sm:p-6 flex flex-col justify-center">
              <h2 className="text-lg sm:text-2xl font-display font-black text-primary uppercase leading-tight mb-1.5">
                Fresh Ride,<br />Clean Car!
              </h2>

              <p className="text-foreground/80 text-xs sm:text-sm mb-0.5">
                Get 10–25% off your first detail!
              </p>
              <p className="text-foreground/60 text-[11px] sm:text-xs mb-2 sm:mb-3">
                Start fresh with a professionally detailed ride.
              </p>

              <Button
                onClick={handleBook}
                size="sm"
                className="w-full text-xs sm:text-sm font-bold h-8 sm:h-10 rounded-lg"
              >
                Book Now & Save
              </Button>

              <div className="mt-2 sm:mt-3 bg-accent/50 border border-accent rounded-md px-3 py-1.5 text-center">
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-0">Use promo code</p>
                <p className="text-sm sm:text-base font-bold tracking-widest text-primary">FIRST10</p>
              </div>

              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1.5 sm:mt-2 text-center">
                New customers only · Enter code at booking
              </p>
            </div>
          </div>
        </DialogContent>
    </Dialog>
  );
};

export default PromoPopup;
