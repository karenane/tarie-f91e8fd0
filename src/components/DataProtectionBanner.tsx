import { Shield, Lock, Users } from "lucide-react";

const DataProtectionBanner = () => {
  return (
    <section className="py-10 md:py-14 bg-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-1.5 mb-6">
            <Shield className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-bold text-primary-foreground">Your Data is Protected</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-primary-foreground mb-4">
            Safe, Secure & Democratic
          </h3>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Your data is safe and secure on Tarié. Through democratic processes, you can safely engage with government officials on the platform without any issues. We are committed to protecting your privacy and ensuring transparent, accountable governance.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Lock, title: "End-to-End Security", desc: "Your data is encrypted and protected with industry-standard security protocols." },
              { icon: Shield, title: "Privacy First", desc: "We never share your personal information without your explicit consent." },
              { icon: Users, title: "Democratic Engagement", desc: "Engage freely with officials through verified, transparent democratic channels." },
            ].map((item) => (
              <div key={item.title} className="bg-primary-foreground/10 rounded-xl p-5 border border-primary-foreground/10">
                <item.icon className="w-8 h-8 text-primary-foreground mx-auto mb-3" />
                <h4 className="font-bold text-primary-foreground mb-1 text-sm">{item.title}</h4>
                <p className="text-primary-foreground/70 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataProtectionBanner;
