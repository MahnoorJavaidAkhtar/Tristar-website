"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CommodityAppraisalPage() {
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
            Commodity & Asset Appraisal
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We offer <span className="text-yellow-600 font-semibold">fixed asset valuation services</span> that combine
            both subjective and objective assessments to determine the value of a company’s tangible and intangible assets.
            With over 50 years of combined professional experience, our team has appraised assets in diverse industries
            across Pakistan.
          </p>

          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Our goal is to provide <span className="font-semibold">transparent, reliable, and efficient</span> appraisal
            services, enabling clients to make informed financial and investment decisions.
            We design tailor-made valuation solutions to meet each client’s specific business needs.
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Comprehensive asset and commodity appraisal</li>
            <li>Independent and unbiased valuation reports</li>
            <li>Accurate documentation for financial institutions</li>
            <li>Market analysis and expert recommendations</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image
            src="/images/services/commodity.jpg"
            alt="Commodity & Asset Appraisal"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">
            Valuing What Matters Most.
          </h2>
        </div>
      </motion.section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-20"></div>

      {/* 🏢 Clients Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-yellow-700 mb-10">
          Our Clients Include
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 justify-items-center">
          {[
            { name: "Civil Aviation Authority", img: "/images/clients/caa.png" },
            { name: "KFC Outlets", img: "/images/clients/kfc.png" },
            { name: "IBEX Virtual World", img: "/images/clients/ibex.png" },
            { name: "Hamdard (Waqf) Pakistan", img: "/images/clients/hamdard.png" },
            { name: "Hum TV Network", img: "/images/clients/humtv.png" },
            { name: "AAJ TV Channel", img: "/images/clients/aajtv.png" },
          ].map((client, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-md border border-yellow-300/50 p-4 flex flex-col items-center justify-center hover:shadow-yellow-100 transition"
            >
              <Image
                src={client.img}
                alt={client.name}
                width={80}
                height={80}
                className="object-contain mb-3"
              />
              <h3 className="text-sm font-medium text-yellow-700 text-center">
                {client.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </main>
  );
}