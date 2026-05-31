import { Image, ArrowRight } from "lucide-react";

import before1 from "../assets/before1.png";
import after1 from "../assets/after1.png";
import before2 from "../assets/before2.png";
import after2 from "../assets/after2.png";

const images = [
  {
    src: before1,
    label: "Hair Transplant Before",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: after1,
    label: "Hair Transplant After",
    span: "",
  },
  {
    src: before2,
    label: "Hair Fall Before",
    span: "",
  },
  {
    src: after2,
    label: "Hair Fall After",
    span: "",
  },
  {
    src: before1,
    label: "Before Treatment",
    span: "",
  },
  {
    src: after1,
    label: "After Treatment",
    span: "",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
              <Image className="w-4 h-4" />
              Results Gallery
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mt-6">
              Real Results,
              <br />

              <span className="text-orange-500">
                Real Confidence
              </span>
            </h2>
          </div>

          {/* BUTTON */}
          <a
            href="#gallery"
            className="group flex items-center gap-2 text-orange-500 font-semibold text-sm sm:text-base hover:gap-3 transition-all duration-300 self-start sm:self-auto"
          >
            View Full Gallery

            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 lg:h-[650px]">

          {images.map((img, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl border border-[#1f1f1f] bg-[#111111] cursor-pointer ${img.span}`}
            >

              {/* IMAGE */}
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-[260px] sm:h-[320px] lg:h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />

              {/* LABEL */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">

                <span className="bg-orange-500/80 backdrop-blur-md text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl">
                  {img.label}
                </span>

                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}