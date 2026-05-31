import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "Is Hair Transplant Permanent?",
    answer:
      "Yes, hair transplant results are generally permanent because the transplanted hair follicles are resistant to hair loss.",
  },
  {
    question: "Does Hair Transplant Hurt?",
    answer:
      "The procedure is performed under local anesthesia, so patients usually experience minimal discomfort.",
  },
  {
    question: "How Long Does Recovery Take?",
    answer:
      "Most patients recover within 7 to 10 days, while complete hair growth results can take several months.",
  },
  {
    question: "What is PRP Hair Treatment?",
    answer:
      "PRP Hair Treatment uses platelet-rich plasma from your own blood to stimulate hair growth naturally.",
  },
  {
    question: "Who is Eligible for Hair Transplant?",
    answer:
      "Anyone experiencing hair thinning, baldness, or receding hairline with sufficient donor hair may be eligible.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative bg-black py-24 px-6 overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[140px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="-mt-20 text-center max-w-3xl mx-auto">
          
          <span className=" inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 text-orange-400 px-5 py-2 rounded-full text-sm font-semibold tracking-wide">
            FAQ SECTION
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black leading-tight text-orange-600 whitespace-nowrap ">
            Frequently Asked
            
              Questions
            
          </h2>

          <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
            Everything you need to know about hair transplant,
            PRP treatment, recovery, and hair restoration services.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="mt-20 max-w-5xl mx-auto space-y-5">
          
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                activeIndex === index
                  ? "border-orange-500 bg-gradient-to-br from-zinc-900 to-black shadow-2xl shadow-orange-500/10"
                  : "border-zinc-800 bg-zinc-950 hover:border-orange-500/40"
              }`}
            >
              
              {/* QUESTION */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between gap-6 px-6 md:px-8 py-6 text-left"
              >
                
                <div className="flex items-center gap-5">
                  
                  {/* ICON */}
                  <div
                    className={`min-w-[52px] h-[52px] rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30"
                        : "bg-zinc-900 border border-zinc-700"
                    }`}
                  >
                    {activeIndex === index ? (
                      <Minus className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-orange-500" />
                    )}
                  </div>

                  {/* QUESTION TEXT */}
                  <h3
                    className={`text-lg md:text-2xl font-bold transition-all duration-300 ${
                      activeIndex === index
                        ? "text-white"
                        : "text-zinc-200"
                    }`}
                  >
                    {faq.question}
                  </h3>
                </div>
              </button>

              {/* ANSWER */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  activeIndex === index
                    ? "max-h-[300px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 md:px-24 pb-8">
                  <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        {/* <div className="mt-20 text-center">
          
          <a
            href="/faq"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl shadow-orange-500/30 hover:scale-105 transition-all duration-300"
          >
            View All FAQs
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default FAQSection;