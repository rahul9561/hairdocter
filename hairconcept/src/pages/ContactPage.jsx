import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import axios from "axios";

const services = [
  "Hairline Transplant",
  "Dandruff Treatment",
  "FUE Hair Transplant",
  "PRP Hair Treatment",
  "Beard Hair Transplant",
  "Female Hair Transplant",
  "Eyebrow Transplant",
  "GFC Hair Treatment",
  "Others",
];

const routes = "http://localhost:5000/api/contact";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  /* =========================================
     HANDLE INPUT CHANGE
  ========================================= */
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  /* =========================================
     HANDLE FORM SUBMIT
  ========================================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await axios.post(routes, {
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        message: form.message,
      });

      console.log(response.data);

      if (response.data.success) {
        setSubmitted(true);

        setForm({
          name: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
      }
    } catch (error) {
      console.log(error);

      alert("Failed to submit contact form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        {/* GLOW */}
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-orange-600/10 blur-[140px] sm:h-[500px] sm:w-[500px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-orange-400 sm:px-5 sm:text-sm">
              CONTACT US
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight text-orange-600 sm:text-5xl md:text-6xl">
              Get in Touch
            </h1>
          </div>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">

          {/* LEFT SIDE */}
          <div className="space-y-8">

            {/* SAMBALPUR */}
            <div className="overflow-hidden rounded-[30px] border border-zinc-800 bg-zinc-950">
              <div className="flex flex-col items-center gap-6 p-6 text-center sm:flex-row sm:text-left sm:p-8">

                {/* MAP */}
                <div className="h-44 w-44 flex-shrink-0 overflow-hidden rounded-full border-4 border-orange-500/30 shadow-xl shadow-orange-500/10">
                  <iframe
                    title="Hair Concepts Sambalpur Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3712.20488874534!2d83.9831738750452!3d21.499693180270093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2117f7021c08d3%3A0xc2e81c9b890a3102!2sHair%20Concepts%20Sambalpur!5e0!3m2!1sen!2sin!4v1778863127949!5m2!1sen!2sin"
                    className="h-full w-full border-0 scale-[1.4]"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* DETAILS */}
                <div>
                  <h3 className="text-2xl font-bold">
                    Sambalpur Branch
                  </h3>

                  <div className="mt-4 flex items-start gap-3 text-zinc-400">
                    <MapPin className="mt-1 h-5 w-5 text-orange-500" />

                    <p className="text-sm leading-relaxed">
                      1st Floor, Near Krishna Marble,
                      <br />
                      Ainthapali, Sambalpur,
                      <br />
                      Odisha 768003
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-zinc-400">
                    <Phone className="h-5 w-5 text-orange-500" />

                    <a
                      href="tel:8144898089"
                      className="text-sm transition hover:text-orange-400"
                    >
                      +91 8144898089
                    </a>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Hair+Concepts+Sambalpur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl border border-orange-500/30 px-4 py-2 text-sm font-medium text-orange-400 transition hover:bg-orange-500/10"
                  >
                    Get Directions
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* JHARSUGUDA */}
            <div className="overflow-hidden rounded-[30px] border border-zinc-800 bg-zinc-950">
              <div className="flex flex-col items-center gap-6 p-6 text-center sm:flex-row sm:text-left sm:p-8">

                {/* MAP */}
                <div className="h-44 w-44 flex-shrink-0 overflow-hidden rounded-full border-4 border-orange-500/30 shadow-xl shadow-orange-500/10">
                  <iframe
                    title="Hair Concepts Jharsuguda Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3520.4672519611145!2d84.01111987505507!3d21.829574880027753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a20e1109becaaf1%3A0x134de1546b50f3f6!2sHair%20concepts%20jharsuguda!5e1!3m2!1sen!2sin!4v1778827905523!5m2!1sen!2sin"
                    className="h-full w-full scale-[1.5] border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* DETAILS */}
                <div>
                  <h3 className="text-2xl font-bold">
                    Jharsuguda Branch
                  </h3>

                  <div className="mt-4 flex items-start gap-3 text-zinc-400">
                    <MapPin className="mt-1 h-5 w-5 text-orange-500" />

                    <p className="text-sm leading-relaxed">
                      Sri Krishna Tower,
                      <br />
                      Sarbahal Rd, Sunarimunda,
                      <br />
                      Sarbahal, Jharsuguda,
                      <br />
                      Odisha 768201
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-zinc-400">
                    <Phone className="h-5 w-5 text-orange-500" />

                    <a
                      href="tel:9583556767"
                      className="text-sm transition hover:text-orange-400"
                    >
                      +91 9583556767
                    </a>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Hair+Concepts+Jharsuguda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl border border-orange-500/30 px-4 py-2 text-sm font-medium text-orange-400 transition hover:bg-orange-500/10"
                  >
                    Get Directions
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="rounded-[30px] border border-zinc-800 bg-zinc-950 p-5 sm:p-8 md:p-10">

            <span className="text-sm font-semibold tracking-wide text-orange-500">
              DROP A LINE
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Let's Talk
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Fill out the form below and our experts will contact
              you shortly for consultation.
            </p>

            {/* SUCCESS MESSAGE */}
            {submitted ? (
              <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-emerald-500/5 px-6 py-14 text-center">

                {/* ICON */}
                <div className="relative">
                  <div className="absolute inset-0 animate-ping rounded-full bg-green-500/20" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-green-400/30 bg-green-500/10 shadow-2xl shadow-green-500/20">
                    <CheckCircle2 className="h-12 w-12 text-green-400" />
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="mt-8 text-3xl font-black text-white">
                  Message Sent Successfully!
                </h3>

                {/* SUBTITLE */}
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Thank you for contacting us. Our Hair Concepts
                  experts will connect with you shortly regarding your
                  consultation and treatment.
                </p>

                {/* INFO CARDS */}
                <div className="mt-8 grid w-full max-w-lg gap-4 sm:grid-cols-2">

                  <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                      Support Email
                    </p>

                    <p className="mt-2 text-sm font-semibold text-orange-400">
                      info@hair-concepts.in
                    </p>
                  </div>

                  <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                      Response Time
                    </p>

                    <p className="mt-2 text-sm font-semibold text-orange-400">
                      Within 24 Hours
                    </p>
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-10 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                className="mt-10 space-y-6"
                onSubmit={handleSubmit}
              >

                {/* NAME + EMAIL */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                      Name *
                    </label>

                    <input
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-2xl border border-zinc-800 bg-black px-5 py-4 text-sm text-white outline-none transition focus:border-orange-500 sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                      Email *
                    </label>

                    <input
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full rounded-2xl border border-zinc-800 bg-black px-5 py-4 text-sm text-white outline-none transition focus:border-orange-500 sm:text-base"
                      value={form.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* PHONE + SERVICE */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                      Phone *
                    </label>

                    <input
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone"
                      required
                      className="w-full rounded-2xl border border-zinc-800 bg-black px-5 py-4 text-sm text-white outline-none transition focus:border-orange-500 sm:text-base"
                      value={form.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                      Select Service *
                    </label>

                    <select
                      name="service"
                      value={form.service}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-2xl border border-zinc-800 bg-black px-5 py-4 text-sm text-white outline-none transition focus:border-orange-500 sm:text-base"
                    >
                      <option value="">
                        Choose a service
                      </option>

                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Message
                  </label>

                  <textarea
                    name="message"
                    rows="6"
                    placeholder="Tell us about your concern or treatment requirement..."
                    className="w-full resize-none rounded-2xl border border-zinc-800 bg-black px-5 py-4 text-sm text-white outline-none transition focus:border-orange-500 sm:text-base"
                    value={form.message}
                    onChange={handleInputChange}
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 text-base font-semibold shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 sm:text-lg"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

                {/* EMAIL */}
                <div className="flex items-center justify-center gap-3 pt-4 text-zinc-400">
                  <Mail className="h-5 w-5 text-orange-500" />

                  <a
                    href="mailto:info@hair-concepts.in"
                    className="text-sm transition hover:text-orange-400"
                  >
                    info@hair-concepts.in
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;