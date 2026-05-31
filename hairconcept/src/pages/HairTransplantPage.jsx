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

const HairTransplantPage = () => {
  return (
    <div className="bg-black text-white">

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              ADVANCED HAIR RESTORATION
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Hair
              <br />
              Transplant
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Restore your natural hair with advanced FUE & Sapphire
              techniques. Permanent, dense, and natural-looking results
              with minimal scarring.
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
                href="/gallery"
                className="flex items-center gap-3 border border-zinc-700 hover:border-orange-500 px-8 py-4 rounded-2xl font-semibold text-lg transition-all"
              >
                View Before & After
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS HAIR TRANSPLANT */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              What is Hair Transplant?
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              Hair Transplant is a permanent solution for hair loss.
              Using advanced FUE and Sapphire techniques, healthy hair
              follicles are extracted from the donor area and implanted
              into thinning or bald areas to restore natural hair growth
              with high density and natural hairline.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Permanent & Natural Results",
                "No Visible Scarring",
                "High Graft Survival Rate",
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

          <div className="relative rounded-3xl overflow-hidden border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2070&auto=format&fit=crop"
              alt="Hair Transplant"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Why Choose Us for Hair Transplant?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Natural Hairline",
                desc: "Artistic design for age-appropriate, soft hairline",
              },
              {
                title: "Maximum Density",
                desc: "High number of grafts for fuller coverage",
              },
              {
                title: "Fast Recovery",
                desc: "Minimal pain and quick healing with modern techniques",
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

      {/* PROCEDURE */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Our Hair Transplant Process
            </h2>

            <p className="text-zinc-400 mt-3">
              5 Simple Steps • One Day Procedure
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {[
              {
                no: "01",
                title: "Consultation",
                desc: "Detailed analysis & personalized plan",
              },
              {
                no: "02",
                title: "Hairline Design",
                desc: "Natural hairline designed by experts",
              },
              {
                no: "03",
                title: "Extraction",
                desc: "Follicles extracted using FUE/Sapphire",
              },
              {
                no: "04",
                title: "Implantation",
                desc: "Precise placement for natural growth",
              },
              {
                no: "05",
                title: "Recovery",
                desc: "Post-care guidance for best results",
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

      {/* AFTER CARE */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-[40px] p-16">

          <h2 className="text-4xl md:text-5xl font-black">
            Post Treatment Care
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid touching the transplanted area
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Sleep with head elevated for 7 days
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                No heavy exercise for 10 days
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                New hair starts growing in 3 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Full results in 9–12 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Lifetime permanent hair
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="bg-orange-500 hover:bg-orange-600 px-12 py-5 rounded-2xl font-semibold text-xl inline-flex items-center gap-3 transition-all"
            >
              <Phone className="w-6 h-6" />
              Get Your Hair Back Today
            </a>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="px-6 py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-black">
              Our Other Services
            </h2>

            <p className="text-zinc-400 mt-4 text-lg">
              Explore our advanced hair restoration and scalp treatments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <a
                key={index}
                href={service.path}
                className="group overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-950 hover:border-orange-500 transition-all duration-500"
              >

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold group-hover:text-orange-400 transition-colors duration-300">
                    {service.name}
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-orange-400 font-semibold">
                    Learn More

                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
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

export default HairTransplantPage;