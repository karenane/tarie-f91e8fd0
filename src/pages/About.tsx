import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import founderPhoto from "@/assets/founder-photo.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import { Award, BookOpen, Users, Smartphone, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero — side by side with image */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center max-w-6xl mx-auto">
            <div className="text-left">
              <p className="text-primary font-bold tracking-widest uppercase text-sm mb-6">About Tarié</p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground leading-tight mb-6">
                Tarié bridges the gap between citizens and government —{" "}
                <span className="text-primary">giving every voice a direct path to the leaders who serve them.</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We are modernizing how citizens and government connect, communicate, and collaborate — starting in Nigeria.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={aboutHero} alt="Nigerian cityscape at golden hour" className="w-full h-auto object-cover" width={1024} height={1024} />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Quote — standalone section */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl md:text-2xl font-black text-primary-foreground/90 leading-snug">
              "The most critical infrastructure gap in Africa isn't technological. It's governance — and no one is treating it like the{" "}
              <span className="text-gold">systems problem</span> it actually is."
            </blockquote>
            <p className="text-primary-foreground/50 mt-6 text-base">— Karenane E. Iyakoregha, Founder of Tarié</p>
          </div>
        </div>
      </section>

      {/* Founder Bio */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={founderPhoto} alt="Karenane E. Iyakoregha, Founder of Tarié" className="w-full h-auto object-cover" loading="lazy" width={800} height={1000} />
              </div>
            </div>
            <div>
              <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Who She Is</p>
              <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mb-6">
                Meet the Founder
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-5">
                Hi, I'm <strong className="text-foreground">Karenane E. Iyakoregha</strong> — a founder building systems that close the gap between government and citizens.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                I hold a BSc in Political Science from the University of Ibadan, and I spent 7 years designing solutions that served millions across tech ecosystems. What I kept returning to was a question no product sprint could answer: why do the systems meant to govern and develop Africa remain the most neglected infrastructure on the continent?
              </p>
              <p className="text-foreground font-bold text-lg">
                That question became Tarié.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">The Problem</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mb-8">
              Why governance is Africa's most neglected infrastructure
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p>
                Nigeria's governance framework was inherited — not designed. Post-colonial systems, built over 80 years ago, were handed to a generation of leaders who were born into them, not trained to interrogate or improve them. The same is true across most of Africa.
              </p>
              <p>
                Meanwhile, the world modernized. Technology reshaped how we communicate, how we work, how we access services. But the architecture of how citizens and their governments relate to each other? Largely unchanged.
              </p>
              <p>
                This isn't an indictment of individuals. It's an indictment of systems we haven't invested in. Nigerians debate endlessly about which president was worse — but the pattern persists across administrations, across decades. The problem isn't only the people. It's the infrastructure they're operating inside.
              </p>
              <p className="text-foreground font-bold">
                Karenane believes that if governance is treated with the same rigor we apply to medicine, law, and engineering — with training pipelines, institutional memory, and modern tools — it can be transformed. And if it works in Nigeria, it can work across Africa.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Vision */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">The Vision</p>
            <h2 className="text-3xl md:text-5xl font-black text-primary-foreground leading-tight mb-6">
              Development Reimagined
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-6">
              Tarié is a governance innovation initiative built on a simple premise: governance is infrastructure, and infrastructure can be rebuilt. We are modernizing how government operates, how citizens participate, how leaders are developed before they serve and honored after, and how the hard-won lessons of one generation are passed deliberately to the next.
            </p>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-6">
              The old trains the young. The young innovates forward. And we measure everything — because we are committed not just to change, but to knowing whether it's actually working.
            </p>
            <p className="text-gold text-2xl font-black">
              If it works in Nigeria, it works in Africa.
            </p>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
};

export default About;
