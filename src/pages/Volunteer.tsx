import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import volunteerHero from "@/assets/volunteer-hero.jpg";
import { Heart, Users, Megaphone, Code } from "lucide-react";

const reasons = [
  {
    icon: Megaphone,
    title: "Influence Policy",
    desc: "Your contributions directly shape the policies that affect your everyday life. Be part of the system — don't just watch it.",
  },
  {
    icon: Code,
    title: "Build Systems",
    desc: "Help us build the governance infrastructure Africa needs. From tech to research to community organizing — there's a role for you.",
  },
  {
    icon: Users,
    title: "Join a Movement",
    desc: "Connect with like-minded Nigerians who believe governance can be better. Collaborate, learn, and grow together.",
  },
  {
    icon: Heart,
    title: "Make History",
    desc: "Be among the first to pioneer civic engineering in Nigeria. This is your chance to leave a mark that lasts generations.",
  },
];

const Volunteer = () => {
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() || !form.name.trim()) return;
    setLoading(true);
    setError("");

    try {
      const { error: dbError } = await supabase
        .from("volunteer_submissions")
        .insert({
          name: form.name.trim(),
          email: form.email.trim(),
          role_interest: form.role.trim() || null,
          message: form.message.trim() || null,
        });

      if (dbError) {
        if (dbError.code === "23505") {
          setError("You've already signed up as a volunteer!");
          setLoading(false);
          return;
        }
        throw dbError;
      }

      await supabase.functions.invoke("send-waitlist-email", {
        body: { email: form.email.trim(), type: "volunteer", name: form.name.trim() },
      });

      setSubmitted(true);
    } catch (err: any) {
      console.error("Volunteer signup error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-16">
        <div className="absolute inset-0">
          <img src={volunteerHero} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/50" />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">Join Us Now</p>
            <h1 className="text-4xl md:text-6xl font-black text-primary-foreground leading-tight mb-6">
              Don't just watch governance happen.
              <br />
              <span className="text-gold">Shape it.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
              The policies that affect your rent, your roads, your security, your children's education — they're being made right now. You can wait for change, or you can build the systems that create it. Tarie is looking for volunteers who are ready to act.
            </p>
          </div>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Why Join</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-4">
              Your country needs more than complaints. It needs builders.
            </h2>
            <p className="text-muted-foreground text-lg">
              Whether you're a developer, researcher, community organizer, or simply a Nigerian who cares — there's a meaningful role for you at Tarie.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="bg-card rounded-2xl p-6 border border-border text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <r.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signup Form */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-gold font-bold tracking-widest uppercase text-sm mb-3">Sign Up</p>
              <h2 className="text-3xl md:text-5xl font-black text-primary-foreground leading-tight mb-4">
                Volunteer at Tarie
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Join the movement. Collaborate with us, contribute your skills, and help build the governance infrastructure Nigeria deserves. Every voice, every hand, every idea matters.
              </p>
            </div>

            {submitted ? (
              <div className="bg-primary-foreground/10 rounded-xl p-8 border border-primary-foreground/20 text-center">
                <p className="text-primary-foreground text-2xl font-black mb-2">🎉 Welcome to Tarie!</p>
                <p className="text-primary-foreground/70">Thank you for stepping up. We'll be in touch soon with how you can start making an impact.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-lg px-5 py-3.5 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold text-base"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-lg px-5 py-3.5 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold text-base"
                  />
                </div>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full rounded-lg px-5 py-3.5 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground focus:outline-none focus:ring-2 focus:ring-gold text-base"
                >
                  <option value="" className="text-foreground">How would you like to contribute?</option>
                  <option value="tech" className="text-foreground">Technology & Development</option>
                  <option value="research" className="text-foreground">Research & Policy</option>
                  <option value="community" className="text-foreground">Community Organizing</option>
                  <option value="comms" className="text-foreground">Communications & Media</option>
                  <option value="other" className="text-foreground">Other / General Support</option>
                </select>
                <textarea
                  placeholder="Tell us why you want to join Tarie (optional)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full rounded-lg px-5 py-3.5 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold text-base resize-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-gold px-8 py-4 text-lg font-bold text-accent-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Join Tarie — Become a Volunteer"}
                </button>
              </form>
            )}
            {error && <p className="text-red-300 mt-3 text-sm text-center">{error}</p>}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Volunteer;
