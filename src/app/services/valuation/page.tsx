"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ValuationPage() {
  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden">
      {/* 🌟 Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700 mb-6">
            Valuation Services
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We are a top valuation firm in Pakistan, providing services to both the
            <span className="text-yellow-600 font-semibold"> corporate </span> &
            <span className="text-yellow-600 font-semibold"> banking </span> sectors.
            Our extensive experience and compliance with Pakistan Banks’ Association standards
            have earned us “Any Amount” status.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            We specialize in valuing a wide range of assets including industrial,
            residential, commercial, and agricultural properties. From <span className="font-semibold">real estate</span> and
            <span className="font-semibold"> cement plants </span> to
            <span className="font-semibold"> textile units </span> and
            <span className="font-semibold"> sugar mills</span> — our expertise ensures accuracy and trust.
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Property, Plant & Equipment Valuation</li>
            <li>Machinery & Industrial Asset Valuation</li>
            <li>Land & Building Surveys and Audits</li>
            <li>Financial and Regulatory Valuation Reports</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image
            src="/images/services/valuation.jpg"
            alt="Valuation Process"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">
            Precision. Transparency. Trust.
          </h2>
        </div>
      </motion.section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-20"></div>

      {/* 🏭 Expertise Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-yellow-700 mb-6">
          Our Expertise Across Industries
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Our expertise spans a diverse range of industries and property types, recognized for precision, reliability, and professional excellence.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { title: "Construction", img: "/images/icons/construction.png" },
            { title: "Food Production", img: "/images/icons/food.png" },
            { title: "Textile", img: "/images/icons/textile.png" },
            { title: "Oil & Gas", img: "/images/icons/oilgas.png" },
            { title: "Fabrication", img: "/images/icons/fabrication.png" },
            { title: "Telecommunication", img: "/images/icons/telecom.png" },
            { title: "Transportation", img: "/images/icons/transport.png" },
            { title: "And Many More...", img: "/images/icons/more.png" },
          ].map((industry, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg border border-yellow-300/50 hover:shadow-yellow-100 transition-all p-6 flex flex-col items-center justify-center"
            >
              <Image
                src={industry.img}
                alt={industry.title}
                width={80}
                height={80}
                className="mb-4"
              />
              <h3 className="text-lg font-semibold text-yellow-700">
                {industry.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 🌆 Background Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-24 relative h-[400px] rounded-3xl overflow-hidden max-w-6xl mx-auto shadow-2xl"
      >
        <Image
          src="/images/services/valuation.png"
          alt="Industrial Valuation"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-10 left-10 text-white">
          <h2 className="text-4xl font-bold text-yellow-400">Trusted Nationwide</h2>
          <p className="max-w-xl text-sm mt-2 text-gray-200">
            From Karachi to Gilgit, our certified valuation experts deliver quality, integrity, and precision — every time.
          </p>
        </div>
      </motion.section>
    </main>
  );
}