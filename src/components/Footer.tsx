import { Link } from "react-router-dom";
import logo from "@/assets/tarie-logo-new.png";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gold py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
             <img src={logo} alt="Tarié" className="h-12 mb-2 brightness-0 invert" />
             <p className="text-primary-foreground font-bold text-sm tracking-wide mb-3">Development Reimagined</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">About Us</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Our Services</Link>
              <Link to="/for-officials" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">For Officials</Link>
              <a href="/#citizens" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">For Citizens</a>
              <a href="/#features" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">App Features</a>
              <a href="/#faq" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">FAQ</a>
            </div>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-5">Get Involved</h3>
            <div className="flex flex-col gap-3">
              <a href="/#waitlist" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Join App Waitlist</a>
              <Link to="/volunteer" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Volunteer With Us</Link>
              <a href="https://docs.google.com/forms/d/1d79suMxK02nxHKCEFFckFUsP8rkBNY428kVbYYj36pE/edit#responses" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Share Your Insight (Survey)</a>
            </div>
            <h3 className="text-primary-foreground font-bold mb-4 mt-8">Follow Us</h3>
            <div className="flex flex-col gap-3">
              <a href="https://www.instagram.com/usetarieapp/" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Instagram</a>
              <a href="https://x.com/usetarieapp" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">Twitter / X</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-5">Contact Us</h3>
            <div className="flex flex-col gap-4">
              <a href="mailto:karen@tarie.org" className="flex items-center gap-2 text-sm text-primary-foreground hover:text-primary-foreground transition-colors">
                <Mail className="w-4 h-4 shrink-0 text-primary-foreground" />
                karen@tarie.org
              </a>
              <a href="tel:08147367461" className="flex items-center gap-2 text-sm text-primary-foreground hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4 shrink-0 text-primary-foreground" />
                08147367461
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-foreground">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary-foreground" />
                <span>Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/80">
            © 2026 Tarié. All rights reserved. 🇳🇬 Built and deployed by Nigerians, for Nigerians.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
