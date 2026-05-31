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
    image: hairlinelink,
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

const SapphireFUEHairTransplantPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden px-6 pt-52 pb-52">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              ADVANCED HAIR TRANSPLANT
            </span>

            <h1 className="text-5xl md:text-6xl text-orange-600 lg:text-7xl font-black leading-tight xl:whitespace-nowrap">
              FUE Hair Transplant
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              The most advanced and precise technique in hair transplantation using Sapphire blades for minimal trauma, faster healing, and natural dense results.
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

      {/* ==================== WHAT IS SAPPHIRE FUE ==================== */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              What is Sapphire FUE?
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              Sapphire FUE is the latest innovation in Follicular Unit Extraction. It uses specially designed Sapphire blades instead of traditional steel punches. These blades create smaller, smoother incisions, allowing for higher graft density and faster recovery with minimal scarring.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Higher Graft Survival Rate",
                "Denser & Natural Looking Hairline",
                "Faster Healing",
                "Virtually No Visible Scarring",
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
  src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600"
  alt="Sapphire FUE Hair Transplant"
  className="w-full h-[450px] object-cover rounded-3xl"
/>
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Why Choose Sapphire FUE?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Maximum Density",
                desc: "Allows more grafts per square cm for fuller and natural results",
              },
              {
                title: "Faster Recovery",
                desc: "Smaller incisions lead to quicker healing and less discomfort",
              },
              {
                title: "Minimal Trauma",
                desc: "Sapphire blades are smoother and sharper than steel, reducing tissue damage",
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
              Sapphire FUE Procedure
            </h2>

            <p className="text-zinc-400 mt-3">
              Advanced 5-Step Process • One Day Procedure
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                no: "01",
                title: "Hairline Design",
                desc: "Customized natural hairline planning",
              },
              {
                no: "02",
                title: "Graft Extraction",
                desc: "Individual follicles extracted using micro punches",
              },
              {
                no: "03",
                title: "Sapphire Incisions",
                desc: "Channels created with Sapphire blades",
              },
              {
                no: "04",
                title: "Graft Implantation",
                desc: "Precise placement of grafts at correct angle",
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

      {/* ==================== AFTER CARE & FINAL CTA ==================== */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-[40px] p-16">
          <h2 className=" text-3xl font-black md:text-5xl text-orange-600">
            Post Treatment Care
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid touching or scratching the area
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Sleep in semi-upright position for 7 days
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Use prescribed medications regularly
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Visible results start in 3-4 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Full results in 9-12 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Lifetime natural hair growth
              </li>
            </ul>
          </div>

          <div className="mt-14">
  <a
    href="tel:8144898089"
    className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-orange-500 px-6 sm:px-12 py-4 sm:py-5 text-sm sm:text-xl font-semibold transition-all hover:bg-orange-600"
  >
    <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
    Get Sapphire FUE Transplant
  </a>
</div>
        </div>
      </section>

      {/* ==================== EXPLORE OTHER SERVICES ==================== */}
      <section className="px-6 py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-black">
              Explore Other Services
            </h2>

            <p className="text-zinc-400 mt-4 text-lg">
              Discover more advanced hair restoration and scalp treatments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <a
                key={index}
                href={service.link}
                className="group overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-950 hover:border-orange-500 transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold group-hover:text-orange-400 transition-colors duration-300">
                    {service.title}
                  </h3>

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

export default SapphireFUEHairTransplantPage;