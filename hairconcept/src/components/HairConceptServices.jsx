import React from "react";
import { ArrowRight } from "lucide-react";

const services = [
  { title: "Hairline Transplant", link: "/services/hairlinetransplant" },
  { title: "Dandruff Treatment", link: "/services/dandrufftreatment" },
  { title: "FUE Hair Transplant", link: "/services/sapphirefuehairtransplant" },
  { title: "PRP Hair Treatment", link: "/services/prphairtreatment" },
  { title: "Beard Hair Transplant", link: "/services/beardhairtransplant" },
  { title: "Female Hair Transplant", link: "/services/femalehairtransplant" },
  { title: "Eyebrow Transplant", link: "/services/eyebrowtransplant" },
  // { title: "Repair Hair Transplant", link: "/services/repairhairtransplant" },
  { title: "GFC Hair Treatment", link: "/services/gfchairtreatment" },
  // { title: "Hair Microneedling", link: "/services/hairmicroneedling" },
];

const ServicesShowcase = () => {
  return (
    <section className="relative bg-black py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT - BIG IMAGE */}
          <div className="relative rounded-3xl overflow-hidden border border-zinc-800 group h-full min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
              alt="Hair Transplant & Aesthetic Treatment"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            
            {/* Overlay Text */}
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-orange-400 text-sm font-semibold tracking-widest">TRUSTED CLINIC</p>
              <h3 className="text-3xl font-bold text-white mt-2 leading-tight">
                Natural Looking<br />Hair Restoration
              </h3>
            </div>
          </div>

          {/* RIGHT - SERVICES LIST */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold">
                OUR EXPERT SERVICES
              </span>
              <h2 className="mt-6  text-4xl md:text-5xl font-black leading-tight">
                
                <span className="bg-gradient-to-r  from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  Scalp Solutions
                </span>
              </h2>
              <p className="mt-4 text-zinc-400 text-lg">
                From advanced transplants to non-surgical therapies — expert care for every hair concern.
              </p>
            </div>

            {/* Clickable Services */}
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <a
                  key={index}
                  href={service.link}
                  className="group flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-5 hover:border-orange-500 hover:bg-zinc-900 transition-all duration-300"
                >
                  <span className="font-medium text-lg text-white group-hover:text-orange-400 transition-colors">
                    {service.title}
                  </span>
                  <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>

            {/* <div className="pt-6">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-10 py-5 rounded-2xl font-semibold text-lg transition-all"
              >
                Book Your Consultation
                <ArrowRight className="w-5 h-5" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;  