
"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ServicesPage() {
  const services = [
    { name: "Valuation", slug: "valuation", img: "/images/services/valuation.jpg" },
    { name: "Freight Forwarding", slug: "freight-forwarding", img: "/images/services/freight.jpg" },
    { name: "ICR/BIR/IBR (Financial Advisory Services)", slug: "financial-advisory", img: "/images/services/advisory.jpg" },
    { name: "Income Estimation", slug: "income-estimation", img: "/images/services/income.jpg" },
    { name: "Commodity and Assets Appraisal", slug: "commodity-appraisal", img: "/images/services/commodity.jpg" },
    { name: "Muccaddamage Collateral Management", slug: "collateral-management", img: "/images/services/collateral.jpg" },
    { name: "Stocks Inspection", slug: "stock-inspection", img: "/images/services/stocks.jpg" },
    { name: "Supervision", slug: "supervision", img: "/images/services/supervision.jpg" },
    { name: "Clearing & Forwarding", slug: "clearing-forwarding", img: "/images/services/clearing.jpg" },
    { name: "Third-Party Verification", slug: "third-party-verification", img: "/images/services/verification.jpg" },
  ];

  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-yellow-50 to-white rounded-3xl p-10 shadow-md border border-yellow-200">
      {/* 🌟 Header */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700">
          Our Services
        </h1>
        <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
          Explore our specialized valuation, inspection, and consultancy services designed for industries, banks, and corporate clients.
        </p>
        <div className="mt-8 h-[2px] w-48 mx-auto bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-600 rounded-full"></div>
      </motion.section>

      {/* 🏆 Services Grid */}
      <section className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl border border-yellow-300/60 transition-all hover:-translate-y-2"
            style={{
              backgroundImage: `url(${s.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "350px",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="relative p-8 flex flex-col justify-end h-full text-white">
              <h3 className="text-2xl font-bold text-yellow-400 mb-3">{s.name}</h3>
              <Link
                href={`/services/${s.slug}`}
                className="inline-block px-5 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-400 transition"
              >
                Learn More →
              </Link>
            </div>
          </motion.div>
        ))}
      </section>
    </main>
  );
}