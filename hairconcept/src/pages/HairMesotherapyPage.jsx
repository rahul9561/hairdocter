import React from "react";
import { Phone, CheckCircle } from "lucide-react";

const HairMesotherapyPage = () => {
  return (
    <div className="bg-black text-white">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-sm font-semibold mb-6">
              NON-SURGICAL HAIR REVIVAL
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Hair<br />Mesotherapy
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              Advanced non-surgical treatment that delivers essential vitamins, minerals, amino acids, and growth factors directly into the scalp to stop hair loss and promote regrowth.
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

      {/* ==================== WHAT IS HAIR MESOTHERAPY ==================== */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">What is Hair Mesotherapy?</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Hair Mesotherapy is a minimally invasive treatment where a customized cocktail of vitamins, minerals, antioxidants, and growth factors is injected directly into the scalp using fine needles. It nourishes hair follicles, improves blood circulation, and stimulates natural hair growth without surgery.
            </p>

            <div className="mt-10 space-y-6">
              {[
                "Targets Hair Loss at Root Level",
                "Improves Scalp Health",
                "No Downtime",
                "Suitable for Men & Women"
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
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
              alt="Hair Mesotherapy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Benefits of Hair Mesotherapy</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Reduces Hair Fall", 
                desc: "Strengthens hair roots and minimizes excessive shedding" 
              },
              { 
                title: "Promotes Hair Growth", 
                desc: "Stimulates dormant follicles for new hair growth" 
              },
              { 
                title: "Improves Hair Quality", 
                desc: "Makes hair thicker, stronger, and shinier" 
              },
            ].map((benefit, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition-all">
                <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-zinc-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCEDURE STEPS ==================== */}
      <section id="procedure" className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Hair Mesotherapy Procedure</h2>
            <p className="text-zinc-400 mt-3">Quick • Painless • 30-45 Minutes Session</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { no: "01", title: "Scalp Analysis", desc: "Assessment of hair and scalp condition" },
              { no: "02", title: "Custom Cocktail", desc: "Personalized mixture of nutrients prepared" },
              { no: "03", title: "Micro Injections", desc: "Vitamins injected directly into scalp" },
              { no: "04", title: "After Care", desc: "Post-treatment instructions given" },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl font-black text-orange-500/20">{step.no}</div>
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-zinc-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== AFTER CARE & FINAL CTA ==================== */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-[40px] p-16">
          <h2 className="text-4xl md:text-5xl font-black">After Treatment Care</h2>
          
          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> Avoid washing hair for 12-24 hours</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> No heavy exercise or sweating for 48 hours</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> Mild redness may appear (temporary)</li>
            </ul>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> 6-8 sessions recommended</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> Results visible after 4-6 sessions</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-orange-500 mt-1" /> Can be combined with PRP/GFC</li>
            </ul>
          </div>

          <div className="mt-14">
            <a
              href="tel:8144898089"
              className="bg-orange-500 hover:bg-orange-600 px-12 py-5 rounded-2xl font-semibold text-xl inline-flex items-center gap-3 transition-all"
            >
              <Phone className="w-6 h-6" /> Start Hair Mesotherapy
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HairMesotherapyPage;