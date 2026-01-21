"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const images = [
    "/images/valuation-chart.jpg",
    "/images/valuation-concept.jpg",
    "/images/valuation-report.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // ⏰ Change slide every 4 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <main className="bg-white text-gray-900 overflow-hidden bg-gradient-to-b from-yellow-50 to-white rounded-3xl p-10 shadow-md border border-yellow-200">
      {/* 🌟 HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center bg-white text-gray-900 overflow-hidden">

        {/* 🔄 AUTO SLIDER BACKGROUND */}
        <div className="absolute inset-0">
          {images.map((src, index) => (
            <Image
              key={index}
              src={src}
              alt={`Slide ${index}`}
              fill
              priority={index === current}
              className={`object-cover transition-opacity duration-1000 ease-in-out ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-100/70 via-transparent to-white"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700 drop-shadow-2xl">
            Tristar International Consultant
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Transforming valuation and advisory services with technology, trust, and transparency — two decades of excellence that define precision.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#about"
              className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-400 transition duration-300 shadow-lg hover:shadow-yellow-200"
            >
              Explore More
            </a>
            <a
              href="/contact"
              className="px-8 py-3 border border-yellow-500 text-yellow-700 rounded-full hover:bg-gradient-to-r hover:from-yellow-500 hover:to-yellow-400 hover:text-black transition duration-300 shadow-lg"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 w-full flex justify-center animate-bounce">
          <span className="text-yellow-500 text-3xl">↓</span>
        </div>
      </section>

{/* 🏢 OUR CLIENTS SECTION */}
<section className="relative bg-gradient-to-b from-white to-yellow-50 py-20 overflow-hidden">
  <div className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-extrabold text-yellow-700">
      Our <span className="text-yellow-600">Clients</span>
    </h2>
    <p className="mt-4 text-gray-700 max-w-2xl mx-auto text-lg">
      Trusted by leading banks, industries, and corporations across Pakistan — our legacy is built on reliability and excellence.
    </p>
  </div>

  {/* ✨ Continuous Scrolling Logos */}
  <div className="relative overflow-hidden">
    <div className="flex animate-scroll whitespace-nowrap">
      {/* 🔹 One continuous row containing both sets */}
      <div className="flex space-x-12 items-center">
        <img src="/images/clients/ClientLogos1.png" alt="Client Logos 1" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos2.png" alt="Client Logos 2" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos3.png" alt="Client Logos 3" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos4.png" alt="Client Logos 4" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos5.png" alt="Client Logos 5" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos6.png" alt="Client Logos 6" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos7.png" alt="Client Logos 7" className="h-32 object-contain inline-block" />
      </div>

      {/* 🔹 Duplicate once more for seamless looping */}
      <div className="flex space-x-12 items-center">
        <img src="/images/clients/ClientLogos1.png" alt="Client Logos 1" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos2.png" alt="Client Logos 2" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos3.png" alt="Client Logos 3" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos4.png" alt="Client Logos 4" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos5.png" alt="Client Logos 5" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos6.png" alt="Client Logos 6" className="h-32 object-contain inline-block" />
        <img src="/images/clients/ClientLogos7.png" alt="Client Logos 7" className="h-32 object-contain inline-block" />
      </div>
    </div>
  </div>
</section>


      {/* 💼 ABOUT SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-slideUp">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-4">
              About <span className="text-yellow-600">Tri Star</span>
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Welcome to <span className="font-semibold text-yellow-600">Tri Star International</span>, 
              a trusted business partner with the banking industry in Pakistan for over two decades. 
              We specialize in providing valuation services, credit reports, credit support services, 
              and consultation on strategic banking matters.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Our professional edge lies in our commitment to excellence, quality human resources, and 
              professional affiliations such as <span className="font-semibold text-yellow-600">The Pakistan Banks’ Association</span> 
              and <span className="font-semibold text-yellow-600">Pakistan Engineering Council</span>. 
              Our diverse clientele includes banks, textiles, pharmaceuticals, cement plants, and more.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              Our experienced professionals use cutting-edge technology to provide accurate and credible 
              evaluations, ensuring that we remain a reliable partner adding value to our clients’ businesses.
            </p>
          </div>

          <div className="bg-gradient-to-b from-yellow-50 to-yellow-100 text-gray-900 p-10 rounded-3xl shadow-2xl hover:scale-[1.02] transition duration-500 animate-fadeIn border border-yellow-600/30">
            <h3 className="text-2xl font-semibold text-yellow-700 mb-6 text-center">
              Our Core Values
            </h3>
            <ul className="space-y-4 text-gray-800 text-lg">
              {[
                "Integrity & Honesty",
                "Technical Excellence",
                "Client Commitment",
                "Compliance & Quality",
              ].map((v, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="text-yellow-600 text-2xl">★</span> {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

       {/* 🌟 HEAVENLY VISION & MISSION */}
<div className="mt-32 relative rounded-3xl overflow-hidden shadow-2xl border border-yellow-200 bg-gradient-to-b from-yellow-50 via-white to-yellow-100 p-12">
  {/* Floating Glow Effect */}
  <div className="absolute inset-0 bg-gradient-to-tr from-yellow-200/40 via-white/60 to-yellow-100/30 animate-pulse"></div>

  <div className="relative z-10 flex flex-col md:flex-row items-stretch justify-center text-center md:text-left gap-12 md:gap-24">
    
    {/* 🌤 Vision Card */}
    <div className="flex-1 flex flex-col justify-between bg-white/80 backdrop-blur-md rounded-2xl p-10 shadow-md hover:shadow-lg border border-yellow-100 transition duration-500">
      <div>
        <h3 className="text-4xl font-extrabold text-yellow-700 mb-4 text-center md:text-left">
          🌤 Vision
        </h3>
        <p className="text-gray-800 text-lg leading-relaxed">
          <span className="font-semibold text-yellow-700">
            Tri Star International Consultant
          </span>{" "}
          envisions itself as the leading valuation and consultancy powerhouse in the financial
          sector, setting new benchmarks for precision, integrity, and innovation.
        </p>
      </div>
    </div>

    {/* 🌠 Mission Card */}
    <div className="flex-1 flex flex-col justify-between bg-white/80 backdrop-blur-md rounded-2xl p-10 shadow-md hover:shadow-lg border border-yellow-100 transition duration-500">
      <div>
        <h3 className="text-4xl font-extrabold text-yellow-700 mb-4 text-center md:text-left">
          🌠 Mission
        </h3>
        <p className="text-gray-800 text-lg leading-relaxed">
          Our mission is to leverage cutting-edge technology and high-quality human resources 
          to deliver honest, credible evaluations. We empower our clients to make the right 
          decisions that drive growth, success, and sustainability — a vision rooted in trust 
          and guided by excellence.
        </p>
      </div>
    </div>
  </div>

  {/* Soft Light Rays */}
  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-yellow-100/70 to-transparent blur-2xl"></div>
</div>


        {/* 🏅 PROFESSIONAL EXPERTISE */}
        <div className="mt-28 bg-yellow-50 border border-yellow-300 rounded-3xl p-10 shadow-lg">
          <h3 className="text-3xl font-bold text-yellow-700 mb-6 text-center">
            Professional Expertise Highlights
          </h3>
          <ul className="list-disc list-inside text-gray-800 space-y-3 text-lg">
            <li>Enlisted with Pakistan Banks’ Association on all three panels as “Any Amount” Asset/Commodity Valuator</li>
            <li>Registered with Pakistan Engineering Council</li>
            <li>Registered with the Council of Architects & Town Planners</li>
            <li>Licensed as Clearing & Forwarding Agent by Pakistan Customs</li>
            <li>Member of Karachi & Lahore Chamber of Commerce & Industry</li>
            <li>Enlisted with major Banks, NBFIs & Modarabas in Pakistan</li>
            <li>Pan Pakistan Branch Networks & Services</li>
            <li>Conducted over 5000 valuations for Banks in Pakistan</li>
          </ul>
        </div>
      </section>

      {/* 🏗️ SECTORS SECTION */}
      <section className="bg-gradient-to-b from-white to-yellow-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-extrabold text-center mb-16 text-gray-900">
            Sectors We <span className="text-yellow-600">Serve</span>
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {[
              { name: "Construction", img: "/images/sectors/construction.jpg" },
              { name: "Textile", img: "/images/sectors/textile.jpg" },
              { name: "Pharmaceuticals", img: "/images/sectors/pharma.jpg" },
              { name: "Oil & Gas", img: "/images/sectors/oilgas.jpg" },
              { name: "Cement", img: "/images/sectors/cement.jpg" },
              { name: "Telecom", img: "/images/sectors/telecom.jpg" },
              { name: "Transportation", img: "/images/sectors/transport.jpg" },
              { name: "Real Estate", img: "/images/sectors/realestate.jpg" },
            ].map((sector, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-yellow-200 transform hover:-translate-y-1 transition duration-500 bg-white border border-yellow-100"
              >
                <Image
                  src={sector.img}
                  alt={sector.name}
                  width={400}
                  height={300}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/60 via-yellow-700/30 to-transparent"></div>
                <div className="absolute bottom-4 w-full text-center">
                  <p className="text-yellow-300 font-semibold text-lg drop-shadow-md">
                    {sector.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✨ CTA SECTION */}
      <section className="relative py-24 bg-gradient-to-r from-yellow-100 via-yellow-50 to-white text-center text-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/valuation-report.jpg" alt="Background" fill className="object-cover" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-yellow-700">
            Ready to Partner with <span className="text-yellow-600">Tri Star?</span>
          </h2>
          <p className="text-gray-700 mb-10 text-lg">
            Experience precision, trust, and transparency — where every valuation reflects excellence.
          </p>
          <a
            href="/contact"
            className="px-10 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-400 transition duration-300 shadow-lg hover:shadow-yellow-200"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
