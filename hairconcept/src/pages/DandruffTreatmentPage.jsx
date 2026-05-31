import React from "react";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";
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

const DandruffTreatmentPage = () => {
  return (
    <div className="bg-black text-white overflow-hidden">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden px-6 pt-52 pb-52">
        
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3738346/pexels-photo-3738346.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">

            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              SCALP CARE SPECIALIST
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-orange-500 xl:whitespace-nowrap">
              Dandruff Treatment
            </h1>

            <p className="mt-6 text-xl text-zinc-300 leading-relaxed">
              Advanced medical treatment to permanently eliminate dandruff,
              itching, flaking, and scalp irritation for a clean and healthy scalp.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="tel:8144898089"
                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                Book Consultation
              </a>

              <a
                href="#procedure"
                className="flex items-center gap-3 border border-zinc-700 hover:border-orange-500 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300"
              >
                See Treatment
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS SECTION ==================== */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              What is Dandruff Treatment?
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed">
              Our advanced dandruff treatment targets the root cause
              including fungal overgrowth, seborrheic dermatitis,
              dry scalp, and product buildup using medical-grade
              therapies and scalp rejuvenation techniques for
              long-lasting relief.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Eliminates Stubborn Dandruff",
                "Stops Itching & Flaking",
                "Controls Scalp Inflammation",
                "Restores Healthy Scalp Balance",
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
              src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Hair Treatment"
              className="w-full h-[450px] object-cover rounded-3xl"
            />
          </div>

        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Benefits of Our Dandruff Treatment
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Rapid Relief",
                desc: "Noticeable reduction in flakes and itching within few sessions",
              },
              {
                title: "Long-lasting Results",
                desc: "Prevents recurrence with proper scalp care protocol",
              },
              {
                title: "Healthy Scalp",
                desc: "Restores natural pH balance and improves hair quality",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold mb-3">
                  {benefit.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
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
        className="py-24 px-6 bg-zinc-950"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Our Dandruff Treatment Process
            </h2>

            <p className="text-zinc-400 mt-3">
              Effective • Comfortable • Results-Driven
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              {
                no: "01",
                title: "Scalp Analysis",
                desc: "Detailed examination to identify root cause",
              },
              {
                no: "02",
                title: "Deep Cleansing",
                desc: "Removal of flakes, oil & product buildup",
              },
              {
                no: "03",
                title: "Medicated Therapy",
                desc: "Application of antifungal & soothing solutions",
              },
              {
                no: "04",
                title: "Maintenance Plan",
                desc: "Personalized home care & follow-up",
              },
            ].map((step, i) => (
              <div key={i} className="text-center">

                <div className="text-6xl font-black text-orange-500/20">
                  {step.no}
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================== AFTER CARE ==================== */}
      <section className="py-24 px-6">

        <div className="max-w-4xl mx-auto text-center bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-[40px] p-16">

          <h2 className=" text-3xl font-black md:text-5xl text-orange-600">
            After Treatment Care
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Use prescribed medicated shampoo
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Avoid oiling for first 3-4 days
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Keep scalp clean and dry
              </li>
            </ul>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Results visible in 2–4 weeks
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Multiple sessions recommended for chronic dandruff
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1" />
                Maintain regular scalp hygiene
              </li>
            </ul>

          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-orange-500 px-6 sm:px-12 py-4 sm:py-5 text-sm sm:text-xl font-semibold transition-all hover:bg-orange-600"
            >
              <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              Get Permanent Dandruff Relief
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

export default DandruffTreatmentPage;