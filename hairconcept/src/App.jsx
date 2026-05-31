import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Stats from "./components/Stats";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";

import CTABanner from "./components/CTABanner";

import Footer from "./components/Footer";
import BookingPopup from "./components/BookingPopup";
import Contact from "./pages/ContactPage";

import GalleryData from "./components/GalleryData";
import HairConceptServices from "./components/HairConceptServices";

import Faq from "./pages/faqData";
import FAQSection from "./components/FAQSection";

import AboutPage from "./pages/AboutPage";
import GalleryPage from "./pages/GalleryPage";

import HairTransplantPage from "./pages/HairTransplantPage";
import HairFallTreatmentPage from "./pages/HairFallTreatmentPage";
import BaldnessTreatmentPage from "./pages/BaldnessTreatmentPage";
import ScalpMicropigmentationPage from "./pages/ScalpMicropigmentationPage";
import PRPTreatmentPage from "./pages/PRPTreatmentPage";
import DermaRollerTreatmentPage from "./pages/DermaRollerTreatmentPage";
import SapphireFUEHairTransplantPage from "./pages/SapphireFUEHairTransplantPage";
import DandruffTreatmentPage from "./pages/DandruffTreatmentPage";
import HairlineTransplantPage from "./pages/HairlineTransplantPage";
import BeardHairTransplantPage from "./pages/BeardHairTransplantPage";
import FemaleHairTransplantPage from "./pages/FemaleHairTransplantPage";
import EyebrowTransplantPage from "./pages/EyebrowTransplantPage";
import RepairHairTransplantPage from "./pages/RepairHairTransplantPage";
import GFCHairTreatmentPage from "./pages/GFCHairTreatmentPage";
import HairMesotherapyPage from "./pages/HairMesotherapyPage";
import HairMicroneedlingPage from "./pages/HairMicroneedlingPage";
import PRPHairTreatmentPage from "./pages/PRPHairTreatmentPage";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundCancellationPolicy from "./pages/RefundCancellationPolicy";
import BlogPage from "./pages/BlogPage";
import BlogDetails from "./pages/BlogDetails";
import Signup from "./pages/Signup";
import AdminPanel from "./pages/admin/AdminPanel";
import CreateAppointment from "./pages/admin/CreateAppointment";





