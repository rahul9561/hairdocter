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



const galleryImages = [
  {
    id: 1,
    title: "Hair Transplant Result 1",
    before:
      before1,
    after:
      after1,
  },
  {
    id: 2,
    title: "Hairline Restoration",
    before:
      before2,
    after:
      after2,
  },
  {
    id: 3,
    title: "GFC Hair Transplant",
    before:
      before3,
    after:
      after3,
  },
  {
    id: 4,
    title: "PRP Hair Treatment",
    before:
      before4,
    after:
      after4,
  },
  {
    id: 5,
    title: "Baldness Treatment",
    before:
      before5,
    after:
      after5,
  },
  {
    id: 6,
    title: "Scalp Micro-pigmentation",
    before:
      before6,
    after:
      after6,
  },
];

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        
        {/* ORANGE GLOW */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[140px]"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[160px]"></div>

        <div className="relative max-w-6xl mx-auto text-center">
          
          <span className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 text-orange-400 px-5 py-2 rounded-full text-sm font-semibold tracking-wide">
            HAIR TRANSPLANT GALLERY
          </span>

          <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">
            Before & After
            <span className="block bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              Hair Transformation
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-zinc-400 max-w-4xl mx-auto leading-relaxed">
            Explore real hair transplant transformations from our patients.
            Witness natural hairline restoration, density improvement,
            beard transplant results, and confidence-changing outcomes.
          </p>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="px-6 pb-28">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            
            {galleryImages.map((item) => (
              <div
                key={item.id}
                className="group bg-zinc-950 border border-zinc-800 rounded-[32px] overflow-hidden hover:border-orange-500/40 transition-all duration-500"
              >
                
                {/* IMAGES */}
                <div className="grid grid-cols-2 relative">
                  
                  {/* BEFORE */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.before}
                      alt="Before"
                      className="h-[340px] w-full object-cover group-hover:scale-105 transition-all duration-700"
                    />

                    <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-sm font-semibold px-4 py-2 rounded-full border border-zinc-700">
                      Before
                    </div>
                  </div>

                  {/* AFTER */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.after}
                      alt="After"
                      className="h-[340px] w-full object-cover group-hover:scale-105 transition-all duration-700"
                    />

                    <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
                      After
                    </div>
                  </div>

                  {/* ZOOM BUTTON */}
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40"
                  >
                    <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center shadow-2xl shadow-orange-500/40">
                      <Search className="w-7 h-7 text-white" />
                    </div>
                  </button>
                </div>

                {/* CONTENT */}
                <div className="p-8">
                  
                  <h3 className="text-2xl font-black">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    Natural-looking transformation achieved with advanced
                    hair restoration procedures and expert care.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6">
          
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-14 h-14 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center hover:bg-orange-500 transition-all duration-300"
          >
            <X className="w-7 h-7 text-white" />
          </button>

          <div className="max-w-6xl w-full">
            
            <h2 className="text-4xl font-black text-center mb-12">
              {selectedImage.title}
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              
              {/* BEFORE */}
              <div className="relative">
                <img
                  src={selectedImage.before}
                  alt="Before"
                  className="w-full h-[650px] object-cover rounded-[32px]"
                />

                <div className="absolute top-5 left-5 bg-black/80 text-white px-5 py-2 rounded-full font-semibold">
                  Before
                </div>
              </div>

              {/* AFTER */}
              <div className="relative">
                <img
                  src={selectedImage.after}
                  alt="After"
                  className="w-full h-[650px] object-cover rounded-[32px]"
                />

                <div className="absolute top-5 right-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full font-semibold">
                  After
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;