import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import AppShowcase from "@/components/AppShowcase";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");

    try {
      const { error: dbError } = await supabase
        .from("waitlist_submissions")
        .insert({ email: email.trim() });

      if (dbError) {
        if (dbError.code === "23505") {
          setError("This email is already on the waitlist!");
          setLoading(false);
          return;
        }
        throw dbError;
      }

      await supabase.functions.invoke("send-waitlist-email", {
        body: { email: email.trim() },
      });

      setSubmitted(true);
      setEmail("");
    } catch (err: any) {
      console.error("Waitlist error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-[100px] bg-sand">
      <div className="max-w-[1440px] mx-auto px-[150px]">
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-center">
          {/* Left - App Preview */}
          <div className="order-2 md:order-1 flex justify-center">
            <AppShowcase />
          </div>

          {/* Right - Form */}
          <div className="order-1 md:order-2 max-w-[600px]">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">100% Free • Coming Soon</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-3">
              Get Early Access to
              <br />
              the Tarié Mobile App
            </h2>
            <p className="text-muted-foreground text-base mb-2 leading-relaxed">
              The Tarié app is <strong className="text-foreground">completely free</strong> for all Nigerians. Report issues, propose priorities, know your leaders, and engage directly with your government — all from your phone.
            </p>
            <p className="text-muted-foreground/70 text-sm mb-4">
              Join the waitlist to get early access. Be among the first to experience a new era of civic engagement in Nigeria.
            </p>

            {submitted ? (
              <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
                <p className="text-foreground text-lg font-bold">🎉 You're on the list!</p>
                <p className="text-muted-foreground mt-1">We'll notify you when the app is ready. Thank you for believing in a better Nigeria.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="max-w-[320px] w-full rounded-lg px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-forest-dark transition-colors disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Join Waitlist — Free"}
                </button>
              </form>
            )}
            {error && (
              <p className="text-destructive mt-3 text-sm">{error}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
