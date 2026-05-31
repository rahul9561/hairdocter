import React, { useState } from "react";
import { Plus, Minus, Phone } from "lucide-react";

const faqs = [
  {
    question: "Is Hair Transplant Permanent?",
    answer:
      "Yes, hair transplant results are generally permanent because the transplanted follicles are resistant to hair loss.",
  },
  {
    question: "Does Hair Transplant Hurt?",
    answer:
      "The procedure is performed under local anesthesia, so patients experience very minimal discomfort.",
  },
  {
    question: "How Long Does It Take to See Results?",
    answer:
      "Initial growth begins within 3 to 4 months, while complete results are usually visible within 8 to 12 months.",
  },
  {
    question: "Who is a Good Candidate for Hair Transplant?",
    answer:
      "Anyone experiencing hair thinning, receding hairline, or baldness with healthy donor hair can be a suitable candidate.",
  },
  {
    question: "What is PRP Hair Treatment?",
    answer:
      "PRP Hair Treatment uses platelet-rich plasma from your own blood to stimulate hair growth naturally.",
  },
  {
    question: "How Many PRP Sessions Are Required?",
    answer:
      "Generally, 3 to 6 sessions are recommended depending on hair condition and hair loss severity.",
  },
  {
    question: "What is Scalp Micro-pigmentation?",
    answer:
      "Scalp Micro-pigmentation is a non-surgical cosmetic treatment that creates the appearance of fuller hair.",
  },
  {
    question: "How Long is the Recovery Time?",
    answer:
      "Most patients recover within 7 to 10 days after the hair transplant procedure.",
  },
];

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 pt-36 pb-28 px-6 overflow-hidden">
        
        {/* BG EFFECTS */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>

        {/* SMALL DOTS */}
        <div className="absolute top-20 left-20 grid grid-cols-4 gap-3 opacity-20">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-white rounded-full"
            />
          ))}
        </div>

        <div className="absolute bottom-20 right-20 grid grid-cols-4 gap-3 opacity-20">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-white rounded-full"
            />
          ))}
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Frequently Asked Questions
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
            Find answers to the most important questions about our
            hair transplant treatments, procedures, and services.
          </p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative px-6 py-24">
        <div className="max-w-5xl mx-auto">
          
          {/* TITLE */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-black text-orange-600">
              Important Questions
            </h2>

            <p className="mt-4 text-zinc-500 text-lg">
              Everything you need to know before starting your treatment.
            </p>
          </div>

          {/* FAQ LIST */}
          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-zinc-200 rounded-3xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                
                {/* QUESTION */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-5 px-6 md:px-8 py-6 text-left"
                >
                  <div className="flex items-center gap-5">
                    
                    {/* ICON */}
                    <div className="min-w-[46px] h-[46px] rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                      {activeIndex === index ? (
                        <Minus className="w-5 h-5 text-white" />
                      ) : (
                        <Plus className="w-5 h-5 text-white" />
                      )}
                    </div>

                    {/* QUESTION TEXT */}
                    <h3 className="text-lg md:text-3xl font-bold text-zinc-900 leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                </button>

                {/* ANSWER */}
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    activeIndex === index
                      ? "max-h-[400px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-8 md:px-20 pb-8">
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20">
            <div className="bg-gradient-to-r from-black to-zinc-900 rounded-[40px] p-10 md:p-16 text-center relative overflow-hidden">
              
              <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/10 rounded-full blur-[120px]"></div>

              <div className="relative">
                <h2 className="text-4xl md:text-5xl font-black text-white">
                  Still Have Questions?
                </h2>

                <p className="mt-6 text-zinc-400 text-lg max-w-2xl mx-auto">
                  Our experts are here to guide you with the best
                  hair restoration solutions and consultation.
                </p>

                <div className="mt-10 flex flex-wrap justify-center gap-5">
                  
                  <a
                    href="tel:8144898089"
                    className="flex items-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl shadow-orange-500/30 hover:scale-105 transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>

                  <a
                    href="/contact"
                    className="border border-zinc-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:border-orange-500 hover:text-orange-400 transition-all duration-300"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default FAQPage;