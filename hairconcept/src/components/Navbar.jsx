import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Scissors,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

const hairTreatments = [
  // {
  //   name: "Hair Transplant",
  //   path: "/services/hairtransplant",
  // },
  // {
  //   name: "Hair Fall Treatment",
  //   path: "/services/hairfalltreatment",
  // },
  // {
  //   name: "Baldness Treatment",
  //   path: "/services/baldnesstreatment",
  // },
  // {
  //   name: "Scalp Micro-pigmentation",
  //   path: "/services/scalpmicropigmentation",
  // },
  // {
  //   name: "PRP Treatment",
  //   path: "/services/prptreatment",
  // },
  // {
  //   name: "Derma Roller Treatment",
  //   path: "/services/dermarollertreatment",
  // },
  {
    name: "Hairline Transplant",
    path: "/services/hairlinetransplant",
  },
  {
    name: "Dandruff Treatment",
    path: "/services/dandrufftreatment",
  },
  {
    name: "FUE Hair Transplant",
    path: "/services/sapphirefuehairtransplant",
  },
  {
    name: "Platelet-Rich Plasma(PRP) Treatment",
    path: "/services/prphairtreatment",
  },
  
  {
    name: "Beard Hair Transplant",
    path: "/services/beardhairtransplant",
  },
  {
    name: "Female Hair Transplant",
    path: "/services/femalehairtransplant",
  },
  {
    name: "Eyebrow Transplant",
    path: "/services/eyebrowtransplant",
  },
  // {
  //   name: "Repair Hair Transplant",
  //   path: "/services/repairhairtransplant",
  // },
  {
    name: "GFC Hair Treatment",
    path: "/services/gfchairtreatment",
  },
  // {
  //   name: "Hair Mesotherapy",
  //   path: "/services/hairmesotherapy",
  // },
  // {
  //   name: "Hair Microneedling",
  //   path: "/services/hairmicroneedling",
  // },
  
];

export default function Navbar({ onBookNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [hairOpen, setHairOpen] = useState(false);
  const [mobileHairOpen, setMobileHairOpen] = useState(false);

  const hairRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (
        hairRef.current &&
        !hairRef.current.contains(e.target)
      ) {
        setHairOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () =>
      document.removeEventListener("mousedown", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    // { label: "FAQ", href: "/faq" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-2xl border-b border-zinc-800 py-3 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-xl shadow-orange-500/30 transition-all duration-300 group-hover:scale-110">
                <Scissors className="w-6 h-6 text-white" />
              </div>

              <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight">
                <span className="text-white">Hair</span>
                <span className="text-orange-500"> Concept</span>
              </h1>

              <p className="text-[10px] text-zinc-500 tracking-[4px] uppercase">
                Premium Clinic
              </p>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-2">
            
            {/* HOME */}
            <a
              href="/"
              className="text-zinc-300 hover:text-white text-base font-semibold px-5 py-3 rounded-xl transition-all duration-300 hover:bg-zinc-900"
            >
              Home
            </a>

            {/* SERVICES DROPDOWN */}
            <div ref={hairRef} className="relative">
              <button
                className="flex items-center gap-2 text-zinc-300 hover:text-white text-base font-semibold px-5 py-3 rounded-xl transition-all duration-300 hover:bg-zinc-900"
                onClick={() => setHairOpen(!hairOpen)}
              >
                Treatments

                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    hairOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {hairOpen && (
                <div className="absolute top-full left-0 mt-3 w-80 bg-[#111111] border border-zinc-800 rounded-3xl shadow-2xl py-3 overflow-hidden z-50 max-h-[500px] overflow-y-auto">
                  {hairTreatments.map((item, i) => (
                    <a
                      key={i}
                      href={item.path}
                      onClick={() => setHairOpen(false)}
                      className="flex items-center gap-3 px-6 py-3 text-[15px] text-zinc-400 hover:text-white hover:bg-orange-500/10 transition-all duration-200 group"
                    >
                      <span className="w-2 h-2 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-all duration-300" />

                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* OTHER NAV LINKS */}
            {navLinks
              .filter((link) => link.label !== "Home")
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-zinc-300 hover:text-white text-base font-semibold px-5 py-3 rounded-xl transition-all duration-300 hover:bg-zinc-900"
                >
                  {link.label}
                </a>
              ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+91 8144898089"
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-orange-500 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              +91 8144898089
            </a>

            <Link
              to="/signup"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-base font-semibold px-7 py-3 rounded-2xl shadow-lg shadow-orange-500/30 hover:scale-105 transition-all duration-300"
            >
              Signup
            </Link>
             <button
              onClick={onBookNow}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-base font-semibold px-7 py-3 rounded-2xl shadow-lg shadow-orange-500/30 hover:scale-105 transition-all duration-300"
            >
              Book Now
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden text-zinc-300 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0b0b0b] border-t border-zinc-800">
          <div className="px-5 py-5 flex flex-col gap-2">
            
            {/* MOBILE HOME */}
            <a
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-zinc-300 hover:text-white py-4 px-2 text-lg font-semibold border-b border-zinc-800 transition-all duration-300"
            >
              Home
            </a>

            {/* MOBILE SERVICES */}
            <div>
              <button
                className="w-full flex items-center justify-between text-zinc-300 py-4 px-2 text-lg font-semibold"
                onClick={() =>
                  setMobileHairOpen(!mobileHairOpen)
                }
              >
                Services

                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    mobileHairOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileHairOpen && (
                <div className="pl-4 border-l border-orange-500/30 ml-2 mb-3 flex flex-col gap-1 max-h-[300px] overflow-y-auto">
                  {hairTreatments.map((item, i) => (
                    <a
                      key={i}
                      href={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="text-[15px] text-zinc-500 hover:text-orange-500 py-2 transition-all duration-300"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* MOBILE NAV LINKS */}
            {navLinks
              .filter((link) => link.label !== "Home")
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-zinc-300 hover:text-white py-4 px-2 text-lg font-semibold border-t border-zinc-800 transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}

            {/* MOBILE BOOK BUTTON */}
            <button
              onClick={() => {
                onBookNow();
                setMobileOpen(false);
              }}
              className="mt-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg font-semibold py-4 rounded-2xl shadow-lg shadow-orange-500/30"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
} 