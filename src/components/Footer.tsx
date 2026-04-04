import { Link } from "react-router-dom";
import logo from "@/assets/tarie-logo-new.svg";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-forest-dark py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={logo} alt="Tarié" className="h-12 brightness-0 invert mb-4" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-4">
              Modernized governance infrastructure bridging the gap between citizens and government in Nigeria.
            </p>
            <p className="text-gold text-xs font-bold uppercase tracking-wider">
              Built and deployed by Nigerians, for Nigerians.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">About Us</Link>
              <Link to="/services" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Our Services</Link>
              <a href="/#citizens" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">For Citizens</a>
              <a href="/#officials" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">For Officials</a>
              <a href="/#features" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">App Features</a>
              <a href="/#faq" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">FAQ</a>
            </div>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-4">Get Involved</h3>
            <div className="flex flex-col gap-2">
              <a href="/#waitlist" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Join App Waitlist</a>
              <Link to="/volunteer" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Volunteer With Us</Link>
              <a href="https://docs.google.com/forms/d/1d79suMxK02nxHKCEFFckFUsP8rkBNY428kVbYYj36pE/edit#responses" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Share Your Insight (Survey)</a>
            </div>
            <h3 className="text-primary-foreground font-bold mb-3 mt-6">Follow Us</h3>
            <div className="flex flex-col gap-2">
              <a href="https://www.instagram.com/usetarieapp/" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Instagram</a>
              <a href="https://x.com/usetarieapp" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">Twitter / X</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <a href="mailto:Contactus@tarie.org" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                Contactus@tarie.org
              </a>
              <a href="tel:08147367461" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                08147367461
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/60">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Delta State, Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} Tarié. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/40 text-center md:text-right">
            🇳🇬 Built and deployed by Nigerians, for Nigerians. Building a better Nigeria, one connection at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
