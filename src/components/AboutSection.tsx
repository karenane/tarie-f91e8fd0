import citizensImg from "@/assets/citizens-engage.jpg";
import splash2 from "@/assets/splash-2.png";
import splash4 from "@/assets/splash-4.png";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Main about text */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-20">
          <div>
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">About Tarié</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-6">
              Your catalyst
              <br />for change
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Nigeria's governance was built on frameworks inherited over 80 years ago — post or pre colonialism systems that most leaders were born into. Tarié is the digital infrastructure that modernizes how citizens and government connect, communicate, and collaborate.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We're building a two-way platform where citizens can propose and discuss community priorities, while government officials communicate directly to the people they serve. No more invisible communities. No more unheard voices.
            </p>
            <p className="font-bold text-foreground text-lg">
              Uncompromising civic engagement. Direct communication. Governance that fits your community.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={citizensImg} alt="Citizens and officials engaged in dialogue" className="w-full h-full object-cover" loading="lazy" width={1024} height={1024} />
          </div>
        </div>

        {/* Three-part imagery strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
            <img src={citizensImg} alt="Civic engagement" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
            <img src={splash2} alt="Stay informed with Tarie" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
            <img src={splash4} alt="Community proposals and voting" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
