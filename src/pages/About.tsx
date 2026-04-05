import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import founderPhoto from "@/assets/founder-photo.jpg";
import { Award, BookOpen, Users, Smartphone, Globe } from "lucide-react";

const pillars = [
  {
    num: "①",
    icon: BookOpen,
    title: "A Leadership Pipeline for the Next Generation",
    content:
      "Tarie is institutionalizing a Political Science Leadership Development Programme — a structured, intensive training track for political science students, modelled after what law school is to lawyers and housemanship is to doctors. Students identify real community challenges, draft evidence-based policy proposals, and coordinate development initiatives with actual stakeholders — not in simulation, but in practice. The deliberate goal: a generation of technically equipped young leaders who are trained, ready, and choosing to stay in Nigeria and enter public service.",
  },
  {
    num: "②",
    icon: Award,
    title: "Institutional Memory — Making Government Officials Human Again",
    content:
      "One of governance's most costly failures is that when a leader leaves office, everything they learned leaves with them. Former government officials will serve as trainers and mentors to students in the Leadership Development Programme for up to 10 years post-tenure — documenting their lessons, their mistakes, their advice, and ultimately their humanity. This keeps officials connected to people during their tenure, creates a living archive of governance knowledge, and begins to surface the systemic challenges that officials face so we can actually fix them.",
  },
  {
    num: "③",
    icon: Users,
    title: "A New Professional Category: Civic Engineers",
    content:
      "Tarie is pioneering an entirely new job role at the intersection of technology, policy, and public service. Civic Engineers are trained political science graduates who work directly with government officials, aggregate and translate citizen feedback, and ensure that Tarie's technology enhances — rather than replaces — the human relationships at the core of governance. They are the connective tissue between citizens, leaders, and systems. This is the first wave of a professional category that does not yet formally exist in Nigeria.",
  },
  {
    num: "④",
    icon: Smartphone,
    title: "Technology That Makes Democracy Accessible",
    content:
      "Voting on a development project. Proposing one. Earning recognition — and even employment opportunities — for an exceptional civic contribution. All of this, from a mobile device. Tarie's platform is designed to make democratic participation literal and tangible for everyday Nigerians — not an abstract civic duty, but an active, rewarded, visible role in shaping their own communities.",
  },
  {
    num: "⑤",
    icon: Globe,
    title: "A Continent-Wide Conversation About Change",
    content:
      "How does Africa produce world-class talent, excellence, and innovation everywhere except within its own governance systems? Tarie is creating a dedicated channel — through the app and website — for citizens, thinkers, practitioners, and dreamers across Africa to share their ideas on what real change looks like and how it could work. We believe the intellectual capital to transform Africa already exists. We're building the infrastructure to collect, organize, and act on it.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero - Clean minimal style */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-6">Founder's Vision</p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight mb-8">
              Governance systems built for the people,{" "}
              <span className="text-primary">by the people.</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Quote block */}
      <section className="py-12 md:py-16 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <blockquote className="max-w-3xl mx-auto text-center text-xl md:text-2xl lg:text-3xl font-black text-foreground leading-snug">
            "The most critical infrastructure gap in Africa isn't technological. It's governance — and no one is treating it like the{" "}
            <span className="text-primary">systems problem</span> it actually is."
          </blockquote>
          <p className="text-center text-muted-foreground mt-6 text-lg">— Karenane E. Iyakoregha, Founder of Tarié</p>
        </div>
      </section>

      {/* Founder Section */}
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

      {/* Hear From the Founder + Connect */}
      <section className="py-16 md:py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-black text-foreground mb-8 text-center">Hear From the Founder</h3>
            <div className="max-w-sm mx-auto mb-12">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-foreground/10 bg-foreground/5 aspect-[9/16]">
                <video
                  controls
                  preload="metadata"
                  className="w-full h-full object-cover"
                  poster={founderPhoto}
                >
                  <source src="/videos/founder-documentary.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4">Connect With the Founder</h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-xl mx-auto">
                Karenane writes on governance, systems thinking, and Africa's transformation. Follow her work, share your ideas, and join the conversation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://medium.com/@karenane" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3.5 text-base font-bold text-background hover:opacity-90 transition-opacity">
                  Read on Medium
                </a>
                <a href="https://substack.com/@karenane?utm_campaign=profile&utm_medium=profile-page" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border-2 border-border px-8 py-3.5 text-base font-bold text-foreground hover:bg-muted transition-colors">
                  Follow on Substack
                </a>
                <Link to="/volunteer" className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-forest-dark transition-colors">
                  Join as a Volunteer
                </Link>
              </div>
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

      {/* Five Pillars */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">The Blueprint</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              The Five Pillars of Tarié
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {pillars.map((p) => (
              <div key={p.title} className="bg-card rounded-2xl p-8 md:p-10 border border-border shadow-sm">
                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <p.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-gold font-black text-lg mb-1">{p.num}</p>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                      {p.title.includes("Civic Engineers") ? (
                        <>A New Professional Category: <span className="text-primary italic">Civic Engineers</span></>
                      ) : p.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{p.content}</p>
                  </div>
                </div>
              </div>
            ))}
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

      {/* Connect */}
      <section className="py-16 md:py-20 bg-sand">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4">Connect With the Founder</h3>
          <p className="text-muted-foreground text-lg mb-6 max-w-xl mx-auto">
            Karenane writes on governance, systems thinking, and Africa's transformation. Follow her work, share your ideas, and join the conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://medium.com/@karenane" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3.5 text-base font-bold text-background hover:opacity-90 transition-opacity">
              Read on Medium
            </a>
            <a href="https://substack.com/@karenane?utm_campaign=profile&utm_medium=profile-page" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border-2 border-border px-8 py-3.5 text-base font-bold text-foreground hover:bg-muted transition-colors">
              Follow on Substack
            </a>
            <Link to="/volunteer" className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-forest-dark transition-colors">
              Join Tarié as a Volunteer
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
