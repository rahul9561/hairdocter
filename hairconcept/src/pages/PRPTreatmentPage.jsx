import React from "react";
import {
  ArrowRight,
  Phone,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    name: "Hair Transplant",
    path: "/services/hairtransplant",
    description:
      "Advanced FUE & Sapphire procedures for natural hair restoration.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Hair Fall Treatment",
    path: "/services/hairfalltreatment",
    description:
      "Personalized solutions to reduce hair fall and strengthen roots.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Scalp Micro-pigmentation",
    path: "/services/scalpmicropigmentation",
    description:
      "Non-surgical scalp pigmentation treatment for fuller-looking density.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Baldness Treatment",
    path: "/services/baldnesstreatment",
    description:
      "Comprehensive solutions for advanced hair thinning and baldness.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Derma Roller Treatment",
    path: "/services/dermarollertreatment",
    description:
      "Microneedling therapy to stimulate natural hair regrowth.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
  },

  {
    name: "Dandruff Treatment",
    path: "/services/dandrufftreatment",
    description:
      "Advanced scalp care treatment for dandruff and itching relief.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",
  },
];

const PRPTreatmentPage = () => {
  return (
    <div className="bg-black text-white">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">

            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              NATURAL HAIR REGROWTH
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight xl:whitespace-nowrap text-orange-600">
              PRP Hair Treatment
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Platelet-Rich Plasma Therapy — A safe, natural,
              and highly effective treatment to stop hair loss
              and promote new hair growth.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="tel:8144898089"
                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all"
              >
                <Phone className="w-5 h-5" />
                Book Consultation
              </a>

              <a
                href="#procedure"
                className="flex items-center gap-3 border border-zinc-700 hover:border-orange-500 px-8 py-4 rounded-2xl font-semibold text-lg transition-all"
              >
                See Procedure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS PRP ==================== */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              What is PRP Hair Treatment?
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              PRP (Platelet-Rich Plasma) therapy uses your own
              blood’s growth factors to stimulate inactive hair
              follicles, leading to thicker, stronger, and healthier hair.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "100% Natural",
                "No Surgery",
                "Minimal Downtime",
                "Suitable for Men & Women",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4"
                >
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />

                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=2070&auto=format&fit=crop"
              alt="PRP Treatment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Key Benefits
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Stops Hair Fall",
                desc: "Significantly reduces hair shedding",
              },

              {
                title: "Improves Hair Density",
                desc: "Promotes thicker and fuller hair",
              },

              {
                title: "Natural Results",
                desc: "Uses your own body’s healing power",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition-all"
              >
                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCEDURE ==================== */}
      <section
        id="procedure"
        className="py-20 px-6 bg-zinc-950"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              PRP Treatment Procedure
            </h2>

            <p className="text-zinc-400 mt-3">
              4 Simple Steps • 45-60 Minutes Session
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              {
                no: "01",
                title: "Blood Collection",
                desc: "A small amount of blood is drawn from your arm.",
              },

              {
                no: "02",
                title: "Centrifugation",
                desc: "Blood is processed to extract rich plasma.",
              },

              {
                no: "03",
                title: "Activation",
                desc: "PRP is activated with growth factors.",
              },

              {
                no: "04",
                title: "Injection",
                desc: "PRP is injected into the scalp.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="text-center"
              >
                <div className="text-6xl font-black text-orange-500/20">
                  {step.no}
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-[40px] p-16">

          <h2 className="text-4xl md:text-5xl font-black">
            Take Control of Your Hair Loss
          </h2>

          <p className="mt-6 text-zinc-400 text-lg">
            Get expert PRP treatment at Hair Concepts, Sambalpur.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <a
              href="tel:8144898089"
              className="bg-orange-500 hover:bg-orange-600 px-10 py-5 rounded-2xl font-semibold text-lg flex items-center gap-3 transition-all"
            >
              <Phone className="w-6 h-6" />
              Call Now
            </a>

            <a
              href="/contact"
              className="border border-zinc-700 hover:border-orange-500 px-10 py-5 rounded-2xl font-semibold text-lg transition-all"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </section>

      {/* ==================== OTHER SERVICES ==================== */}
      <section className="px-6 py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wide">
              EXPLORE MORE
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              Our Other
              <span className="block text-orange-500">
                Hair Services
              </span>
            </h2>

            <p className="mt-5 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Discover advanced hair restoration and scalp treatments
              designed for stronger, healthier, and fuller hair growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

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

                  <h3 className="text-2xl font-black leading-snug group-hover:text-orange-400 transition-colors duration-300">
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

export default PRPTreatmentPage;