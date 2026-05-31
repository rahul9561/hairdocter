import React from "react";

const RefundCancellationPolicy = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      
      {/* HERO SECTION */}
      <section className="pt-36 pb-16 border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-6 text-center">
          
          <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold">
            POLICY INFORMATION
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-black">
            Refund & Cancellation Policy
          </h1>

          <p className="mt-6 text-zinc-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Please review our refund and cancellation policy carefully
            before booking any consultation, treatment, or procedure
            at Hair Concept Clinic.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-14">

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              1. Appointment Cancellation
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Clients may cancel or reschedule appointments by informing
              our clinic in advance. We recommend notifying us at least
              24 hours before your scheduled appointment time.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              2. Consultation Fees
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Consultation fees, once paid, are generally non-refundable.
              However, appointment rescheduling may be allowed based on
              availability and clinic approval.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              3. Treatment Refunds
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Refunds for treatments or procedures are subject to review
              and approval by the clinic management. Refund eligibility
              depends on the nature of the treatment and the stage of
              service already completed.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              4. Advance Payments
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Advance booking amounts may be adjusted toward future
              appointments if cancellation is informed within the
              acceptable notice period. Late cancellations may result
              in partial or full forfeiture of the advance amount.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              5. No-Show Policy
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Failure to attend a scheduled appointment without prior
              notice may result in cancellation charges or loss of
              advance payment.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              6. Processing of Refunds
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Approved refunds will be processed through the original
              payment method within a reasonable processing period,
              depending on banking and payment gateway timelines.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              7. Policy Updates
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              Hair Concept Clinic reserves the right to modify or update
              this Refund & Cancellation Policy at any time without prior
              notice.
            </p>
          </div>

          {/* SECTION */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              8. Contact Us
            </h2>

            <p className="text-zinc-600 leading-relaxed text-lg">
              For questions regarding cancellations or refunds, please
              contact Hair Concept Clinic through our official contact
              channels for assistance.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default RefundCancellationPolicy;