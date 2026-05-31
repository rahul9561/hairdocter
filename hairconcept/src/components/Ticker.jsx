import { Link } from "react-router-dom";

const items = [
  {
    name: "Hairline Transplant",
    link: "/services/hairlinetransplant",
  },
  {
    name: "Dandruff Treatment",
    link: "/services/dandrufftreatment",
  },
  {
    name: "FUE Hair Transplant",
    link: "/services/sapphirefuehairtransplant",
  },
  {
    name: "PRP Hair Treatment",
    link: "/services/prphairtreatment",
  },
  {
    name: "Beard Hair Transplant",
    link: "/services/beardhairtransplant",
  },
  {
    name: "Female Hair Transplant",
    link: "/services/femalehairtransplant",
  },
  {
    name: "Eyebrow Transplant",
    link: "/services/eyebrowtransplant",
  },
  {
    name: "Repair Hair Transplant",
    link: "/services/repairhairtransplant",
  },
  {
    name: "GFC Hair Treatment",
    link: "/services/gfchairtreatment",
  },
  {
    name: "Hair Microneedling",
    link: "/services/hairmicroneedling",
  },
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-[#0f0f0f] border-y border-[#1f1f1f] py-3 sm:py-6">
      
      {/* LEFT FADE */}
      <div className="absolute left-0 top-0 z-10 h-full w-16 sm:w-24 bg-gradient-to-r from-[#0f0f0f] to-transparent pointer-events-none" />

      {/* RIGHT FADE */}
      <div className="absolute right-0 top-0 z-10 h-full w-16 sm:w-24 bg-gradient-to-l from-[#0f0f0f] to-transparent pointer-events-none" />

      {/* TICKER */}
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 sm:gap-6 px-6 sm:px-8 whitespace-nowrap"
          >
            <span className="text-orange-500 text-2xl sm:text-5xl">
              ✷
            </span>

            <Link
              to={item.link}
              className="text-4xl sm:text-6xl font-black tracking-tight text-gray-300 hover:text-orange-400 transition-colors duration-300 cursor-pointer"
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}