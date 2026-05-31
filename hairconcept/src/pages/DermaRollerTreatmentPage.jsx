import React from "react";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";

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
    name: "Scalp Micro-pigmentation",
    path: "/services/scalpmicropigmentation",
    description:
      "Non-surgical scalp pigmentation treatment for fuller-looking hair density.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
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
    name: "Beard Hair Transplant",
    path: "/services/beardhairtransplant",
    description:
      "Get a fuller, denser beard with advanced beard transplant procedures.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Female Hair Transplant",
    path: "/services/femalehairtransplant",
    description:
      "Specialized female hair restoration solutions for thinning and bald patches.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
  },
];

const DermaRollerTreatmentPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              MICRONEEDLING THERAPY
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Derma Roller
              <br />
              Treatment
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Advanced microneedling treatment that stimulates collagen
              production and activates dormant hair follicles for natural
              hair regrowth.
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

      {/* ==================== WHAT IS DERMA ROLLER ==================== */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              What is Derma Roller Treatment?
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              Derma Roller (Microneedling) is a minimally invasive procedure
              that uses tiny sterile needles to create micro-channels in the
              scalp. This stimulates collagen production, improves blood
              circulation, and enhances absorption of hair growth serums.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Stimulates Hair Follicles",
                "Improves Scalp Health",
                "Better Absorption of Serums",
                "Safe & Effective for Hair Loss",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=2070&auto=format&fit=crop"
              alt="Derma Roller Treatment"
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
              Benefits of Derma Roller Treatment
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Boosts Hair Growth",
                desc: "Activates dormant follicles and promotes thicker hair growth",
              },
              {
                title: "Improves Blood Flow",
                desc: "Increases circulation to the scalp for better nutrient delivery",
              },
              {
                title: "Enhanced Absorption",
                desc: "Allows deeper penetration of hair growth serums and medications",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition-all"
              >
                <h3 className="text-2xl font-bold mb-3">
                  {benefit.title}
                </h3>

                <p className="text-zinc-400">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCEDURE STEPS ==================== */}
      <section
        id="procedure"
        className="py-20 px-6 bg-zinc-950"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Derma Roller Procedure
            </h2>

            <p className="text-zinc-400 mt-3">
              Quick • Safe • 30-45 Minutes Session
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                no: "01",
                title: "Scalp Preparation",
                desc: "Cleaning and numbing the treatment area",
              },
              {
                no: "02",
                title: "Microneedling",
                desc: "Gentle rolling of derma roller on scalp",
              },
              {
                no: "03",
                title: "Serum Application",
                desc: "Applying growth factors and hair serums",
              },
              {
                no: "04",
                title: "Aftercare",
                desc: "Post-treatment instructions and care",
              },
            ].map((step, i) => (
              <div key={i} className="text-center">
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

      {/* ==================== AFTER CARE & FINAL CTA ==================== */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-[40px] p-16">

          <h2 className="text-4xl md:text-5xl font-black">
            After Treatment Care
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid washing hair for 24 hours
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                No heavy exercise for 48 hours
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Use prescribed serums regularly
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Mild redness is normal
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Results visible in 4–6 sessions
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Combine with PRP for best results
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="bg-orange-500 hover:bg-orange-600 px-12 py-5 rounded-2xl font-semibold text-xl inline-flex items-center gap-3 transition-all"
            >
              <Phone className="w-6 h-6" />
              Get Derma Roller Treatment Now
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
              Discover advanced hair restoration, scalp care, and
              non-surgical treatments designed for long-lasting confidence.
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

export default DermaRollerTreatmentPage; 