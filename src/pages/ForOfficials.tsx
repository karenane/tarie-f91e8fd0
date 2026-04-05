import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, BarChart3, Handshake, MessageCircle, Users, Brain, ArrowRight } from "lucide-react";

const benefits = [
  {
    icon: MessageCircle,
    title: "Direct Communication Channel",
    desc: "Reach your constituents instantly — no middlemen, no distortion. Communicate policies, updates, and decisions directly to the people in your ward, LGA, or state.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Community Insights",
    desc: "See what your communities actually need, backed by citizen proposals, votes, and AI-synthesized data. Make governance decisions grounded in real community feedback.",
  },
  {
    icon: Handshake,
    title: "Streamlined Governance",
    desc: "Reduce outsourcing and bureaucracy. Focus on what matters — serving your people efficiently with modern digital tools designed for public service delivery.",
  },
  {
    icon: Shield,
    title: "Accountability & Trust",
    desc: "Build public trust through transparent communication. When citizens see their leaders listening and responding, governance becomes a partnership — not a mystery.",
  },
  {
    icon: Brain,
    title: "AI-Powered Data Synthesis",
    desc: "Citizen reports, proposals, and feedback are synthesized by AI into clear, actionable intelligence — so you spend less time sorting data and more time acting on it.",
  },
  {
    icon: Users,
    title: "Civic Engineers Support",
    desc: "Trained political science graduates work directly with your office to aggregate citizen feedback, translate community needs, and ensure technology enhances your governance.",
  },
];

const ForOfficials = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-16 bg-forest-dark">
        <div className="container relative z-10 mx-auto px-4 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">For Government Officials</p>
            <h1 className="text-4xl md:text-6xl font-black text-primary-foreground leading-tight mb-6">
              Govern smarter.{" "}
              <span className="text-gold">Connect directly.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed mb-8">
              The system has so many hiccups it hinders your progress, makes your work invisible, or so cumbersome you can barely focus. Tarié streamlines governance so your good plans actually reach the people.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/#waitlist" className="inline-flex items-center justify-center rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity">
                Get Early Access
              </a>
              <Link to="/services" className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem statement */}
      <section className="py-16 md:py-24 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">The Challenge</p>
            <h2 className="text-2xl md:text-4xl font-black text-foreground leading-tight mb-6">
              Good governance requires modern tools
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nigeria's governance was built on frameworks inherited over 80 years ago. Officials operate within systems that weren't designed for modern communication, transparency, or efficiency. The result? Even the best intentions get lost in bureaucracy, misinformation fills the gaps, and citizens feel unheard. Tarié changes that equation.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">What You Get</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              How Tarié empowers your office
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card rounded-2xl p-7 border border-border shadow-sm hover:shadow-xl transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <b.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-way communication */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-gold font-bold tracking-widest uppercase text-sm mb-3">A Two-Way Street</p>
              <h2 className="text-3xl md:text-5xl font-black text-primary-foreground leading-tight mb-6">
                Communication flows both ways
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-2xl mx-auto">
                Tarié isn't just a complaint box. It's a genuine two-way platform where citizens report to government, and government communicates back — directly, transparently, and in real-time.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-primary-foreground/10 rounded-2xl p-8 border border-primary-foreground/10">
                <div className="flex items-center gap-3 mb-4">
                  <ArrowRight className="w-6 h-6 text-gold" />
                  <h3 className="text-xl font-bold text-primary-foreground">Citizens → Government</h3>
                </div>
                <ul className="space-y-3 text-primary-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Report infrastructure issues with photos & video</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Propose community development projects</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Vote on priorities and needs</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Track delivery of government promises</li>
                </ul>
              </div>
              <div className="bg-primary-foreground/10 rounded-2xl p-8 border border-primary-foreground/10">
                <div className="flex items-center gap-3 mb-4">
                  <ArrowRight className="w-6 h-6 text-gold rotate-180" />
                  <h3 className="text-xl font-bold text-primary-foreground">Government → Citizens</h3>
                </div>
                <ul className="space-y-3 text-primary-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Communicate policies and decisions directly</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Respond to community reports and concerns</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Share development progress updates</li>
                  <li className="flex items-start gap-2"><span className="text-gold mt-1">•</span>Eliminate misinformation through direct messaging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-sand">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">Ready to modernize your governance?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Join the growing number of officials who want direct, transparent communication with their constituents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/#waitlist" className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-forest-dark transition-colors">
              Join the Waitlist
            </a>
            <a href="https://docs.google.com/forms/d/1d79suMxK02nxHKCEFFckFUsP8rkBNY428kVbYYj36pE/edit#responses" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border-2 border-border px-8 py-3.5 text-base font-bold text-foreground hover:bg-muted transition-colors">
              Share Your Insight
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForOfficials;
