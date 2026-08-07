import { Users, Building2, MessageCircle, Eye, Megaphone, Shield, BarChart3, Handshake, ArrowRight } from "lucide-react";

const UserGroupSection = () => {
  return (
    <section className="pt-[150px] pb-12 md:pb-16 bg-sand">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Who It's For</p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
            Built for everyone in the system
          </h2>
        </div>

        {/* Side-by-side cards like Admissions/Financial Aid layout */}
        <div className="grid md:grid-cols-2 gap-0 border border-border rounded-2xl overflow-hidden bg-card">
          {/* For Citizens */}
          <div id="citizens" className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-5">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">For Citizens</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-4">
              Your voice matters. Now it has a direct path.
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              For years, citizens have been far from government — their opinions unheard, their communities invisible. Tarié gives you a direct channel to the officials who serve your ward, your LGA, your state.
            </p>
            <div className="space-y-4 border-t border-border pt-6">
              {[
                { icon: Megaphone, title: "Report Issues Directly", desc: "Report civil unrest, infrastructure problems, or community needs straight to your leaders." },
                { icon: MessageCircle, title: "Propose & Vote", desc: "Submit proposals for your community and vote on immediate development priorities." },
                { icon: Eye, title: "Know Your Leaders", desc: "Access a directory of all government officials in your state and across Nigeria." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Officials */}
          <div id="officials" className="p-8 md:p-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-5">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">For Government Officials</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-4">
              Govern smarter. Connect directly.
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The system has so many hiccups it hinders your progress, makes your work invisible, or so cumbersome you can barely focus. Tarié streamlines governance so your good plans actually reach the people.
            </p>
            <div className="space-y-4 border-t border-border pt-6">
              {[
                { icon: Shield, title: "Direct Communication Channel", desc: "Reach your constituents instantly — no middlemen, no distortion." },
                { icon: BarChart3, title: "Real-Time Community Insights", desc: "See what your communities actually need, backed by citizen proposals and votes." },
                { icon: Handshake, title: "Streamlined Governance", desc: "Reduce outsourcing and bureaucracy. Focus on what matters — serving your people." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserGroupSection;
