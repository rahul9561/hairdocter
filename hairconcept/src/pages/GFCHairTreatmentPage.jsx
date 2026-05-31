import React from "react";
import {
  Phone,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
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
  //     "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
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
  //     "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=1200&auto=format&fit=crop",
  // },
];

const GFCHairTreatmentPage = () => {
  return (
    <div className="bg-black text-white">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden px-6 pt-52 pb-52">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-orange-400">
              ADVANCED GROWTH FACTOR THERAPY
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight text-orange-600">
              GFC Hair Treatment
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-zinc-300">
              Growth Factor Concentrate (GFC) Therapy is an advanced,
              non-surgical hair restoration treatment that uses highly
              concentrated growth factors derived from your own blood
              to reduce hair fall, improve density, and stimulate
              stronger hair growth naturally.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="tel:8144898089"
                className="flex items-center gap-3 rounded-2xl bg-orange-500 px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold transition-all hover:bg-orange-600"
              >
                <Phone className="h-5 w-5" />
                Book Consultation
              </a>

              <a
                href="#procedure"
                className="flex items-center gap-3 rounded-2xl border border-zinc-700 px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold transition-all hover:border-orange-500"
              >
                See Procedure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS GFC ==================== */}
      <section className="bg-zinc-950 px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div>
            <h2 className="mb-6 text-3xl sm:text-4xl font-bold">
              What is GFC Hair Treatment?
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-400">
              GFC (Growth Factor Concentrate) Hair Treatment is an
              upgraded regenerative therapy designed to treat hair
              thinning and excessive hair fall. Unlike traditional PRP,
              GFC therapy isolates highly purified growth factors that
              help revive weak follicles, improve scalp health, and
              accelerate natural hair regrowth with better precision
              and effectiveness.
            </p>

            <div className="mt-10 space-y-5 sm:space-y-6">
              {[
                "Advanced Alternative to PRP",
                "Minimally Invasive & Safe",
                "Improves Hair Density",
                "Stimulates Natural Hair Regrowth",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4"
                >
                  <CheckCircle className="mt-1 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-orange-500" />

                  <span className="text-base sm:text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop"
              alt="GFC Hair Treatment"
              className="h-[300px] sm:h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 sm:mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Benefits of GFC Hair Treatment
            </h2>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Reduces Hair Fall",
                desc: "Strengthens weak follicles and controls excessive shedding naturally.",
              },
              {
                title: "Boosts Hair Growth",
                desc: "Stimulates dormant follicles for healthier and thicker hair.",
              },
              {
                title: "Improves Hair Quality",
                desc: "Enhances texture, density, and overall scalp health.",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 transition-all hover:border-orange-500"
              >
                <h3 className="mb-3 text-xl sm:text-2xl font-bold">
                  {benefit.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCEDURE ==================== */}
      <section
        id="procedure"
        className="bg-zinc-950 px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 sm:mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">
              GFC Treatment Procedure
            </h2>

            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Safe • Advanced • Non-Surgical
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                no: "01",
                title: "Blood Collection",
                desc: "A small blood sample is collected from the patient.",
              },
              {
                no: "02",
                title: "Growth Factor Extraction",
                desc: "Advanced process separates purified growth factors.",
              },
              {
                no: "03",
                title: "Scalp Preparation",
                desc: "Target treatment areas are cleaned and prepared.",
              },
              {
                no: "04",
                title: "GFC Injection",
                desc: "Growth factors are injected into affected scalp areas.",
              },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl sm:text-6xl font-black text-orange-500/20">
                  {step.no}
                </div>

                <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== AFTER CARE ==================== */}
      <section className="px-4 sm:px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl rounded-[32px] sm:rounded-[40px] border border-zinc-800 bg-zinc-900 p-8 sm:p-12 lg:p-16 text-center">

          <h2 className=" text-3xl font-black md:text-5xl text-orange-600">
            After Treatment Care
          </h2>

          <div className="mx-auto mt-10 grid max-w-3xl gap-8 text-left md:grid-cols-2">

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Avoid washing hair for 24 hours
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Avoid direct sunlight & sweating
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Use prescribed scalp care products
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Visible improvement in 2–3 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Multiple sessions may be recommended
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Healthy diet improves treatment results
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-orange-500 px-6 sm:px-12 py-4 sm:py-5 text-sm sm:text-xl font-semibold transition-all hover:bg-orange-600"
            >
              <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              Start GFC Hair Treatment
            </a>
          </div>
        </div>
      </section>

      {/* ==================== OTHER SERVICES ==================== */}
      <section className="bg-[#0a0a0a] px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
              Explore Other Services
            </h2>

            <p className="mt-4 text-base sm:text-lg text-zinc-400">
              Advanced hair restoration & scalp treatments
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <a
                key={index}
                href={service.link}
                className="group overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-950 transition-all duration-500 hover:border-orange-500"
              >

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-orange-400">
                    {service.title}
                  </h3>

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

export default GFCHairTreatmentPage;