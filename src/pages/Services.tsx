import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DataProtectionBanner from "@/components/DataProtectionBanner";
import servicesHero from "@/assets/services-hero.jpg";
import { Building2, Users, Leaf, Globe, Brain, BarChart3, Shield, Smartphone, Scale, Bot } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Governance Infrastructure",
    desc: "Modernized governance systems for state, local, and federal government. We build the digital rails that make governance efficient, transparent, and responsive — from ward-level to the national stage.",
  },
  {
    icon: Users,
    title: "Civic Technology Platform",
    desc: "Our centerpiece. For the first time, citizens can propose development projects, vote on community priorities, track whether promised projects were actually delivered, and receive official government communications directly — eliminating rumor and misinformation.",
  },
  {
    icon: BarChart3,
    title: "Economic Development Services",
    desc: "Strategic advisory and digital tools for state governments to attract investment, track development outcomes, and make data-driven economic decisions. We work with development committees and influence policies through evidence.",
  },
  {
    icon: Leaf,
    title: "Climate Action & Sustainability",
    desc: "Integrating climate-conscious planning into governance. Our tools help governments track environmental commitments, engage communities in sustainability initiatives, and align development with climate goals.",
  },
  {
    icon: Globe,
    title: "Effective Policy Conversations",
    desc: "Facilitating structured dialogue between citizens and government. No more shouting into the void — every voice is channeled, aggregated, and delivered to decision-makers with clarity and context.",
  },
  {
    icon: Brain,
    title: "AI-Powered Data Synthesis",
    desc: "We use artificial intelligence to synthesize citizen data — proposals, reports, votes, and feedback — into actionable intelligence before handing it off to officials. Governance decisions backed by real community insight.",
  },
  {
    icon: Scale,
    title: "AI Policy & Governance",
    desc: "Developing responsible AI policy frameworks for government agencies. We help shape the rules and guidelines that ensure AI is deployed ethically, transparently, and in the public interest across all levels of governance.",
  },
  {
    icon: Shield,
    title: "Security Control Rooms",
    desc: "Integrated digital security command centres for state and local governments. Real-time monitoring, citizen reporting, and coordinated response systems that keep communities safe.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-16">
        <div className="absolute inset-0">
          <img src={servicesHero} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/50" />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-8 py-20 md:py-28">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">Our Services</p>
          <h1 className="text-4xl md:text-6xl font-black text-primary-foreground leading-tight mb-6">
            Reimagining how governance<br />
            <span className="text-gold">operates and how citizens participate.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
            We provide a comprehensive suite of governance infrastructure services — from civic technology platforms, security control rooms to economic development consulting — all designed to make democracy work better for everyone.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">What We Do</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-4">
              A suite of solutions for modern governance
            </h2>
            <p className="text-muted-foreground text-lg">
              Among our platforms, the civic engagement app is the centerpiece — but our vision extends far beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-card rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all border border-border group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Civic Platform Spotlight */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
                <Smartphone className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary">The Centerpiece</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-6">
                The Tarié Civic Platform
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Any Nigerian with a mobile phone will know exactly who represents them at ward, local, state, and federal level — with direct contact details and accountability areas.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: "📋", title: "Propose Projects", desc: "Citizens can propose development projects for their community and rally support." },
                { icon: "🗳️", title: "Vote on Priorities", desc: "Democratic voting on community priorities — what matters most gets addressed first." },
                { icon: "📡", title: "Track Delivery", desc: "Track whether promised projects were actually delivered. Real accountability." },
                { icon: "📢", title: "Two-Way Communication", desc: "Citizens report issues and concerns to government. Government communicates directly back to the people. A true two-way street." },
              ].map((item) => (
                <div key={item.title} className="bg-card rounded-xl p-6 border border-border">
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data Protection */}
      <DataProtectionBanner />

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-primary-foreground leading-tight mb-6">
            Ready to reimagine governance?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Whether you're a citizen, government official, or development partner — share your insight with us and be part of the change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#waitlist" className="inline-flex items-center justify-center rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity">
              Join the App Waitlist
            </Link>
            <a href="https://docs.google.com/forms/d/1d79suMxK02nxHKCEFFckFUsP8rkBNY428kVbYYj36pE/edit#responses" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              Share Your Insight
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
