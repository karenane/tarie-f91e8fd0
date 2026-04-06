const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Your Catalyst for Change</p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-6">
            Modernizing governance
            <br />infrastructure
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            Nigeria's governance was built on frameworks inherited over 80 years ago — pre and post colonialism systems that most leaders were born into. Tarié — Development Reimagined aims to reimagine these systems and build governance infrastructure that fosters uncompromising civic engagement and promotes direct communication.
          </p>
          <p className="font-bold text-foreground text-lg">
            Uncompromising civic engagement. Direct communication. Governance that fits your community.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
