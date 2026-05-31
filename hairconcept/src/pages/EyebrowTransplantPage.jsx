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
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "FUE Hair Transplant",
    link: "/services/sapphirefuehairtransplant",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "PRP Hair Treatment",
    link: "/services/prphairtreatment",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=1200&auto=format&fit=crop",
  },
  // {
  //   title: "Hair Microneedling",
  //   link: "/services/hairmicroneedling",
  //   image:
  //     "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=1200&auto=format&fit=crop",
  // },
];

const EyebrowTransplantPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden px-6 pt-52 pb-52">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757148-5e995136c87b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold text-orange-400">
              PRECISION EYEBROW RESTORATION
            </span>

            <h1 className="text-5xl font-black leading-tight text-orange-600 md:text-6xl lg:text-7xl xl:whitespace-nowrap">
              Eyebrow Transplant
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Restore naturally beautiful, fuller, and
              well-defined eyebrows with advanced FUE technique.
              Perfect solution for over-plucked, sparse, thin,
              or missing eyebrows.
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

      {/* ==================== WHAT IS EYEBROW TRANSPLANT ==================== */}
      <section className="bg-zinc-950 px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          
          <div>
            <h2 className="mb-6 text-4xl font-bold">
              What is Eyebrow Transplant?
            </h2>

            <p className="text-lg leading-relaxed text-zinc-400">
              Eyebrow Transplant is a precise cosmetic procedure
              where individual hair follicles are carefully
              extracted from the donor area (usually the back of
              the head) and artistically implanted into the
              eyebrow area to create natural-looking, fuller, and
              symmetrical eyebrows.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Natural Shape & Direction",
                "Customized Density & Arch",
                "Permanent Results",
                "Scarless & Minimally Invasive",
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
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2070&auto=format&fit=crop"
              alt="Eyebrow Transplant"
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
              Benefits of Eyebrow Transplant
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Natural Looking Brows",
                desc: "Perfectly shaped eyebrows that enhance facial beauty",
              },
              {
                title: "Permanent Solution",
                desc: "No need for daily makeup or temporary fillers",
              },
              {
                title: "High Precision",
                desc: "Artistic implantation for ideal density and direction",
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
              Eyebrow Transplant Procedure
            </h2>

            <p className="mt-3 text-zinc-400">
              Artistic • Precise • Quick Recovery
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                no: "01",
                title: "Design",
                desc: "Custom eyebrow shape & arch designed as per your face",
              },
              {
                no: "02",
                title: "Extraction",
                desc: "Single follicles extracted from donor area",
              },
              {
                no: "03",
                title: "Channel Creation",
                desc: "Tiny precise channels created with correct angle",
              },
              {
                no: "04",
                title: "Implantation",
                desc: "Grafts placed one by one for natural look",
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
          
          <h2 className=" text-3xl font-black md:text-5xl text-orange-600">
            Post Treatment Care
          </h2>

          <div className="mx-auto mt-10 grid max-w-2xl gap-8 text-left md:grid-cols-2">
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Avoid touching or rubbing eyebrows
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                No makeup on eyebrows for 7-10 days
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Keep area clean and dry
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Transplanted hairs fall in 2-3 weeks
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                New growth starts in 3-4 months
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-orange-500" />
                Final results in 8-12 months
              </li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-orange-500 px-6 sm:px-12 py-4 sm:py-5 text-sm sm:text-xl font-semibold transition-all hover:bg-orange-600"
            >
              <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              Get Natural Eyebrows Today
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

export default EyebrowTransplantPage;