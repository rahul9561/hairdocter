import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      
      {/* HERO */}
      <section className="pt-36 pb-16 border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-6 text-center">
          
          <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold">
            LEGAL INFORMATION
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-black">
            Terms & Conditions
          </h1>

          <p className="mt-6 text-zinc-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Please read these Terms and Conditions carefully before using
            our website or booking any consultation or treatment at
            Hair Concept Clinic.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-14">

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              1. Acceptance of Terms
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              By accessing or using our website and services, you agree
              to comply with these Terms and Conditions. If you do not
              agree, please do not use our services or website.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              2. Medical Disclaimer
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Information provided on this website is for general
              informational purposes only and should not be considered
              medical advice. Treatment results may vary depending on
              individual conditions and medical history.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              3. Appointments & Consultations
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Appointments are subject to availability. We reserve the
              right to reschedule or cancel appointments when necessary.
              Clients are advised to arrive on time for consultations
              and procedures.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              4. Payments & Refunds
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Payments made for consultations or treatments are subject
              to our clinic policies. Refund eligibility depends on the
              treatment and circumstances involved. Please contact our
              clinic for detailed refund information.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              5. User Responsibilities
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Users agree not to misuse this website, attempt unauthorized
              access, distribute harmful content, or interfere with the
              website’s functionality or security.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              6. Privacy
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Personal information shared with us is handled securely and
              according to our Privacy Policy. We do not sell or share
              personal data with unauthorized third parties.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              7. Intellectual Property
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              All content on this website including text, graphics,
              branding, logos, and images are the property of Hair
              Concept Clinic and may not be copied or reused without
              written permission.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              8. Changes to Terms
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              We may update or modify these Terms and Conditions at any
              time without prior notice. Continued use of our website
              indicates acceptance of updated terms.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              9. Contact Information
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              If you have any questions regarding these Terms and
              Conditions, please contact Hair Concept Clinic through
              our official contact channels.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;