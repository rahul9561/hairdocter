import React from "react";
import {
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  Scissors,
  Droplets,
} from "lucide-react";

const benefits = [
  "Instant Fuller Hair Appearance",
  "Non-Surgical Hair Restoration",
  "Natural Hairline Enhancement",
  "Safe & Long-Lasting Pigments",
  "Minimal Recovery Time",
  "Suitable For Men & Women",
];

const procedures = [
  {
    title: "Scalp Consultation",
    desc: "Detailed scalp assessment and hairline design based on your facial structure.",
  },
  {
    title: "Pigment Selection",
    desc: "Natural pigments are selected to match your existing hair color perfectly.",
  },
  {
    title: "Micro-Pigmentation",
    desc: "Tiny pigment impressions are added to create the illusion of dense hair follicles.",
  },
  {
    title: "Final Touch & Recovery",
    desc: "Final detailing and aftercare guidance for long-lasting natural results.",
  },
];

const services = [
  {
    name: "Hair Transplant",
    path: "/services/hairtransplant",
    description:
      "Advanced FUE and Sapphire hair transplant procedures for natural hair restoration.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Hair Fall Treatment",
    path: "/services/hairfalltreatment",
    description:
      "Personalized treatments to control hair fall and improve scalp health.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "PRP Treatment",
    path: "/services/prptreatment",
    description:
      "Platelet-rich plasma therapy stimulates dormant follicles naturally.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Baldness Treatment",
    path: "/services/baldnesstreatment",
    description:
      "Advanced baldness restoration solutions for men and women.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Derma Roller Treatment",
    path: "/services/dermarollertreatment",
    description:
      "Microneedling therapy to boost scalp circulation and hair growth.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Beard Hair Transplant",
    path: "/services/beardhairtransplant",
    description:
      "Get a fuller and denser beard with advanced transplant procedures.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
];

const ScalpMicropigmentationPage = () => {
  return (
    <div className="bg-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 bg-black overflow-hidden">

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>

        {/* RIGHT IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
          alt="Scalp Micropigmentation"
          className="absolute right-0 top-0 w-full lg:w-[65%] h-full object-cover"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl min-h-[500px] flex flex-col justify-center">

            <span className="inline-flex w-fit items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-5 py-2 rounded-full text-sm font-semibold tracking-wide">
              ADVANCED SMP SOLUTION
            </span>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight text-white">
              Scalp
              <span className="block text-orange-500">
                Micro-pigmentation
              </span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
              Achieve the appearance of fuller and denser hair with
              advanced scalp micro-pigmentation treatment designed
              for natural and long-lasting results.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="/contact"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Book Consultation
              </a>

              <a
                href="/gallery"
                className="border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-black transition-all duration-300"
              >
                View Results
              </a>
            </div>

            {/* STATS */}
            <div className="mt-14 flex flex-wrap gap-8">

              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  5K+
                </h3>

                <p className="text-zinc-400 mt-2">
                  SMP Procedures
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  98%
                </h3>

                <p className="text-zinc-400 mt-2">
                  Client Satisfaction
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  10+
                </h3>

                <p className="text-zinc-400 mt-2">
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
              alt="Scalp Analysis"
              className="rounded-[40px] w-full h-[700px] object-cover shadow-2xl"
            />
          </div>

          <div>
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              WHAT IS SMP?
            </span>

            <h2 className="mt-5 text-5xl font-black text-black leading-tight">
              Advanced
              <span className="block text-orange-500">
                Scalp Pigmentation
              </span>
            </h2>

            <p className="mt-8 text-zinc-600 text-lg leading-relaxed">
              Scalp Micro-pigmentation (SMP) is a non-surgical cosmetic
              treatment where natural pigments are deposited into the scalp
              to create the appearance of fuller hair and defined hairlines.
              It is ideal for thinning hair, baldness, and scar coverage.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">

              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm"
                >
                  <CheckCircle className="w-6 h-6 text-orange-500 mt-1" />

                  <p className="text-zinc-700 font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">

          <div className="text-center">
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              SMP PROCESS
            </span>

            <h2 className="mt-5 text-5xl font-black text-white">
              Step By Step Treatment
            </h2>

            <p className="mt-6 text-zinc-400 text-lg max-w-3xl mx-auto">
              Our scalp micro-pigmentation treatment is carefully designed
              to create a realistic and natural hair appearance.
            </p>
          </div>

          <div className="mt-20 grid lg:grid-cols-4 md:grid-cols-2 gap-8">

            {procedures.map((item, index) => (
              <div
                key={index}
                className="relative bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 hover:border-orange-500/40 transition-all duration-500"
              >

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl font-black">
                  0{index + 1}
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>

                {index !== procedures.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-5 top-1/2 text-orange-500 w-10 h-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <div>
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              WHY CHOOSE SMP
            </span>

            <h2 className="mt-5 text-5xl font-black text-black leading-tight">
              Natural Looking
              <span className="block text-orange-500">
                Hair Density
              </span>
            </h2>

            <p className="mt-8 text-zinc-600 text-lg leading-relaxed">
              SMP offers a safe and effective solution for people
              experiencing hair thinning or baldness by creating the
              illusion of closely shaved hair follicles and fuller density.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex gap-4">
                <ShieldCheck className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    Safe Procedure
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    Non-invasive and clinically safe pigmentation process.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Star className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    Instant Results
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    Immediate visible improvement in hair appearance.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Droplets className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    Long Lasting
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    High-quality pigments ensure durable and natural results.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
              alt="Hair Density"
              className="rounded-[40px] w-full h-[750px] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 bg-white">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-orange-500 to-orange-600 rounded-[40px] p-14 text-center shadow-2xl shadow-orange-500/30">

          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mx-auto">
            <Scissors className="w-12 h-12 text-white" />
          </div>

          <h2 className="mt-8 text-5xl font-black text-white">
            Restore Your Confidence
          </h2>

          <p className="mt-6 text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Experience advanced scalp micro-pigmentation treatment
            for a fuller, sharper, and natural-looking hairline.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <a
              href="/contact"
              className="bg-black text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </a>

            <a
              href="/gallery"
              className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
            >
              View Gallery
            </a>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="px-6 py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wide">
              EXPLORE MORE
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white">
              Our Other
              <span className="block text-orange-500">
                Hair Services
              </span>
            </h2>

            <p className="mt-5 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Discover advanced hair restoration, scalp care, and non-surgical
              treatments designed for long-lasting confidence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <a
                key={index}
                href={service.path}
                className="group relative rounded-[34px] overflow-hidden border border-zinc-800 bg-zinc-950 hover:border-orange-500/60 transition-all duration-500 hover:-translate-y-2"
              >

                <div className="relative h-[320px] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                  <div className="absolute top-5 left-5">
                    <span className="px-4 py-2 rounded-full bg-orange-500 text-white text-xs font-bold tracking-wide shadow-lg">
                      HAIR CARE
                    </span>
                  </div>
                </div>

                <div className="relative p-8">

                  <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 blur-3xl rounded-full pointer-events-none"></div>

                  <h3 className="text-2xl font-black leading-snug text-white group-hover:text-orange-400 transition-colors duration-300">
                    {service.name}
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed text-[15px]">
                    {service.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">

                    <div className="flex items-center gap-2 text-orange-400 font-semibold text-sm">
                      Learn More

                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                      <ArrowRight className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors duration-300" />
                    </div>

                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ScalpMicropigmentationPage;