import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import WaitlistModal from "@/components/WaitlistModal";

const HeroSection = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-end pt-16 pb-0">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/60 to-forest-dark/30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 pb-[232px] md:pb-[248px]">
        <div className="max-w-4xl">
          <p className="text-gold font-bold tracking-[0.25em] uppercase text-sm mb-5 animate-fade-up">
            Development Reimagined
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.05] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Governance systems built for the people,{" "}
            <span className="text-gold">by the people.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Modernizing how citizens and government connect, communicate, and collaborate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <button onClick={() => setWaitlistOpen(true)} className="inline-flex items-center justify-center rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity">
              Join the Waitlist — It's Free
            </button>
            <a href="#about" className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </div>

      <WaitlistModal isOpen={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </section>
  );
};

export default HeroSection;
