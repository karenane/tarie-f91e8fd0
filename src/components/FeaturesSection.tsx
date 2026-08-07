import { Smartphone, Bell, MapPin, Camera, Megaphone, Users } from "lucide-react";
import { Vote } from "lucide-react";

const features = [
  {
    icon: Megaphone,
    title: "Report Anything",
    desc: "Submit reports on infrastructure, security, or any issue requiring government attention — with photos, videos, and comments.",
  },
  {
    icon: Bell,
    title: "Direct Notifications",
    desc: "Receive communications from your local government officials directly to your phone once you've registered your state and LGA.",
  },
  {
    icon: MapPin,
    title: "Location-Based Registration",
    desc: "Register with your phone number, state of origin, and local government for hyper-relevant, direct communication.",
  },
  {
    icon: Users,
    title: "Know Your Leaders",
    desc: "Browse a complete directory of government officials in your state and across Nigeria with contact information.",
  },
  {
    icon: Smartphone,
    title: "Propose & Vote",
    desc: "Submit proposals for community development and vote on priorities — contributing directly to governance decisions.",
  },
  {
    icon: Camera,
    title: "Rich Media Sharing",
    desc: "Share videos, photos, and detailed comments — just like any social app — but directed at driving government action.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-12 md:py-16 bg-sand">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">App Features</p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Everything you need,
            <br />right in your pocket
          </h2>
          <p className="text-muted-foreground text-lg">
            The Tarie mobile app is free for all Nigerians. Download, register, and start engaging with your government today.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
