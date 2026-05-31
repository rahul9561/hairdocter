import React from "react";
import doctor from "../assets/doctor1.jpeg";
import {
  X,
  Calendar,
  Phone,
  User,
  Sparkles,
  Target,
  Eye,
} from "lucide-react";

export default function DoctorAboutFullPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* --- SECTION 1: HERO BANNER BACKGROUND WAVE (No Portrait Inside Banner) --- */}
      <div className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 pt-16 pb-24 md:pt-24 md:pb-36 text-center text-white overflow-hidden">
        {/* Subtle geometric dot grid matrix overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 space-y-2 max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">About</h1>
          <p className="text-xs md:text-sm font-medium tracking-wider text-orange-100 opacity-90">
            Home <span className="mx-1">/</span> About
          </p>
          <p className="text-xs md:text-sm text-orange-100 max-w-xl mx-auto pt-2 line-clamp-2 md:line-clamp-none">
            Fellow of the American College of Cosmetic Surgeons (Florida, USA) with over 12 years of excellence in advanced hair restoration, trichology, and patient-centered cosmetology treatments.
          </p>
        </div>

        {/* Precise SVG Wave Bottom Divider Vector matching reference screenshot style */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="relative block w-full h-[40px] md:h-[70px] fill-white"
          >
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,3,57.05,11.33,83.33,21.92,143.15,46,204,54.67,262,56.44Z"></path>
          </svg>
        </div>
      </div>

      {/* --- SECTION 2: MAIN SPLIT CONTENT GRID CONTAINER --- */}
      <div className="max-w-6xl mx-auto px-4 pb-12 -mt-10 md:-mt-16 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* ================= LEFT SIDEBAR PANEL ================= */}
          <div className="w-full lg:w-1/3 flex flex-col items-center text-center lg:sticky lg:top-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            
            {/* Circular Frame Wrapped with Stylized Abstract Accents */}
            <div className="relative p-2 rounded-full border-2 border-dashed border-orange-500/40 mb-4">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-inner bg-slate-50">
                <img 
                  src={doctor} 
                  alt="Dr. Swaroop Ranjan Pani" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute top-2 right-2 w-4 h-4 bg-orange-500 rounded-full opacity-75"></div>
              <div className="absolute bottom-4 left-2 w-3 h-3 bg-slate-400 rounded-full opacity-60"></div>
            </div>

            {/* Core Identification Text Stack */}
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Dr. Swaroop Ranjan Pani
            </h2>
            
            <p className="text-xs font-bold text-orange-600 uppercase tracking-wider mt-1">
              Senior Hair Cosmetologist & Clinical Director
            </p>
            
            <p className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5 max-w-xs">
              Fellow of the American College of Cosmetic Surgeons (Florida, USA)
            </p>

            {/* --- STATS GRID COUNTERS --- */}
            <div className="grid grid-cols-3 gap-2 w-full my-5 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-center">
                <div className="text-lg md:text-xl font-black text-orange-600">12+</div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">Years Exp</div>
              </div>
              <div className="text-center border-x border-slate-200">
                <div className="text-lg md:text-xl font-black text-orange-600">2</div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">Branches</div>
              </div>
              <div className="text-center">
                <div className="text-lg md:text-xl font-black text-orange-600">1000+</div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">Patients</div>
              </div>
            </div>

            {/* Demographics & Metadata Block */}
            <div className="w-full border-t border-slate-100 pt-4 text-left">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Personal Details</p>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex justify-between border-b border-slate-50 pb-1">
                  <span className="text-slate-400">Date of Birth:</span> 
                  <span className="font-bold text-slate-800">February 3, 1989</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-1">
                  <span className="text-slate-400">Age:</span> 
                  <span className="font-bold text-slate-800">37 years</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-1">
                  <span className="text-slate-400">Location:</span> 
                  <span className="font-bold text-slate-800">Sambalpur, Odisha, India</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-1">
                  <span className="text-slate-400">Marital Status:</span> 
                  <span className="font-bold text-slate-800">Married</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Languages:</span> 
                  <span className="font-bold text-slate-800">English, Hindi, Odia</span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT MAIN PROFILE CONTENT AREA ================= */}
          <div className="w-full lg:w-2/3 space-y-8 bg-white p-2 md:p-6">
            
            {/* About Profile Summary */}
            <div className="space-y-3">
              <h3 className="text-sm md:text-lg font-black uppercase tracking-wider text-slate-900">
                About Doctor
              </h3>
              <p className="text-xs md:text-base text-slate-600 leading-relaxed text-justify">
                Dedicated Healthcare Professional, Dentist, and Entrepreneur with extensive expertise in hair restoration and cosmetology. Currently serving as the Proprietor of Hair Concepts, specializing in advanced hair and dental treatments with a strong commitment to patient-centric care and modern clinical excellence.
              </p>
              <p className="text-xs md:text-sm font-medium text-slate-500 italic bg-orange-50 border-l-2 border-orange-500 p-2.5 rounded-r">
                "Distinguished Hair Cosmetologist with 12 years of clinical excellence in diagnosing and treating complex hair and scalp disorders. Specialized in surgical and non-surgical hair restoration procedures, regenerative therapies, and advanced trichological diagnosis."
              </p>
            </div>

            <hr className="border-slate-100" />

            {/* Education & Qualifications Track */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm md:text-lg font-black uppercase tracking-wider text-slate-900">
                  Education & Credentials
                </h3>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600/60"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600/40"></span>
                  <span className="w-10 h-[3px] bg-orange-600 rounded-full"></span>
                </div>
              </div>

              <div className="space-y-4 pt-2 text-xs md:text-sm">
                <div className="border-b border-slate-50 pb-3">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-900 text-xs md:text-base">
                      Consultant Senior Hair Cosmetologist
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Specialized expertise in advanced hair restoration, trichology, scalp diagnostics, and regenerative hair therapies.
                  </p>
                </div>

                <div className="border-b border-slate-50 pb-3">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-900 text-xs md:text-base">
                      Fellow – American College of Cosmetic Surgeons
                    </h4>
                    <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded">Florida, USA</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Accredited fellowship from the American College of Cosmetic Surgeons pipeline; primary focus on complex aesthetics.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-xs md:text-base">
                    Doctor of Dental Surgery (DDS) / Bachelor of Dental Surgery (BDS)
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Strong medical and surgical foundation supporting advanced cosmetology, maxillo-facial insights, and clinical operations. Ongoing advanced training in trichology and hair restoration.
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Professional Experience Timeline */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm md:text-lg font-black uppercase tracking-wider text-slate-900">
                  Professional Experience
                </h3>
                <p className="text-xs text-slate-400">Extensive expertise in hair restoration, clinic management, and healthcare entrepreneurship.</p>
              </div>
              
              <div className="space-y-6">
                {/* Venture 1 */}
                <div className="border-l-2 border-orange-500 pl-4 space-y-2 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-xs md:text-base font-extrabold text-slate-900">Proprietor & Lead Cosmetologist</h4>
                      <p className="text-xs font-bold text-orange-600 uppercase tracking-wide">Hair Concepts</p>
                    </div>
                    <span className="text-[10px] font-bold bg-orange-600 text-white px-2 py-1 rounded shrink-0 w-fit uppercase tracking-wider">
                      2014 - Present
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-slate-500 -mt-1">Locations: Sambalpur and Jharsuguda, Odisha</p>
                  <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1 pt-1">
                    <li>Founded and expanded multi-location hair restoration clinics in Sambalpur and Jharsuguda.</li>
                    <li>Successfully treated thousands of patients using evidence-based cosmetology protocols.</li>
                    <li><span className="font-semibold text-slate-800">Advanced Procedures:</span> Expert in FUE Hair Transplant, PRP Therapy, GFC Treatments, and Mesotherapy.</li>
                    <li>Implements digital patient communication workflows and modern data-driven clinic management tools.</li>
                  </ul>
                </div>

                {/* WORK EXPERIENCE ENTRY 2012 - 2014 */}
                <div className="border-l-2 border-slate-300 hover:border-orange-500 pl-4 space-y-2 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-xs md:text-base font-extrabold text-slate-900">Consultant Cosmetologist</h4>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Early Clinical Practice</p>
                    </div>
                    <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded shrink-0 w-fit">
                      2012 – 2014
                    </span>
                  </div>
                  <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                    <li>Provided specialized consultations and customized medical treatment planning for complex hair and scalp disorders.</li>
                    <li>Established operational framework and clinical presentation methodologies foundational to clinic expansion.</li>
                  </ul>
                </div>

                {/* Venture 3 */}
                <div className="border-l-2 border-slate-200 hover:border-orange-500 pl-4 space-y-2 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-xs md:text-base font-extrabold text-slate-900">Managing Director</h4>
                      <p className="text-xs font-bold text-orange-600 uppercase tracking-wide">Pharmaceutical Enterprise</p>
                    </div>
                    <span className="text-[10px] font-semibold bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-200 shrink-0 w-fit">
                      Sunarimunda, Jharsuguda
                    </span>
                  </div>
                  <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                    <li>Oversees retail pharmaceutical operations, store logistics, inventory pipelines, and strict regulatory compliance.</li>
                    <li>Ensures continuous, uninterrupted availability of essential pharmaceutical medical supplies.</li>
                    <li>Manages core business operations, rigorous financial planning, regulatory compliance, and staff coordination.</li>
                    <li>Integrates modern healthcare retail configurations for operational workflow excellence.</li>
                  </ul>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Expanded Clinical Expertise Block */}
            <div className="space-y-4">
              <h3 className="text-sm md:text-lg font-black uppercase tracking-wider text-slate-900">
                Clinical Expertise & Competencies
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">1</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">FUE Hair Restoration</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Surgical precision in advanced Follicular Unit Extraction techniques and procedures.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">2</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">PRP & GFC Therapy</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Platelet-Rich Plasma and Growth Factor Concentrate regenerative cell treatments.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">3</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Trichoscopy Diagnostics</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Microscopic hair loss evaluation, specialized scalp pharmacology, and mapping diagnostics.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">4</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Hair Loss Management</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Comprehensive tactical diagnosis and evidence-based non-surgical therapy tracking layouts.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">5</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Mesotherapy</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Intradermal micro-injections utilizing targeted therapeutic nutrition layouts.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">6</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Scalp Treatments</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Clinical mitigation configurations managing stubborn physiological scalp disorders.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">7</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Digital Clinic Management</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Deployment of tracking databases, digital workflows, and modern marketing reach.</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-md bg-orange-600 text-white font-bold text-[10px] shrink-0 mt-0.5">8</span>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-900">Aesthetic Clinical Design</h5>
                    <p className="text-slate-500 text-[11px] mt-0.5">Minimalist, efficient medical spaces utilizing clean lines and advanced ergonomics.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Design & Style Focus Premium Footer Dashboard */}
            <div className="p-5 bg-slate-900 text-slate-200 rounded-xl space-y-3 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-2xl"></div>
              
              <h4 className="text-xs font-bold text-orange-500 uppercase tracking-widest">
                Professional Philosophy & Strategy
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Maintains a dedicated approach toward modern minimalist medical environments. Cultivates streamlined operational frameworks utilizing premium functional design configurations alongside systematic personal financial structures, equity configurations, and real estate allocations.
              </p>
              <p className="text-[11px] text-slate-400 border-t border-slate-800 pt-2.5">
                <span className="font-semibold text-slate-300">CV Statement:</span> Senior Hair Cosmetologist & Clinical Director with international fellowship recognition and over 12 years of clinical excellence.
              </p>
            </div>

          </div>
        </div>
      </div>
      <div className="w-full bg-slate-50 text-slate-800 py-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
            
            {/* Our Mission Card */}
            <div className="bg-white p-8 border border-slate-200/60 shadow-sm relative group hover:border-orange-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-lg mb-6 font-black text-xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                <Target className="w-7 h-7 text-orange-600 group-hover:text-white transition-all duration-300" />
              </div>
              <h4 className="text-lg font-black tracking-wider uppercase text-slate-900 mb-3">
                Our Mission
              </h4>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed text-justify">
                To deliver world-class, evidence-based hair restoration and cosmetic solutions tailored to individual clinical requirements. We commit to blending advanced medical technology with artistic precision, ensuring every patient regains confidence through safe, sustainable, and outstanding procedural outcomes.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="bg-white p-8 border border-slate-200/60 shadow-sm relative group hover:border-orange-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-lg mb-6 font-black text-xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                <Eye className="w-7 h-7 text-orange-600 group-hover:text-white transition-all duration-300" />
              </div>
              <h4 className="text-lg font-black tracking-wider uppercase text-slate-900 mb-3">
                Our Vision
              </h4>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed text-justify">
                To stand as a benchmark of modern clinical excellence and patient-focused healthcare across the region. We envision transforming the aesthetics ecosystem by persistently integrating next-generation trichological insights, robust digital workflows, and expanding premium-tier clinic environments.
              </p>
            </div>

            {/* Core Values Card */}
            <div className="bg-white p-8 border border-slate-200/60 shadow-sm relative group hover:border-orange-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-lg mb-6 font-black text-xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                ★
              </div>
              <h4 className="text-lg font-black tracking-wider uppercase text-slate-900 mb-3">
                Core Values
              </h4>
              <ul className="text-xs md:text-sm text-slate-600 space-y-2.5">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span><strong className="text-slate-900">Clinical Integrity:</strong> Prioritizing precise diagnostics, medical ethics, and honest treatment paths over transactions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span><strong className="text-slate-900">Patient Centricity:</strong> Designing accessible digital workflows, compassionate monitoring, and safe environments.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span><strong className="text-slate-900">Continuous Mastery:</strong> Constantly updating practices through international fellowships and research to maintain therapeutic leadership.</span>
                </li>
              </ul>
            </div>

          </div>
          
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ==================== STRETCHED VISUAL BLUE BLOCK ========================= */}
      {/* ========================================================================= */}
      <div className="w-full bg-orange-500 text-white py-16 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          
          <div className="text-center space-y-2">
            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-blue-200/80">
              Why do people choose
            </p>
            <h3 className="text-2xl md:text-4xl font-serif tracking-wide text-white">
              Dr. Swaroop Ranjan Pani
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 lg:gap-8">
            
            <div className="relative group pt-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-white text-slate-900 font-serif text-xs md:text-sm px-5 py-2.5 border border-slate-100 shadow-md text-center whitespace-nowrap tracking-wide">
                Extensive Experience
              </div>
              <div className="rounded-none overflow-hidden aspect-[4/3] border-[8px] border-white/10 shadow-xl bg-slate-900/40">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" 
                  alt="Extensive Experience" 
                  className="w-full h-full object-cover  group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 scale-100 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="relative group pt-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-white text-slate-900 font-serif text-xs md:text-xs px-4 py-2.5 border border-slate-100 shadow-md text-center w-[85%] leading-tight tracking-wide">
                Personalized Hair Treatments
              </div>
              <div className="rounded-none overflow-hidden aspect-[4/3] border-[8px] border-white/10 shadow-xl bg-slate-900/40">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" 
                  alt="Patient Education" 
                  className="w-full h-full object-cover  group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 scale-100 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="relative group pt-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-white text-slate-900 font-serif text-xs md:text-sm px-5 py-2.5 border border-slate-100 shadow-md text-center whitespace-nowrap tracking-wide">
                Positive Patient Reviews
              </div>
              <div className="rounded-none overflow-hidden aspect-[4/3] border-[8px] border-white/10 shadow-xl bg-slate-900/40">
                <img 
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80" 
                  alt="Positive Reviews" 
                  className="w-full h-full object-cover  group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 scale-100 group-hover:scale-105"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      
      

    </div>
  );
}