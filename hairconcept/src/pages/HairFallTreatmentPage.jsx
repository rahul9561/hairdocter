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
    <div className="bg-black text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2070&auto=format&fit=crop"
            alt="Hair Transplant"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">

            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold tracking-wide">
              ADVANCED HAIR RESTORATION
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Hair
              <br />
              Transplant
            </h1>

            <p className="mt-8 text-lg md:text-xl text-zinc-300 leading-relaxed">
              Restore your natural hair with advanced FUE & Sapphire
              techniques. Permanent, dense, and natural-looking results
              with minimal scarring and fast recovery.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              
              <a
                href="tel:8144898089"
                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Book Consultation
              </a>

              <a
                href="/gallery"
                className="flex items-center gap-3 border border-zinc-700 hover:border-orange-500 bg-zinc-900/50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300"
              >
                View Results
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS HAIR TRANSPLANT */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <span className="text-orange-500 font-semibold tracking-wide">
              ADVANCED TECHNOLOGY
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
              What is
              <span className="block text-orange-500">
                Hair Transplant?
              </span>
            </h2>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
              Hair transplant is a permanent hair restoration procedure
              where healthy hair follicles are extracted from donor areas
              and implanted into thinning or bald regions. Modern FUE and
              Sapphire techniques ensure natural density, minimal scarring,
              and long-lasting results.
            </p>

            <div className="mt-10 space-y-5">

              {[
                "Permanent & Natural Results",
                "No Visible Scarring",
                "High Graft Survival Rate",
                "Suitable for Men & Women",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-black border border-zinc-800 rounded-2xl p-5"
                >
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />

                  <span className="text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[40px] overflow-hidden border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=1200&auto=format&fit=crop"
              alt="Hair Treatment"
              className="w-full h-[700px] object-cover"
            />

            <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-xl border border-zinc-700 rounded-3xl p-6">
              <h3 className="text-4xl font-black text-orange-500">
                5000+
              </h3>

              <p className="mt-2 text-zinc-300">
                Successful Hair Restorations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold tracking-wide">
              WHY CHOOSE US
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-black">
              Benefits of Our
              <span className="block text-orange-500">
                Hair Transplant
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Natural Hairline",
                desc: "Expertly crafted natural hairline matching facial structure.",
              },

              {
                title: "Maximum Density",
                desc: "Advanced implantation techniques for fuller hair coverage.",
              },

              {
                title: "Fast Recovery",
                desc: "Minimal downtime with painless modern procedures.",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="group bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 hover:border-orange-500 transition-all duration-500 hover:-translate-y-2"
              >

                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-orange-500" />
                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCEDURE */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">
            <span className="text-orange-500 font-semibold tracking-wide">
              STEP BY STEP
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-black">
              Our Hair Transplant Process
            </h2>

            <p className="mt-5 text-zinc-400 text-lg">
              5 Simple Steps • One Day Procedure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

            {[
              {
                no: "01",
                title: "Consultation",
                desc: "Detailed scalp analysis & treatment planning.",
              },

              {
                no: "02",
                title: "Hairline Design",
                desc: "Natural hairline crafted by specialists.",
              },

              {
                no: "03",
                title: "Extraction",
                desc: "Healthy follicles extracted using FUE.",
              },

              {
                no: "04",
                title: "Implantation",
                desc: "Precise implantation for natural growth.",
              },

              {
                no: "05",
                title: "Recovery",
                desc: "Post-treatment care for best results.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative text-center bg-black border border-zinc-800 rounded-[32px] p-8 hover:border-orange-500 transition-all duration-500"
              >

                <div className="text-6xl font-black text-orange-500/20">
                  {step.no}
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AFTER CARE */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 md:p-16 text-center">

          <h2 className="text-4xl md:text-5xl font-black">
            Post Treatment Care
          </h2>

          <p className="mt-6 text-zinc-400 text-lg max-w-2xl mx-auto">
            Follow proper aftercare instructions to ensure healthy healing,
            strong graft survival, and long-lasting hair growth.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-8 text-left">

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid touching transplanted area
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Sleep with elevated head position
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid gym & heavy exercise for 10 days
              </li>
            </ul>

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Visible hair growth starts in 3 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Full results visible in 9–12 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Permanent natural-looking hair growth
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              Get Your Hair Back Today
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

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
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

export default HairTransplantPage;