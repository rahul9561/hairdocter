import facebook from "../assets/fb.png";
import instagram from "../assets/ig.png";

const hairTreatments = [
  {
    name: "Hairline Transplant",
    link: "/services/hairlinetransplant",
  },
  {
    name: "Dandruff Treatment",
    link: "/services/dandrufftreatment",
  },
  {
    name: "FUE Hair Transplant",
    link: "/services/sapphirefuehairtransplant",
  },
  {
    name: "PRP Hair Treatment",
    link: "/services/prphairtreatment",
  },
  {
    name: "Beard Hair Transplant",
    link: "/services/beardhairtransplant",
  },
  {
    name: "Female Hair Transplant",
    link: "/services/femalehairtransplant",
  },
  {
    name: "Eyebrow Transplant",
    link: "/services/eyebrowtransplant",
  },
  // {
  //   name: "Repair Hair Transplant",
  //   link: "/services/repairhairtransplant",
  // },
  {
    name: "GFC Hair Treatment",
    link: "/services/gfchairtreatment",
  },
  // {
  //   name: "Hair Microneedling",
  //   link: "/services/hairmicroneedling",
  // },
];

const addressList = [
  {
    title: "Sambalpur Branch",
    address:
      "1st Floor, Near Krishna Marble, Ainthapali, Sambalpur, Odisha 768003",
  },
  {
    title: "Jharsuguda Branch",
    address:
      "Sri Krishna tower, Sarbahal Rd, Sunarimunda, Sarbahal, Jharsuguda, Odisha 768201",
  },
];

const otherLinks = [
  {
    name: "About Us",
    link: "/about",
  },
  {
    name: "Blog",
    link: "/blog",
  },
  {
    name: "Gallery",
    link: "/gallery",
  },
  {
    name: "Contact Us",
    link: "/contact",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1a1a1a] bg-[#080808]">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-4 lg:grid-cols-5 lg:gap-24">
          {/* BRAND */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            {/* LOGO */}
            <a href="/" className="group flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-xl text-white shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:scale-110">
                ✂
              </div>

              <div>
                <h2 className="text-xl font-bold leading-none sm:text-2xl">
                  <span className="text-white">Hair</span>
                  <span className="text-orange-500"> Concept</span>
                </h2>

                <p className="mt-1 text-[10px] uppercase tracking-[3px] text-gray-500">
                  Premium Clinic
                </p>
              </div>
            </a>

            {/* DESCRIPTION */}
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Premier hair clinic delivering world-class treatments with
              certified specialists and lasting natural results.
            </p>
          </div>

          {/* ADDRESS SECTION */}
          <div>
            <h4 className="mb-5 text-base font-semibold text-white">
              Our Address
            </h4>

            <ul className="space-y-5">
              {addressList.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  {/* <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500">
                    📍
                  </div> */}

                  <div>
                    <h5 className="text-sm font-semibold text-white">
                      {item.title}
                    </h5>

                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      {item.address}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* HAIR TREATMENTS */}
          {/* <div>
            <h4 className="mb-5 text-base font-semibold text-white">
              Hair Treatments
            </h4>

            <ul className="space-y-3">
              {hairTreatments.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.link}
                    className="group flex items-center gap-3 text-sm text-gray-400 transition-all duration-300 hover:text-orange-500"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500/60 group-hover:bg-orange-500" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          {/* QUICK LINKS */}
          <div>
            <h4 className="mb-5 text-base font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {otherLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.link}
                    className="group flex items-center gap-3 text-sm text-gray-400 transition-all duration-300 hover:text-orange-500"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500/60 group-hover:bg-orange-500" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="mb-5 text-base font-semibold text-white">
              Get In Touch
            </h4>

            <ul className="space-y-4">
              {/* PHONE */}
              <li className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500">
                  ☎
                </div>

                <a
                  href="tel:+918144898089"
                  className="text-sm leading-relaxed text-gray-400 transition-colors duration-300 hover:text-orange-500"
                >
                  +91 8144898089
                </a>
              </li>

              {/* EMAIL */}
              <li className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500">
                  ✉
                </div>

                <a
                  href="mailto:hello@hairconcept.com"
                  className="text-sm leading-relaxed text-gray-400 transition-colors duration-300 hover:text-orange-500"
                >
                  hello@hairconcept.com
                </a>
              </li>

              {/* SOCIAL */}
              {/* SOCIAL */}
<div className="flex items-center gap-4 pt-6">
  {/* LINKEDIN */}
  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="group"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4B257A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M20.447 20.452H16.89V14.87c0-1.332-.027-3.045-1.856-3.045-1.857 0-2.142 1.45-2.142 2.947v5.68H9.336V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452z" />
      </svg>
    </div>
  </a>

  {/* FACEBOOK */}
  <a
    href="https://www.facebook.com/profile.php?id=100064717700588"
    target="_blank"
    rel="noopener noreferrer"
    className="group"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4B257A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    </div>
  </a>

  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/hairconceptssambalpur?igshid=YmMyMTA2M2Y%3D"
    target="_blank"
    rel="noopener noreferrer"
    className="group"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4B257A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
      </svg>
    </div>
  </a>

  {/* X / TWITTER */}
  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="group"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4B257A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.639 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153Zm-1.292 19.49h2.039L6.486 3.24H4.298l13.31 17.404Z" />
      </svg>
    </div>
  </a>
</div>

{/* BOTTOM BAR */}
<div className="relative z-10 mt-10 bg-[#6f1d9b]">
  
</div>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-[#141414]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-5 sm:px-6 lg:flex-row">
          {/* LEFT */}
          <p className="text-center text-xs text-gray-600 sm:text-sm lg:text-left">
            © 2026 Hair Concept Clinic. All rights reserved.
          </p>

          {/* CENTER */}
          <div className="flex flex-wrap items-center justify-center gap-5">
            {[
              {
                name: "Privacy Policy",
                link: "/privacy-policy",
              },
              {
                name: "Terms of Service",
                link: "/terms-and-conditions",
              },
              {
                name: "Refund Policy",
                link: "/refund-cancellation-policy",
              },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                className="text-xs text-gray-500 transition-colors duration-300 hover:text-orange-400 sm:text-sm"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* RIGHT */}
          <div className="text-center text-xs text-gray-500 sm:text-sm lg:text-right">
            Designed With 🤍 By{" "}
            <a
              href="https://walkdigitally.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-orange-500 transition-colors duration-300 hover:text-orange-400"
            >
              Walk Digitally
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
