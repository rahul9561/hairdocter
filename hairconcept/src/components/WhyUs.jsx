import {
  Shield,
  Microscope,
  UserCheck,
  HeartPulse,
} from "lucide-react";

const reasons = [
  {
    icon: Microscope,
    title: "Cutting-Edge Technology",
    desc: "We invest in the latest FDA-approved devices and procedures to deliver outcomes that rival international standards.",
  },
  {
    icon: UserCheck,
    title: "Specialist-Led Care",
    desc: "Every treatment is performed by board-certified dermatologists and trichologists with 10+ years of experience.",
  },
  {
    icon: Shield,
    title: "Safe & Proven Methods",
    desc: "All procedures follow strict safety protocols with post-care support to ensure optimal healing and results.",
  },
  {
    icon: HeartPulse,
    title: "Personalised Approach",
    desc: "No two patients are alike. Our customised treatment plans are designed around your unique needs and goals.",
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] py-16 sm:py-20 lg:py-24">

      {/* BACKGROUND GLOW */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-orange-500/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* IMAGE SIDE */}
          <div className="relative">

            {/* MAIN IMAGE */}
            <div className="relative overflow-hidden rounded-3xl border border-[#1f1f1f] shadow-2xl shadow-black/60">

              <img
                src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Expert Treatment"
                className="w-full h-[380px] sm:h-[500px] lg:h-[580px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/70 via-transparent to-transparent" />
            </div>

            {/* FLOATING CARD */}
            <div className="absolute bottom-4 sm:bottom-8 -right-1 sm:-right-5 bg-[#111111]/90 backdrop-blur-xl border border-orange-500/20 rounded-2xl p-4 sm:p-5 shadow-2xl max-w-[220px]">

              <div className="flex items-start gap-3">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>

                <div>
                  <p className="text-white font-bold text-sm sm:text-base">
                    15+ Years
                  </p>

                  <p className="text-gray-400 text-xs leading-relaxed mt-1">
                    of certified excellence in hair & skin care
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="flex flex-col gap-8">

            {/* HEADER */}
            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
                Why Choose Us
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mt-6 mb-5">
                The Standard Of
                <br />

                <span className="text-orange-500">
                  Clinical Excellence
                </span>
              </h2>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                At Hair Concept, we combine medical precision with artistic
                vision to deliver results that look and feel completely natural.
                Our multi-disciplinary team ensures every patient's journey is
                safe, effective, and deeply personal.
              </p>
            </div>

            {/* REASONS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-[#1f1f1f] bg-[#111111] p-5 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-300 hover:-translate-y-1"
                  >

                    {/* ICON */}
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors duration-300">

                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>

                    {/* TITLE */}
                    <h3 className="text-white font-semibold text-sm sm:text-base mb-2">
                      {reason.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}