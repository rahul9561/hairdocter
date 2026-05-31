import React from "react";
import {
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  Scissors,
  Activity,
} from "lucide-react";

const benefits = [
  "Clinically Proven Baldness Treatments",
  "Advanced Hair Regrowth Solutions",
  "Experienced Hair Specialists",
  "Natural & Long-Lasting Results",
  "Personalized Scalp Analysis",
  "Safe & Minimally Invasive Procedures",
];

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

const procedures = [
  {
    title: "Hair Analysis",
    desc: "Detailed scalp and hair root examination to identify the level of baldness.",
  },
  {
    title: "Customized Plan",
    desc: "Personalized treatment strategy based on your scalp condition and hair density.",
  },
  {
    title: "Treatment Session",
    desc: "Advanced procedures like PRP, GFC, Mesotherapy, or Hair Transplant.",
  },
  {
    title: "Hair Recovery",
    desc: "Improved hair growth, density, and scalp health with follow-up care.",
  },
];

const BaldnessTreatmentPage = () => {
  return (
    <div className="bg-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 bg-black overflow-hidden">
        
        {/* BG OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>

        {/* HERO IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
          alt="Baldness Treatment"
          className="absolute right-0 top-0 w-full lg:w-[65%] h-full object-cover"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl min-h-[500px] flex flex-col justify-center">
            
            <span className="inline-flex w-fit items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-5 py-2 rounded-full text-sm font-semibold tracking-wide">
              ADVANCED BALDNESS SOLUTIONS
            </span>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight text-white">
              Baldness
              <span className="block text-orange-500">
                Treatment
              </span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
              Restore your confidence with advanced baldness treatment
              solutions designed to improve hair density, scalp health,
              and natural hair growth with long-lasting results.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              
              <a
                href="/contact"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Book Consultation
              </a>

              <a
                href="/gallery"
                className="border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-black transition-all duration-300"
              >
                View Results
              </a>
            </div>

            {/* STATS */}
            <div className="mt-14 flex flex-wrap gap-8">
              
              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  10K+
                </h3>

                <p className="text-zinc-400 mt-2">
                  Successful Treatments
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  98%
                </h3>

                <p className="text-zinc-400 mt-2">
                  Client Satisfaction
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-500">
                  15+
                </h3>

                <p className="text-zinc-400 mt-2">
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          
          {/* IMAGE */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=1200&auto=format&fit=crop"
              alt="Hair Specialist"
              className="rounded-[40px] w-full h-[700px] object-cover shadow-2xl"
            />
          </div>

          {/* CONTENT */}
          <div>
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              ABOUT BALDNESS
            </span>

            <h2 className="mt-5 text-5xl font-black text-black leading-tight">
              Understanding
              <span className="block text-orange-500">
                Hair Loss
              </span>
            </h2>

            <p className="mt-8 text-zinc-600 text-lg leading-relaxed">
              Baldness can occur due to genetics, hormonal imbalance,
              stress, poor scalp health, aging, or lifestyle factors.
              Early diagnosis and advanced treatments can help restore
              healthy hair growth and prevent further hair loss.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              
              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm"
                >
                  <CheckCircle className="w-6 h-6 text-orange-500 mt-1" />

                  <p className="text-zinc-700 font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center">
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              TREATMENT PROCESS
            </span>

            <h2 className="mt-5 text-5xl font-black text-white">
              Step By Step Procedure
            </h2>

            <p className="mt-6 text-zinc-400 text-lg max-w-3xl mx-auto">
              Our advanced baldness treatment process is designed to
              restore healthy hair growth with scientifically proven
              methods and expert care.
            </p>
          </div>

          <div className="mt-20 grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            
            {procedures.map((item, index) => (
              <div
                key={index}
                className="relative bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 hover:border-orange-500/40 transition-all duration-500"
              >
                
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl font-black">
                  0{index + 1}
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>

                {index !== procedures.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-5 top-1/2 text-orange-500 w-10 h-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          
          {/* CONTENT */}
          <div>
            <span className="text-orange-500 font-semibold tracking-wide uppercase">
              WHY CHOOSE US
            </span>

            <h2 className="mt-5 text-5xl font-black text-black leading-tight">
              Natural Looking
              <span className="block text-orange-500">
                Hair Restoration
              </span>
            </h2>

            <p className="mt-8 text-zinc-600 text-lg leading-relaxed">
              Our clinic combines modern technology, experienced doctors,
              and advanced hair restoration techniques to provide safe,
              natural, and long-lasting results for every patient.
            </p>

            <div className="mt-10 space-y-5">
              
              <div className="flex gap-4">
                <ShieldCheck className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    Safe Procedures
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    Advanced clinically tested treatments with minimal downtime.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Star className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    High Success Rate
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    Thousands of successful hair restoration cases.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Activity className="w-7 h-7 text-orange-500 mt-1" />

                <div>
                  <h4 className="text-xl font-bold text-black">
                    Faster Recovery
                  </h4>

                  <p className="text-zinc-600 mt-2">
                    Modern procedures with quick healing and visible results.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* IMAGE */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop"
              alt="Hair Results"
              className="rounded-[40px] w-full h-[750px] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 pb-28 bg-white">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-orange-500 to-orange-600 rounded-[40px] p-14 text-center shadow-2xl shadow-orange-500/30">
          
          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mx-auto">
            <Scissors className="w-12 h-12 text-white" />
          </div>

          <h2 className="mt-8 text-5xl font-black text-white">
            Start Your Hair Recovery Journey
          </h2>

          <p className="mt-6 text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Get expert consultation and advanced baldness treatment
            solutions designed for fuller, healthier, and stronger hair.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            
            <a
              href="/contact"
              className="bg-black text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </a>

            <a
              href="/gallery"
              className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
            >
              View Gallery
            </a>
          </div>
        </div>
      </section>

      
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

export default BaldnessTreatmentPage;