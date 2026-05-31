import { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  X,
  Calendar,
  Phone,
  User,
  Sparkles,
} from "lucide-react";

import bookpop from "../assets/bookpop.png";
import bookingpop from "../assets/bookingpop1.png";

const services = [
  "Hairline Transplant",
  "Dandruff Treatment",
  "GFC Hair Treatment",
  "FUE Hair Transplant",
  "Platelet-Rich Plasma(PRP) Treatment",
  "Beard Hair Transplant",
  "Female Hair Transplant",
  "Eyebrow Transplant",
  "Other",
];
const routes = "http://localhost:5000/api/book-appointment";
export default function BookingPopup({
  isOpen,
  onClose,
}) {
  const dateInputRef = useRef(null);

  const [showPopup, setShowPopup] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);

  /* =========================================
     OPEN FROM NAVBAR BUTTON
  ========================================= */
  useEffect(() => {
    if (isOpen) {
      setShowPopup(true);
    }
  }, [isOpen]);

  /* =========================================
     AUTO SHOW AFTER 15 SECONDS
  ========================================= */
  useEffect(() => {
    const firstTimer = setTimeout(() => {
      setShowPopup(true);
    }, 300000000);

    return () => clearTimeout(firstTimer);
  }, []);

  /* =========================================
     AUTO SHOW AGAIN AFTER 30 SECONDS
  ========================================= */
  // useEffect(() => {
  //   const secondTimer = setTimeout(() => {
  //     setShowPopup(true);
  //   }, 30000);

  //   return () => clearTimeout(secondTimer);
  // }, []);
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(routes, {
      name: form.name,
      phone: form.phone,
      email: form.email,
      service: form.service,
      date: form.date,
    });

    console.log(response.data);

    if (response.data.success) {
      setSubmitted(true);

      setForm({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
      });
    }

  } catch (error) {
    console.log(error);

    alert("Failed to submit appointment");
  }
};

  const closePopup = () => {
    setShowPopup(false);

    if (onClose) {
      onClose();
    }
  };

 

  if (!showPopup) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closePopup();
        }
      }}
    >
      {/* BACKDROP */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* MODAL */}
      <div className="relative z-10 w-full max-w-5xl animate-[fadeIn_.3s_ease]">

        <div className="grid overflow-hidden rounded-3xl border border-[#222] bg-[#0f0f0f] shadow-2xl shadow-black/70 lg:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="relative hidden lg:block">

            <img
              src={bookingpop}
              alt="Hair Consultation"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-10 left-10 max-w-sm">
              
              {/* <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
                Hair Concept Clinic
              </span> */}

              {/* <h2 className="mt-5 text-4xl font-black leading-tight text-white">
                Transform Your Hair With Experts
              </h2> */}

              {/* <p className="mt-4 text-sm leading-relaxed text-gray-300">
                Advanced hair restoration and scalp treatments with
                natural-looking results and expert care.
              </p> */}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>

            {/* HEADER */}
            <div className="relative border-b border-[#1f1f1f] bg-gradient-to-br from-[#1a0f00] via-[#111] to-[#0f0f0f] px-5 pb-6 pt-7 sm:px-7 sm:pt-8">

              {/* GLOW */}
              <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-orange-500/10 blur-3xl" />

              {/* CLOSE BUTTON */}
              <button
                onClick={closePopup}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#1a1a1a] text-gray-400 transition-all duration-300 hover:bg-[#222] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* TITLE */}
              <div className="flex items-center gap-3">
                
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>

                <div>
                  <h2 className="text-xl font-black text-white sm:text-2xl">
                    Book Appointment
                  </h2>

                  <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                    Free consultation with specialists
                  </p>
                </div>
              </div>

              {/* STATUS */}
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                Slots available today
              </div>
            </div>

            {/* BODY */}
            <div className="px-5 py-6 sm:px-7 sm:py-7">

              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center sm:py-8">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
                    <Calendar className="h-8 w-8 text-green-400" />
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-white">
                    Appointment Requested!
                  </h3>

                  <p className="max-w-xs text-sm leading-relaxed text-gray-400">
                    Our team will contact you shortly to confirm your booking.
                  </p>

                  <button
                    onClick={closePopup}
                    className="mt-6 w-full rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 sm:w-auto"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >

                  {/* NAME */}
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          name: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-3.5 pl-11 pr-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* PHONE */}
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phone: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-3.5 pl-11 pr-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-3.5 pl-11 pr-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* SERVICE */}
                  <select
                    required
                    value={form.service}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        service: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3.5 text-sm text-gray-300 transition-all duration-300 focus:border-orange-500 focus:outline-none"
                  >
                    <option value="">Select Service</option>

                    {services.map((service, index) => (
                      <option
                        key={index}
                        value={service}
                      >
                        {service}
                      </option>
                    ))}
                  </select>

                  {/* DATE */}
                  <div className="relative">

                    <button
                      type="button"
                      onClick={() => {
                        if (dateInputRef.current) {
                          dateInputRef.current.showPicker?.();
                          dateInputRef.current.focus();
                        }
                      }}
                      className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition-colors duration-300 hover:text-orange-500"
                    >
                      <Calendar className="h-4 w-4" />
                    </button>

                    <input
                      ref={dateInputRef}
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          date: e.target.value,
                        })
                      }
                      onClick={(e) => {
                        e.target.showPicker?.();
                      }}
                      className="w-full cursor-pointer rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-3.5 pl-11 pr-4 text-sm text-gray-300 transition-all duration-300 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-orange-500/40"
                  >
                    <Calendar className="h-4 w-4" />
                    Confirm Appointment
                  </button>

                  {/* FOOTER */}
                  <p className="text-center text-[11px] leading-relaxed text-gray-600 sm:text-xs">
                    By continuing, you agree to our{" "}
                    <a
                      href="/privacy-policy"
                      className="text-orange-500 hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}