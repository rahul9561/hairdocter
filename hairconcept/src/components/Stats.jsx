import { useEffect, useRef, useState } from "react";
import {
  Award,
  Clock,
  Star,
  Mars,
  Venus,
  Users,
} from "lucide-react";

const stats = [
  { icon: Users, value: 1000, suffix: "+", label: "Happy Patients", desc: "Male & female hair transformations", },
  {
    icon: Mars,
    value: 650,
    suffix: "+",
    label: "Male Patients",
    desc: "Successful male hair transformations",
  },
  {
    icon: Venus,
    value: 350,
    suffix: "+",
    label: "Female Patients",
    desc: "Advanced female hair restoration",
  },
  {
    icon: Award,
    value: 98,
    suffix: "%",
    label: "Success Rate",
    desc: "Industry-leading outcomes",
  },
  {
    icon: Clock,
    value: 15,
    suffix: "+",
    label: "Years Experience",
    desc: "Trusted expertise",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "/5",
    label: "Patient Rating",
    desc: "From 2,400+ reviews",
    isDecimal: true,
  },
];

function useCountUp(target, isDecimal = false, duration = 1800) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let startTime;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(
        isDecimal
          ? parseFloat((eased * target).toFixed(1))
          : Math.floor(eased * target)
      );

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [started, target, duration, isDecimal]);

  return { count, ref };
}

function StatCard({ stat, index }) {
  const { count, ref } = useCountUp(
    stat.value,
    stat.isDecimal
  );

  const Icon = stat.icon;

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#1f1f1f] bg-[#111111] p-5 sm:p-7 text-center hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
      style={{
        transitionDelay: `${index * 0.1}s`,
      }}
    >
      {/* GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* ICON */}
      <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500" />
      </div>

      {/* NUMBER */}
      <div className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-none mb-2">
        {count}
        {stat.suffix}
      </div>

      {/* LABEL */}
      <div className="relative z-10 text-orange-500 font-semibold text-sm sm:text-base mb-1">
        {stat.label}
      </div>

      {/* DESC */}
      <div className="relative z-10 text-gray-500 text-xs sm:text-sm leading-relaxed">
        {stat.desc}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative py-14 sm:py-16 lg:py-20 bg-[#0a0a0a] overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADING */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wide uppercase mb-3">
            Trusted Excellence
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Numbers That Speak
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Delivering exceptional hair treatments for both
            men and women with proven results and patient
            satisfaction.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <StatCard
              key={i}
              stat={stat}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}