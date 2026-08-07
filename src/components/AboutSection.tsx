const stats = [
  {
    num: "80+",
    label: "Years of inherited governance frameworks",
  },
  {
    num: "100%",
    label: "Free civic engagement for all Nigerians",
  },
  {
    num: "Direct",
    label: "Citizen-to-government communication channel",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="max-w-[650px]">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Your Catalyst for Change</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-5">
              Modernizing governance
              <br />infrastructure
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-3">
              Nigeria's governance was built on frameworks inherited over 80 years ago — pre and post colonialism systems that most leaders were born into. Tarié — Development Reimagined aims to reimagine these systems and build governance infrastructure that fosters uncompromising civic engagement and promotes direct communication.
            </p>
            <p className="font-bold text-foreground text-lg">
              Uncompromising civic engagement. Direct communication. Governance that fits your community.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.num} className="bg-card rounded-2xl p-6 border border-border">
                <p className="text-gold font-black text-3xl mb-1">{stat.num}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;