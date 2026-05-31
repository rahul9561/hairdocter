import React, { useState } from "react";
import { Search, X } from "lucide-react";

import before1 from "../assets/before1.png";
import after1 from "../assets/after1.png";
import before2 from "../assets/before2.png";
import after2 from "../assets/after2.png";
import before3 from "../assets/before3.png";
import after3 from "../assets/after3.png";
import before4 from "../assets/before4.png";
import after4 from "../assets/after4.png";
import before5 from "../assets/before5.png";
import after5 from "../assets/after5.png";
import before6 from "../assets/before6.png";
import after6 from "../assets/after6.png";
import before7 from "../assets/before7.png";
import after7 from "../assets/after7.png";
import before8 from "../assets/before8.png";
import after8 from "../assets/after8.png";
import before9 from "../assets/before9.png";
import after9 from "../assets/after9.png";

const categories = [
  "Hairline Transplant",
  "Beard Hair Transplant",
  "GFC Hair Treatment",
  "FUE Hair Transplant",
  "PRP Hair Treatment",
  "Female Hair Treatment",
  "Hair Microneedling",
];

const galleryData = [
  /* ================= HAIRLINE TRANSPLANT ================= */
  {
    category: "Hairline Transplant",
    title: "Hairline Transplant Patient 1",
    before: before1,
    after: after1,
  },
  {
    category: "Hairline Transplant",
    title: "Hairline Transplant Patient 2",
    before: before2,
    after: after2,
  },
  {
    category: "Hairline Transplant",
    title: "Hairline Transplant Patient 3",
    before: before3,
    after: after3,
  },

  /* ================= BEARD HAIR TRANSPLANT ================= */
  // {
  //   category: "Beard Hair Transplant",
  //   title: "Beard Hair Transplant Patient 1",
  //   before: before4,
  //   after: after4,
  // },
  // {
  //   category: "Beard Hair Transplant",
  //   title: "Beard Hair Transplant Patient 2",
  //   before: before5,
  //   after: after5,
  // },

  /* ================= GFC HAIR TREATMENT ================= */
  {
    category: "GFC Hair Treatment",
    title: "GFC Hair Treatment Result 1",
    before: before6,
    after: after6,
  },
  {
    category: "GFC Hair Treatment",
    title: "GFC Hair Treatment Result 2",
    before: before7,
    after: after7,
  },
  {
    category: "GFC Hair Treatment",
    title: "GFC Hair Treatment Result 3",
    before: before8,
    after: after8,
  },

  /* ================= FUE HAIR TRANSPLANT ================= */
  {
    category: "FUE Hair Transplant",
    title: "FUE Hair Transplant Result 1",
    before: before1,
    after: after1,
  },
  {
    category: "FUE Hair Transplant",
    title: "FUE Hair Transplant Result 2",
    before: before2,
    after: after2,
  },
  {
    category: "FUE Hair Transplant",
    title: "FUE Hair Transplant Result 3",
    before: before3,
    after: after3,
  },
  {
    category: "FUE Hair Transplant",
    title: "FUE Hair Transplant Result 4",
    before: before4,
    after: after4,
  },

  /* ================= PRP HAIR TREATMENT ================= */
  {
    category: "PRP Hair Treatment",
    title: "PRP Treatment Result 1",
    before: before5,
    after: after5,
  },
  {
    category: "PRP Hair Treatment",
    title: "PRP Treatment Result 2",
    before: before6,
    after: after6,
  },

  /* ================= FEMALE HAIR TREATMENT ================= */
  // {
  //   category: "Female Hair Treatment",
  //   title: "Female Hair Treatment Result 1",
  //   before: before7,
  //   after: after7,
  // },
  // {
  //   category: "Female Hair Treatment",
  //   title: "Female Hair Treatment Result 2",
  //   before: before8,
  //   after: after8,
  // },
  // {
  //   category: "Female Hair Treatment",
  //   title: "Female Hair Treatment Result 3",
  //   before: before9,
  //   after: after9,
  // },

  /* ================= HAIR MICRONEEDLING ================= */
  {
    category: "Hair Microneedling",
    title: "Hair Microneedling Result 1",
    before: before1,
    after: after1,
  },
  {
    category: "Hair Microneedling",
    title: "Hair Microneedling Result 2",
    before: before2,
    after: after2,
  },
  {
    category: "Hair Microneedling",
    title: "Hair Microneedling Result 3",
    before: before3,
    after: after3,
  },
  {
    category: "Hair Microneedling",
    title: "Hair Microneedling Result 4",
    before: before4,
    after: after4,
  },
];

const BeforeAfterSection = () => {
  const [activeCategory, setActiveCategory] =
    useState(categories[0]);

  const [zoomImage, setZoomImage] = useState(null);

  const filteredData = galleryData.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section className="relative overflow-hidden bg-[#111111] py-16 sm:py-20 lg:py-24 text-white">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADING */}
        <div className="mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400">
            Real Transformations
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Before & After Results
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 text-gray-300">
            Experience exceptional hair transformations with
            advanced treatments, expert care, and natural-looking
            results.
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 sm:gap-4">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`rounded-2xl px-4 sm:px-6 py-3 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg shadow-orange-500/30 scale-105"
                  : "border border-gray-700 bg-[#1c1c1c] text-gray-300 hover:border-orange-500 hover:text-white hover:bg-[#222]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GALLERY */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

          {filteredData.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl border border-gray-800 bg-[#1a1a1a] shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/50"
            >

              {/* IMAGE GRID */}
              <div className="grid grid-cols-2">

                {/* BEFORE */}
                <div className="relative overflow-hidden">

                  <img
                    src={item.before}
                    alt="Before"
                    className="h-[260px] sm:h-[320px] md:h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-3 top-3 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wide text-white">
                    BEFORE
                  </div>

                  <button
                    onClick={() => setZoomImage(item.before)}
                    className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-orange-500"
                  >
                    <Search size={16} />
                    Zoom
                  </button>
                </div>

                {/* AFTER */}
                <div className="relative overflow-hidden">

                  <img
                    src={item.after}
                    alt="After"
                    className="h-[260px] sm:h-[320px] md:h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wide text-white shadow-lg shadow-orange-500/30">
                    AFTER
                  </div>

                  <button
                    onClick={() => setZoomImage(item.after)}
                    className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-orange-500"
                  >
                    <Search size={16} />
                    Zoom
                  </button>
                </div>
              </div>

              {/* CONTENT */}
              <div className="border-t border-gray-800 p-5 sm:p-6 text-center">

                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Natural-looking transformation with advanced
                  treatment and expert care.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ZOOM MODAL */}
      {zoomImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md">

          <button
            onClick={() => setZoomImage(null)}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-orange-500"
          >
            <X size={22} />
          </button>

          <img
            src={zoomImage}
            alt="Zoom"
            className="max-h-[90vh] max-w-[95vw] rounded-3xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default BeforeAfterSection;