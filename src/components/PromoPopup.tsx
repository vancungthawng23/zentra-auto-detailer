import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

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
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-none bg-transparent shadow-none [&>button]:hidden">
        <div className="relative bg-primary rounded-2xl p-8 text-center text-primary-foreground">
          <button onClick={handleDismiss} className="absolute top-3 right-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            <X className="h-5 w-5" />
          </button>

          <div className="mx-auto w-14 h-14 bg-primary-foreground/20 rounded-full flex items-center justify-center mb-5">
            <Sparkles className="h-7 w-7" />
          </div>

          <p className="uppercase tracking-widest text-xs font-semibold text-primary-foreground/80 mb-2">Limited Time Offer</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">10–25% Off</h2>
          <p className="text-lg text-primary-foreground/90 mb-6">your first detailing service!</p>

          <Button onClick={handleBook} variant="secondary" size="lg" className="w-full font-bold text-base">
            Book Now & Save
          </Button>

          <p className="text-xs text-primary-foreground/60 mt-4">New customers only. Discount applied at checkout.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PromoPopup;
