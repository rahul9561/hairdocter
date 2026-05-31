import { ArrowRight, Sparkles, Zap } from "lucide-react";

const hairServices = [
  {
    name: "Sapphire FUE Hair Transplant",
    desc: "Advanced sapphire blade technology for natural-looking hairline restoration.",
    link: "/services/sapphirefuehairtransplant",
  },
  {
    name: "Hairline Transplant",
    desc: "Precision hairline design tailored to your facial structure.",
    link: "/services/hairlinetransplant",
  },
  {
    name: "Beard Hair Transplant",
    desc: "Fuller, well-defined beard through expert follicle transplantation.",
    link: "/services/beardhairtransplant",
  },
  {
    name: "Female Hair Transplant",
    desc: "Specialized female pattern hair loss solutions with natural density.",
    link: "/services/femalehairtransplant",
  },
  {
    name: "Eyebrow Transplant",
    desc: "Restore or redesign eyebrows with permanent, natural hair grafts.",
    link: "/services/eyebrowtransplant",
  },
  {
    name: "Repair Hair Transplant",
    desc: "Corrective procedures for previous unsatisfactory transplants.",
    link: "/services/repairhairtransplant",
  },
  {
    name: "GFC Hair Treatment",
    desc: "Growth Factor Concentrate therapy stimulating hair regrowth.",
    link: "/services/gfchairtreatment",
  },
  {
    name: "Hair Mesotherapy",
    desc: "Nutrient injections directly into the scalp for revitalization.",
    link: "/services/hairmesotherapy",
  },
  {
    name: "Hair Microneedling",
    desc: "Collagen induction therapy enhancing scalp absorption and growth.",
    link: "/services/hairmicroneedling",
  },
  {
    name: "PRP Hair Treatment",
    desc: "Platelet-rich plasma therapy harnessing your body's natural healers.",
    link: "/services/prphairtreatment",
  },
];

const skinServices = [
  {
    name: "Laser Hair Removal",
    desc: "Permanent hair reduction with advanced laser precision technology.",
    link: "/services/laserhairremoval",
  },
  {
    name: "Wrinkle Relaxer Treatment",
    desc: "Smooth fine lines and wrinkles with expert neuromodulator injections.",
    link: "/services/wrinklerelaxertreatment",
  },
  {
    name: "Filler Treatments",
    desc: "Restore volume and contour with premium dermal fillers.",
    link: "/services/fillertreatments",
  },
  {
    name: "Face Laser Treatments",
    desc: "Comprehensive laser resurfacing for tone, texture, and clarity.",
    link: "/services/facelasertreatments",
  },
  {
    name: "Skin Lightening Treatment",
    desc: "Even skin tone and target hyperpigmentation with proven protocols.",
    link: "/services/skinlighteningtreatment",
  },
  {
    name: "Anti-Aging Treatments",
    desc: "Holistic anti-aging regimens combining science and aesthetics.",
    link: "/services/antiagingtreatments",
  },
  {
    name: "Thread Lifts",
    desc: "Non-surgical lift and tightening using dissolvable PDO threads.",
    link: "/services/threadlifts",
  },
  {
    name: "Vampire Facial",
    desc: "PRP microneedling for radiant, youthful skin rejuvenation.",
    link: "/services/vampirefacial",
  },
  {
    name: "HIFU",
    desc: "High-Intensity Focused Ultrasound for deep skin tightening without surgery.",
    link: "/services/hifu",
  },
  {
    name: "Hydrafacial",
    desc: "Multi-step facial cleansing, exfoliation, and deep hydration treatment.",
    link: "/services/hydrafacial",
  },
];

function ServiceCard({ service, index }) {
  return (
    <a
      href={service.link}
      className="group block rounded-2xl border border-[#1f1f1f] bg-[#111111] p-5 hover:border-orange-500/40 hover:bg-[#141414] transition-all duration-300 hover:-translate-y-1"
      style={{
        transitionDelay: `${(index % 5) * 0.06}s`,
      }}
    >
      {/* ICON */}
      <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
        <Sparkles className="w-5 h-5 text-orange-500" />
      </div>

      {/* TITLE */}
      <h3 className="text-white font-semibold text-sm sm:text-base leading-snug mb-2 group-hover:text-orange-400 transition-colors duration-300">
        {service.name}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
        {service.desc}
      </p>

      {/* LINK */}
      <div className="flex items-center gap-2 mt-4 text-orange-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300">
        Learn More
        <ArrowRight className="w-4 h-4" />
      </div>
    </a>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADER */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
            <Zap className="w-4 h-4" />
            Our Treatments
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mt-6">
            Comprehensive Care For
            <br />
            <span className="text-orange-500">
              Hair & Skin
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed mt-5">
            From advanced hair transplants to cutting-edge skin rejuvenation,
            our certified specialists deliver transformative results tailored
            specifically for you.
          </p>
        </div>

        {/* HAIR SERVICES */}
        <div className="mb-16">

          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Hair Treatments
              </h3>

              <p className="text-gray-500 text-sm">
                Restore & enhance your natural hair
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {hairServices.map((service, index) => (
              <ServiceCard
                key={index}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent my-16" />

        {/* SKIN SERVICES */}
        <div>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Zap className="w-5 h-5 text-white" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Skin Treatments
              </h3>

              <p className="text-gray-500 text-sm">
                Advanced solutions for radiant skin
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {skinServices.map((service, index) => (
              <ServiceCard
                key={index}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}