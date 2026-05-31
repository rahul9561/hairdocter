import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="pt-36 pb-20 px-6 border-b border-zinc-800">
        <div className="max-w-5xl mx-auto text-center">

          <span className="inline-block px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold">
            LEGAL INFORMATION
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-black">
            Privacy Policy
          </h1>

          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Your privacy is important to us. This Privacy Policy explains
            how Hair Concept collects, uses, and protects your personal
            information when you visit our website or use our services.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto space-y-14">

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Information We Collect
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              We may collect personal information such as your name,
              phone number, email address, and appointment details when
              you contact us, book consultations, or fill out forms on
              our website.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              How We Use Your Information
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              The information collected is used to provide consultations,
              improve our services, respond to inquiries, schedule
              appointments, and send important updates related to your
              treatment or our clinic services.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Data Protection
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              We take appropriate security measures to protect your
              personal information from unauthorized access, disclosure,
              or misuse. Your information is kept secure and confidential.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Cookies
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              Our website may use cookies to enhance user experience,
              analyze website traffic, and improve website performance.
              You can disable cookies through your browser settings if
              preferred.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Third-Party Services
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              We may use trusted third-party services such as analytics
              tools or appointment systems that help us operate our
              website and services efficiently. These providers are
              required to keep your information secure.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Your Rights
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              You have the right to request access, correction, or
              deletion of your personal information at any time by
              contacting us directly.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Contact Us
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              If you have any questions regarding this Privacy Policy,
              feel free to contact Hair Concept Clinic.
            </p>

            <div className="mt-6 space-y-3 text-zinc-300">
              <p>📞 +91 8144898089</p>
              <p>✉ hello@hairconcept.com</p>
              <p>📍 Sambalpur, Odisha</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;