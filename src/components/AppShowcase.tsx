import { useEffect, useState } from "react";
import appScreen1 from "@/assets/app-screen-1.jpg";
import appScreen2 from "@/assets/app-screen-2.jpg";
import appScreen3 from "@/assets/app-screen-3.jpg";

const screens = [
  { img: appScreen1, label: "Report Issues & Propose Priorities" },
  { img: appScreen2, label: "Know Your Leaders" },
  { img: appScreen3, label: "Community Proposals & Voting" },
];

const AppShowcase = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % screens.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-56 md:w-64 h-[420px] md:h-[480px] overflow-hidden rounded-3xl shadow-2xl border-4 border-foreground/10 bg-foreground/5">
        {screens.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt={s.label}
            loading="lazy"
            width={512}
            height={1024}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out"
            style={{
              opacity: i === current ? 1 : 0,
              transform: i === current ? "translateX(0)" : "translateX(100%)",
            }}
          />
        ))}
      </div>
      <p className="mt-4 text-sm font-bold text-primary-foreground/80 text-center min-h-[2rem] transition-all duration-500">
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
