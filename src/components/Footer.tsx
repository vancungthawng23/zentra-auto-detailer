import { Link } from "react-router-dom";
import { Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-display font-bold mb-4">
            <span className="text-primary">Zentra</span> Auto Detailing
          </h3>
          <p className="text-sm opacity-70 max-w-xs">
            Professional mobile auto detailing serving the Indianapolis area. We come to you.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm opacity-70">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/book" className="hover:text-primary transition-colors">Book Appointment</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/zentra_detailing?igsh=MWJ3c3lxNHViY3BwZg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61576691660259" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://www.tiktok.com/@zentra_detailing" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.26 8.26 0 004.76 1.5V7.12a4.83 4.83 0 01-1-.43z"/></svg>
            </a>
          </div>
          <p className="text-sm opacity-70 mt-4">Indianapolis, IN & Surrounding Areas</p>
        </div>
      </div>
      <div className="border-t border-background/10 mt-8 pt-8 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Zentra Auto Detailing. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
