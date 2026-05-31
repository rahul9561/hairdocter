import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Thompson",
    role: "Hair Transplant Patient",
    image:
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 5,
    text:
      "After years of thinning hair, I finally took the step. The Sapphire FUE procedure was seamless and the results after 8 months are unbelievable. My confidence is through the roof!",
  },
  {
    name: "Sarah Mitchell",
    role: "Hydrafacial & PRP Patient",
    image:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 5,
    text:
      "The team at Hair Concept truly understands skincare. My Hydrafacial sessions combined with PRP have given me the clearest, most radiant skin I've had in my 30s.",
  },
  {
    name: "David Chen",
    role: "Beard Transplant Patient",
    image:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 5,
    text:
      "I always wanted a full beard but genetics had other plans. The beard transplant gave me exactly the look I dreamed of. Professional, painless, and permanent.",
  },
  {
    name: "Priya Sharma",
    role: "Laser & Anti-Aging Patient",
    image:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 5,
    text:
      "The anti-aging combination treatment recommended by the clinic was a game-changer. Thread lifts and laser resurfacing together knocked years off my appearance.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] py-16 sm:py-20 lg:py-24">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADER */}
        <div className="text-center mb-12 -mt-15 sm:mb-16">

          <div className=" inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
            <Star className="w-4 h-4 fill-current" />
            Patient Stories
          </div>

          <h2 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            What Our
            <span className="text-orange-500"> Patients Say</span>
          </h2>

          <p className="mt-5 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Real stories from real people whose lives were transformed
            through our advanced hair and skin treatments.
          </p>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative bg-[#111111] border border-[#1f1f1f] rounded-3xl p-6 sm:p-7 flex flex-col hover:border-orange-500/30 hover:bg-[#151515] transition-all duration-300 hover:-translate-y-2"
            >

              {/* QUOTE ICON */}
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-5">
                <Quote className="w-5 h-5 text-orange-500" />
              </div>

              {/* TEXT */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1">
                "{t.text}"
              </p>

              {/* STARS */}
              <div className="flex items-center gap-1 mt-6 mb-5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-orange-500 fill-current"
                  />
                ))}
              </div>

              {/* USER */}
              <div className="flex items-center gap-3 pt-5 border-t border-[#1f1f1f]">

                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/30"
                />

                <div>
                  <h4 className="text-white font-semibold text-sm sm:text-base">
                    {t.name}
                  </h4>

                  <p className="text-gray-500 text-xs sm:text-sm">
                    {t.role}
                  </p>
                </div>
              </div>

              {/* HOVER GLOW */}
              <div className="absolute inset-0 rounded-3xl bg-orange-500/0 group-hover:bg-orange-500/[0.03] transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}