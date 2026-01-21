"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 text-gray-900 pt-16 pb-8 border-t border-gray-300 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* 🟡 Logo & Intro */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <Image
              src="/TRISTAR - LOGO-01.jpg"
              alt="TriStar Logo"
              width={60}
              height={60}
              className="rounded-md"
            />
            <h3 className="text-2xl font-bold text-yellow-700 tracking-wide">
              Tri Star International
            </h3>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed max-w-sm">
            Delivering excellence in valuation, inspection, and advisory services — 
            setting the gold standard of trust, precision, and professionalism in Pakistan.
          </p>
        </div>

        {/* 📑 Quick Links */}
        <div>
          <h4 className="text-yellow-700 text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Introduction", link: "/introduction" },
              { name: "Projects", link: "/projects" },
              { name: "Our Team", link: "/team" },
              { name: "Services", link: "/services" },
              { name: "Contact Us", link: "/contact" },
            ].map((item, i) => (
              <li key={i}>
                <a
                  href={item.link}
                  className="text-gray-700 hover:text-yellow-700 transition-all duration-300 hover:pl-1 block"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

       {/* ☎️ Contact Info */}
<div>
  <h4 className="text-yellow-700 text-lg font-semibold mb-4">Contact</h4>

  <div className="space-y-5 text-sm">
    {/* Lahore */}
    <div className="text-gray-900 space-y-1 w-full max-w-md">
  <h5 className="font-bold text-lg mb-2">Head Office – Lahore</h5>

  <p className="text-gray-700 flex items-start">
    <span className="mr-2">📍</span>
    <span>Suit #17, 3rd Floor, Davis Heights,<br />38-Davis Road, Lahore</span>
  </p>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">✉️</span>
      tristar@tristarint.net
    </span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">✉️</span>
      valuation.tristar@gmail.com
    </span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      MANAGEMENT
    </span>
    <span>0322-5480000</span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      FAHEEM-UR-REHMAN
    </span>
    <span>0300-2081112</span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      ZEESHAN ALI
    </span>
    <span>0300-2081118</span>
  </div>
</div>


    {/* Karachi */}
   <div className="pt-3 border-t border-gray-300 text-gray-900 space-y-1 w-full max-w-md">
  <h5 className="font-bold text-lg mb-2">Sub Head Office – Karachi</h5>

  <p className="text-gray-700 flex items-start">
    <span className="mr-2">📍</span>
    <span>Room No. 804, 8th Floor, Saima Trade Tower B,<br />I.I. Chundrigar Road, Karachi</span>
  </p>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">✉️</span>
      tristar@tristarint.net
    </span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">✉️</span>
      valuation.tristar@gmail.com
    </span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      MANAGEMENT
    </span>
    <span>0322-5300000</span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      FAHEEM-UR-REHMAN
    </span>
    <span>0300-2081112</span>
  </div>

  <div className="text-gray-700 flex justify-between">
    <span className="flex items-center">
      <span className="mr-2">👤</span>
      ZEESHAN ALI
    </span>
    <span>0300-2081118</span>
  </div>
</div>

  </div>
</div>


        {/* 🏢 Offices */}
        <div>
          <h4 className="text-yellow-700 text-lg font-semibold mb-4">Branch Offices</h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            Faisalabad • Gujranwala • Abbottabad • Sukkur • Hyderabad • Gilgit • Multan • Rawalpindi
          </p>
        </div>
      </div>

      {/* ✨ Gold Divider */}
      <div className="relative mt-16 mb-6">
        <div className="h-[1px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-70"></div>
      </div>

      {/* 🌙 Footer Bottom */}
      <div className="flex flex-col items-center justify-center text-center text-sm text-gray-600">
        <Image
          src="/TRISTAR - LOGO-01.jpg"
          alt="TriStar Footer Logo"
          width={80}
          height={80}
          className="mb-3 opacity-90"
        />
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-yellow-700 font-semibold">
            Tri Star International Consultant (Pvt) Ltd.
          </span>{" "}
          — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
