import React from "react";
import {
  Phone,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Hairline Transplant",
    link: "/services/hairlinetransplant",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Dandruff Treatment",
    link: "/services/dandrufftreatment",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "FUE Hair Transplant",
    link: "/services/sapphirefuehairtransplant",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "PRP Hair Treatment",
    link: "/services/prphairtreatment",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Beard Hair Transplant",
    link: "/services/beardhairtransplant",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Female Hair Transplant",
    link: "/services/femalehairtransplant",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Eyebrow Transplant",
    link: "/services/eyebrowtransplant",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Repair Hair Transplant",
    link: "/services/repairhairtransplant",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "GFC Hair Treatment",
    link: "/services/gfchairtreatment",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
  },
];

const RepairHairTransplantPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden px-6 pb-20 pt-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold text-orange-400">
              REVISION & CORRECTION
            </span>

            <h1 className="text-5xl font-black leading-tight text-orange-600 md:text-6xl lg:text-7xl xl:whitespace-nowrap">
              Repair Hair Transplant
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Fix unsuccessful, unnatural, or failed previous hair transplants.
              We correct pluggy look, wrong hair direction, low density,
              and scarring with advanced repair techniques.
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
                See How We Repair
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS REPAIR HAIR TRANSPLANT ==================== */}
      <section className="bg-zinc-950 px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <h2 className="mb-6 text-4xl font-bold">
              What is Repair Hair Transplant?
            </h2>

            <p className="text-lg leading-relaxed text-zinc-400">
              Repair Hair Transplant is a specialized corrective procedure
              for patients who had unsatisfactory results from previous
              hair transplants. We fix issues like unnatural hairlines,
              pluggy appearance, poor density, wrong hair direction,
              and visible scars using advanced FUE/Sapphire and
              camouflage techniques.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Corrects Bad Hairlines",
                "Improves Density & Coverage",
                "Fixes Unnatural Appearance",
                "Hides Old Scars",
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
              src="https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Hair Transplant Repair"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold">
              Benefits of Repair Hair Transplant
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Natural Looking Results",
                desc: "Transforms unnatural or pluggy look into soft, natural hair",
              },
              {
                title: "Improved Density",
                desc: "Adds more grafts to achieve better coverage",
              },
              {
                title: "Boosted Confidence",
                desc: "Correct previous disappointment and restore self-esteem",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition-all hover:border-orange-500"
              >
                <h3 className="mb-3 text-2xl font-bold">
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
        className="bg-zinc-950 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold">
              Repair Hair Transplant Process
            </h2>

            <p className="mt-3 text-zinc-400">
              Expert Correction • Advanced Technique
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                no: "01",
                title: "Detailed Assessment",
                desc: "Analysis of previous transplant and planning correction",
              },
              {
                no: "02",
                title: "Scar Camouflage",
                desc: "Hiding old scars and unnatural areas",
              },
              {
                no: "03",
                title: "Graft Placement",
                desc: "Strategic placement of new grafts for natural look",
              },
              {
                no: "04",
                title: "Hairline Refinement",
                desc: "Creating soft, natural hairline and density",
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

      {/* ==================== AFTER CARE ==================== */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-[40px] border border-zinc-800 bg-zinc-900 p-16 text-center">

          <h2 className="text-4xl font-black md:text-5xl">
            Post Treatment Care
          </h2>

          <div className="mx-auto mt-10 grid max-w-2xl gap-8 text-left md:grid-cols-2">

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Follow strict aftercare instructions
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Regular follow-up visits
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Avoid sun exposure on scalp
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Results improve over 9–12 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Patience is key for best outcome
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Permanent natural improvement
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center gap-3 rounded-2xl bg-orange-500 px-12 py-5 text-xl font-semibold transition-all hover:bg-orange-600"
            >
              <Phone className="h-6 w-6" />
              Fix Your Previous Transplant
            </a>
          </div>
        </div>
      </section>

      {/* ==================== OTHER SERVICES ==================== */}
      <section className="bg-[#0a0a0a] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <h2 className="text-4xl font-black md:text-5xl">
              Explore Other Services
            </h2>

            <p className="mt-4 text-lg text-zinc-400">
              Advanced hair restoration & scalp treatments
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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

export default RepairHairTransplantPage;