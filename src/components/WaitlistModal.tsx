import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WaitlistModal = ({ isOpen, onClose }: WaitlistModalProps) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex md:items-center md:justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full md:w-[480px] bg-background md:rounded-2xl shadow-2xl md:mr-0 md:mb-0 rounded-t-2xl bottom-0 md:bottom-auto md:right-auto max-h-[85vh] md:max-h-[90vh] overflow-y-auto p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-foreground/60 hover:text-foreground text-2xl leading-none"
          aria-label="Close"
        >
          ×
        </button>
        <div className="text-center mb-6">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">100% Free • Coming Soon</p>
          <h2 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-3">
            Get Early Access to the Tarié Mobile App
          </h2>
          <p className="text-muted-foreground text-base mb-6">
            Join the waitlist to be among the first to experience a new era of civic engagement in Nigeria.
          </p>
        </div>
        {submitted ? (
          <div className="bg-primary/10 rounded-xl p-6 border border-primary/20 text-center">
            <p className="text-foreground text-lg font-bold">🎉 You're on the list!</p>
            <p className="text-muted-foreground mt-1">We'll notify you when the app is ready.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg px-5 py-3.5 bg-card border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary text-base"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-forest-dark transition-colors disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Join Waitlist — Free"}
            </button>
          </form>
        )}
        {error && <p className="text-destructive mt-3 text-sm text-center">{error}</p>}
      </div>
    </div>
  );
};

export default WaitlistModal;