export default function App() {
  const [showPopup, setShowPopup] = useState(false);

  /* =========================================
     AUTO POPUP AFTER 5 SECONDS
  ========================================= */
  useEffect(() => {
    const firstTimer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(firstTimer);
  }, []);

  /* =========================================
     AUTO POPUP AGAIN AFTER 15 SECONDS
  ========================================= */
  useEffect(() => {
    const secondTimer = setTimeout(() => {
      setShowPopup(true);
    }, 15000);

    return () => clearTimeout(secondTimer);
  }, []);

  /* =========================================
     SCROLL REVEAL
  ========================================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const elements =
      document.querySelectorAll(".reveal");

    elements.forEach((el) =>
      observer.observe(el)
    );

    return () => observer.disconnect();
  }, []);

  /* =========================================
     OPEN POPUP
  ========================================= */
  const handleOpenPopup = () => {
    setShowPopup(true);
  };

  /* =========================================
     CLOSE POPUP
  ========================================= */
  const handleClosePopup = () => {
    setShowPopup(false);
  };

  /* =========================================
     HOME PAGE
  ========================================= */
  const HomePage = () => (
    <>
      <Hero onBookNow={handleOpenPopup} />

      <HairConceptServices />

      <Stats />

      {/* <Services /> */}

      <GalleryData />

      <WhyUs />

      <Testimonials />

      <FAQSection />

      {/* <Gallery /> */}

      {/* <About /> */}

      <Ticker />

      <CTABanner onBookNow={handleOpenPopup} />
    </>
  );

  /* =========================================
     COMING SOON
  ========================================= */
  const ComingSoon = () => (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-black text-white sm:text-6xl">
          Coming Soon
        </h1>

        <p className="mx-auto max-w-lg text-base text-gray-400 sm:text-lg">
          This page is under development and
          will be available soon.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a]">

      {/* NAVBAR */}
      <Navbar onBookNow={handleOpenPopup} />

      {/* ROUTES */}
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<HomePage />}
        />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* FAQ */}
        <Route
          path="/faq"
          element={<Faq />}
        />

        {/* ABOUT */}
        <Route
          path="/about"
          element={<AboutPage />}
        />

        {/* GALLERY */}
        <Route
          path="/gallery"
          element={<GalleryPage />}
        />

        {/* HAIR TRANSPLANT */}
        <Route
          path="/services/hairtransplant"
          element={<HairTransplantPage />}
        />

        {/* HAIR FALL */}
        <Route
          path="/services/hairfalltreatment"
          element={<HairFallTreatmentPage />}
        />

        {/* BALDNESS */}
        <Route
          path="/services/baldnesstreatment"
          element={<BaldnessTreatmentPage />}
        />

        {/* SCALP */}
        <Route
          path="/services/scalpmicropigmentation"
          element={
            <ScalpMicropigmentationPage />
          }
        />

        {/* PRP */}
        <Route
          path="/services/prptreatment"
          element={<PRPTreatmentPage />}
        />

        {/* DERMA */}
        <Route
          path="/services/dermarollertreatment"
          element={
            <DermaRollerTreatmentPage />
          }
        />

        {/* DANDRUFF */}
        <Route
          path="/services/dandrufftreatment"
          element={<DandruffTreatmentPage />}
        />

        {/* SAPPHIRE */}
        <Route
          path="/services/sapphirefuehairtransplant"
          element={
            <SapphireFUEHairTransplantPage />
          }
        />

        {/* HAIRLINE */}
        <Route
          path="/services/hairlinetransplant"
          element={<HairlineTransplantPage />}
        />

        {/* BEARD */}
        <Route
          path="/services/beardhairtransplant"
          element={<BeardHairTransplantPage />}
        />

        {/* FEMALE */}
        <Route
          path="/services/femalehairtransplant"
          element={
            <FemaleHairTransplantPage />
          }
        />

        {/* EYEBROW */}
        <Route
          path="/services/eyebrowtransplant"
          element={<EyebrowTransplantPage />}
        />

        {/* REPAIR */}
        <Route
          path="/services/repairhairtransplant"
          element={
            <RepairHairTransplantPage />
          }
        />

        {/* GFC */}
        <Route
          path="/services/gfchairtreatment"
          element={<GFCHairTreatmentPage />}
        />

        {/* MESOTHERAPY */}
        <Route
          path="/services/hairmesotherapy"
          element={<HairMesotherapyPage />}
        />

        {/* MICRONEEDLING */}
        <Route
          path="/services/hairmicroneedling"
          element={
            <HairMicroneedlingPage />
          }
        />

        {/* PRP HAIR */}
        <Route
          path="/services/prphairtreatment"
          element={<PRPHairTreatmentPage />}
        />

        {/* PRIVACY */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        {/* TERMS */}
        <Route
          path="/terms-and-conditions"
          element={<TermsAndConditions />}
        />

        {/* REFUND */}
        <Route
          path="/refund-cancellation-policy"
          element={
            <RefundCancellationPolicy />
          }
        />
          {/* BLOG */}
        <Route
          path="/blog"
          element={<BlogPage />}
        />
          {/* BLOG DETAILS */}
        <Route
          path="/blog/:id"
          element={<BlogDetails />}
        />  

        {/* FALLBACK */}
        <Route
          path="*"
          element={<ComingSoon />}
        />
    

       <Route
          path="/signup"
          element={<Signup />}
        />


        <Route
          path="/admin-panel"
          element={<AdminPanel />}
        />


         <Route
          path="/admin-panel/create-appointment"
          element={<CreateAppointment />}
        />


        


        

      </Routes> 
      

      {/* FOOTER */}
      <Footer />

      {/* BOOKING POPUP */}
      {/* <BookingPopup
        isOpen={showPopup}
        onClose={handleClosePopup}
      /> */}
    </div>
  );
}