import { ArrowRight, Phone } from "lucide-react";

export default function CTABanner({ onBookNow }) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500" />

      {/* IMAGE OVERLAY */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1400')",
        }}
      />

      {/* GLOW EFFECTS */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-black/20 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* LABEL */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm font-medium mb-6">
          Trusted by 10,000+ Patients
        </div>

        {/* HEADING */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
          Ready to Transform
          <br />

          <span className="text-white/90">
            Your Appearance?
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="text-white/80 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Join thousands of patients who reclaimed their confidence
          through advanced hair and skin treatments. Book your free
          consultation today and speak directly with our specialists.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          {/* BOOK BUTTON */}
          <button
            onClick={onBookNow}
            className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-orange-600 font-bold px-8 sm:px-10 py-4 rounded-2xl shadow-2xl hover:scale-105 hover:shadow-white/20 transition-all duration-300 text-sm sm:text-base"
          >
            Book Free Consultation

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          {/* CALL BUTTON */}
          <a
            href="tel:+91 8144898089"
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
          >
            <Phone className="w-5 h-5" />

            Call Us Now
          </a>
        </div>

        {/* TRUST ROW */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-white/80 text-xs sm:text-sm">

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white" />
            FDA Approved Technology
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white" />
            Certified Specialists
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white" />
            98% Success Rate
          </div>
        </div>
      </div>
    </section>
  );
}