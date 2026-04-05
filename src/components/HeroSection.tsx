import heroBg from "@/assets/hero-bg.jpg";
import splash1 from "@/assets/splash-1.png";
import splash3 from "@/assets/splash-3.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end pt-16 pb-0">
      {/* Background image - full bleed */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/60 to-forest-dark/30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 pb-16 md:pb-24">
        <div className="max-w-4xl">
          <p className="text-gold font-bold tracking-[0.25em] uppercase text-sm mb-5 animate-fade-up">
            Development Reimagined
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.05] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Modernizing how citizens and government{" "}
            <span className="text-gold">connect, communicate, and collaborate.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            For decades, Nigeria's governance framework remained inherited and unchanged. Tarié bridges the gap between citizens and government — giving every voice a direct path to the leaders who serve them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#waitlist" className="inline-flex items-center justify-center rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity">
              Join the Waitlist — It's Free
            </a>
            <a href="#about" className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              Learn More
            </a>
          </div>
        </div>

        {/* Two-part app imagery */}
        <div className="hidden lg:flex gap-6 absolute right-8 bottom-12">
          <div className="w-44 h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-foreground/10 rotate-[-3deg]">
            <img src={splash1} alt="Tarie app - Bridge the Gap" className="w-full h-full object-cover" />
          </div>
          <div className="w-44 h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-foreground/10 rotate-[3deg] mt-8">
            <img src={splash3} alt="Tarie app - Know Your Leaders" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
