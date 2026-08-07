import { useEffect, useState } from "react";
import splash1 from "@/assets/splash-1.png";
import splash2 from "@/assets/splash-2.png";
import splash3 from "@/assets/splash-3.png";
import splash4 from "@/assets/splash-4.png";

const screens = [
  { img: splash1, label: "Bridge the Gap — Connect Citizens & Government" },
  { img: splash2, label: "Stay Informed — Real-Time Civic Information" },
  { img: splash3, label: "Know Your Leaders — From Ward to Presidency" },
  { img: splash4, label: "Community Proposals & Voting" },
];

const AppShowcase = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-60 md:w-72 h-[480px] md:h-[560px] overflow-hidden rounded-[2.5rem] shadow-2xl border-[6px] border-foreground/10 bg-foreground/5">
        {screens.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt={s.label}
            loading="lazy"
            width={512}
            height={1024}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out"
            style={{
              opacity: i === current ? 1 : 0,
              transform: i === current ? "translateX(0) scale(1)" : "translateX(0) scale(0.95)",
            }}
          />
        ))}
      </div>
      <p className="mt-4 text-sm font-bold text-foreground text-center min-h-[2rem] transition-all duration-500">
        {screens[current].label}
      </p>
      <div className="flex gap-2 mt-2">
        {screens.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-primary-foreground/30"}`}
            aria-label={`Show screen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AppShowcase;
