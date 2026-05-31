import React from "react";
import {
  Phone,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import hairline from "../assets/hairlinetransplant.jpeg";
import hairlinehero from "../assets/hairlinetransplant.jpeg";
import hairlinelink from "../assets/hairlinelink.png";
import femalehairlink from "../assets/femalehairlink.png";
import beardhairlink from "../assets/beardhairlink.png";
import prplink from "../assets/prphairlink.png";
import fuehairlink from "../assets/fuehairlink.png";
import dandrufflink from "../assets/dandruffhairlink.png";
import gfchairlink from "../assets/gfchairline1.jpg";

const services = [
  {
    title: "Hairline Transplant",
    link: "/services/hairlinetransplant",
    image:
      hairlinelink,
  },
  {
    title: "Dandruff Treatment",
    link: "/services/dandrufftreatment",
    image:
      dandrufflink,
  },
  {
    title: "FUE Hair Transplant",
    link: "/services/sapphirefuehairtransplant",
    image:
      fuehairlink,
  },
  {
    title: "PRP Hair Treatment",
    link: "/services/prphairtreatment",
    image:
      prplink,
  },
  {
    title: "Beard Hair Transplant",
    link: "/services/beardhairtransplant",
    image:
      beardhairlink,
  },
  {
    title: "Female Hair Transplant",
    link: "/services/femalehairtransplant",
    image:
      femalehairlink,
  },
  {
    title: "Eyebrow Transplant",
    link: "/services/eyebrowtransplant",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1200&auto=format&fit=crop",
  },
  // {
  //   title: "Repair Hair Transplant",
  //   link: "/services/repairhairtransplant",
  //   image:
  //     "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=1200&auto=format&fit=crop",
  // },
  {
    title: "GFC Hair Treatment",
    link: "/services/gfchairtreatment",
    image:
      gfchairlink,
  },
  // {
  //   title: "Hair Microneedling",
  //   link: "/services/hairmicroneedling",
  //   image:
  //     "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  // },
];

const HairlineTransplantPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden px-6 pt-52 pb-52">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            
            <span className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold text-orange-400">
              NATURAL LOOKING HAIRLINE
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:whitespace-nowrap font-black leading-tight text-orange-600">
              Hairline Transplant
            </h1>

            <p className="mt-6 text-xl leading-relaxed text-zinc-300">
              Restore a youthful, natural-looking hairline with advanced
              FUE/Sapphire technique. Perfect for receding hairline,
              high forehead, and temple hair loss.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              
              <a
                href="tel:8144898089"
                className="flex items-center gap-3 rounded-2xl bg-orange-500 px-8 py-4 text-lg font-semibold transition-all hover:bg-orange-600"
              >
                <Phone className="h-5 w-5" />
                Book Consultation
              </a>

              <a
                href="#procedure"
                className="flex items-center gap-3 rounded-2xl border border-zinc-700 px-8 py-4 text-lg font-semibold transition-all hover:border-orange-500"
              >
                See Procedure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT IS SECTION ================= */}
      <section className="bg-zinc-950 px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          
          <div>
            <h2 className="mb-6 text-4xl font-bold">
              What is Hairline Transplant?
            </h2>

            <p className="text-lg leading-relaxed text-zinc-400">
              Hairline Transplant is a precise cosmetic procedure that
              recreates a natural, age-appropriate hairline by
              transplanting individual hair follicles from the donor
              area to the frontal scalp. It focuses on artistic design,
              correct angle, and natural density for seamless results.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Customized Natural Hairline Design",
                "Temple Point Restoration",
                "Soft & Feathered Look",
                "Permanent & Natural Results",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4"
                >
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-orange-500" />

                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-800">
            <img
  src={hairline}
  alt="Hairline Transplant"
  className="h-full w-full object-cover object-[center_20%]"
/>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold">
              Benefits of Hairline Transplant
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Youthful Appearance",
                desc: "Restores balanced facial aesthetics and lowers hairline naturally.",
              },
              {
                title: "Natural Looking Results",
                desc: "Soft and irregular hairline pattern that blends perfectly.",
              },
              {
                title: "Permanent Solution",
                desc: "Transplanted follicles continue growing for lifetime.",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition-all hover:border-orange-500"
              >
                <h3 className="mb-3 text-2xl font-bold">
                  {benefit.title}
                </h3>

                <p className="leading-relaxed text-zinc-400">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCEDURE ================= */}
      <section
        id="procedure"
        className="bg-zinc-950 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold">
              Hairline Transplant Procedure
            </h2>

            <p className="mt-3 text-zinc-400">
              Artistic • Precise • One Day Procedure
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                no: "01",
                title: "Hairline Design",
                desc: "Custom natural hairline designed according to face structure.",
              },
              {
                no: "02",
                title: "Graft Extraction",
                desc: "Healthy follicles extracted using advanced FUE technique.",
              },
              {
                no: "03",
                title: "Channel Creation",
                desc: "Tiny channels created with perfect angle and direction.",
              },
              {
                no: "04",
                title: "Graft Placement",
                desc: "Individual follicles implanted for natural density.",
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

                <p className="mt-3 leading-relaxed text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AFTER CARE ================= */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-[40px] border border-zinc-800 bg-zinc-900 p-8 text-center md:p-16">
          
          <h2 className=" text-3xl font-black md:text-5xl text-orange-600">
            Post Treatment Care
          </h2>

          <div className="mx-auto mt-10 grid max-w-2xl gap-8 text-left md:grid-cols-2">
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Avoid touching or combing new hairline
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Sleep with head elevated for 7 days
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Use prescribed sprays and medications
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                New hair starts growing in 3–4 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Full results visible in 9–12 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Lifetime permanent hair
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-orange-500 px-6 sm:px-12 py-4 sm:py-5 text-sm sm:text-xl font-semibold transition-all hover:bg-orange-600"
            >
              <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              Restore Your Hairline Today
            </a>
          </div>
        </div>
      </section>

      {/* ================= OTHER SERVICES ================= */}
      <section className="bg-[#0a0a0a] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          {/* HEADING */}
          <div className="mb-14 text-center">
            <h2 className="text-4xl md:text-5xl font-black">
              Explore Other Services
            </h2>

            <p className="mt-4 text-lg text-zinc-400">
              Discover advanced hair restoration and scalp treatments
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <a
                key={index}
                href={service.link}
                className="group overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-950 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500"
              >

                {/* IMAGE */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                  <div className="absolute bottom-5 left-5">
                    <span className="rounded-full bg-orange-500/90 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                      Premium Treatment
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-orange-400">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-zinc-400">
                    Advanced and personalized treatment designed for
                    natural, long-lasting, and confidence-boosting
                    results.
                  </p>

                  <div className="mt-6 flex items-center gap-2 font-semibold text-orange-400">
                    Learn More

                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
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

export default HairlineTransplantPage;