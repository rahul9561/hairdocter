import {
  ArrowRight,
  Award,
  Users,
  MapPin,
} from "lucide-react";



export default function About() {
  const stats = [
    {
      icon: Award,
      value: "15+",
      label: "Years in Practice",
    },
    {
      icon: Users,
      value: "10K+",
      label: "Patients Treated",
    },
    {
      icon: MapPin,
      value: "3",
      label: "Clinic Locations",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* CONTENT */}
          <div className="flex flex-col gap-6 lg:gap-7">

            {/* LABEL */}
            <div className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
              About Hair Concept
            </div>

            {/* HEADING */}
            <div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                Where Science
                <br />

                Meets
                <span className="text-orange-500">
                  {" "}
                  Artistry
                </span>
              </h2>
            </div>

            {/* TEXT */}
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Hair Concept is a premier aesthetic clinic dedicated
              to delivering transformative hair and skin solutions.
              Founded on the principles of medical excellence and
              artistic sensitivity, our clinic has become a trusted
              destination for patients seeking natural and lasting
              results.
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Our expert team combines trichologists,
              dermatologists, and cosmetic specialists under one
              roof — ensuring complete care from consultation to
              recovery with precision and compassion.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">

              {stats.map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={i}
                    className="group rounded-2xl border border-[#1f1f1f] bg-[#111111] p-5 text-center hover:border-orange-500/30 hover:bg-[#151515] transition-all duration-300"
                  >

                    <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>

                    <h3 className="text-white text-2xl sm:text-3xl font-black">
                      {item.value}
                    </h3>

                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* BUTTON */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-orange-500 font-semibold text-sm sm:text-base hover:gap-3 transition-all duration-300 w-fit pt-2"
            >
              Learn More About Us

              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* IMAGE SECTION */}
          <div className="relative">

            <div className="grid grid-cols-2 gap-4 sm:gap-5">

              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-4 sm:gap-5">

                <div className="overflow-hidden rounded-3xl h-52 sm:h-72 lg:h-80 border border-[#1f1f1f]">
                  <img
                    src="https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Clinic Interior"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="overflow-hidden rounded-3xl h-40 sm:h-52 border border-[#1f1f1f]">
                  <img
                    src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Specialist"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col gap-4 sm:gap-5 mt-8 sm:mt-12">

                <div className="overflow-hidden rounded-3xl h-40 sm:h-52 border border-[#1f1f1f]">
                  <img
                    src="https://images.pexels.com/photos/3985166/pexels-photo-3985166.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Treatment"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="overflow-hidden rounded-3xl h-52 sm:h-72 lg:h-80 border border-[#1f1f1f]">
                  <img
                    src="https://images.pexels.com/photos/3845623/pexels-photo-3845623.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Consultation"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 bg-[#111111]/90 backdrop-blur-xl border border-orange-500/20 rounded-2xl px-5 py-4 shadow-2xl w-[220px] sm:w-[250px]">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-orange-500" />
                </div>

                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">
                    Trusted Excellence
                  </h4>

                  <p className="text-gray-400 text-xs sm:text-sm">
                    Advanced hair & skin solutions since 2010
                  </p>
                </div>
              </div>
            </div>

            {/* EXTRA GLOW */}
            <div className="absolute -bottom-16 -left-10 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}