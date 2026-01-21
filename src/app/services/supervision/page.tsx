"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function SupervisionPage() {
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
            Technical Supervision
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Our expert supervision team ensures precision, consistency, and
            quality control during construction, valuation, and industrial
            operations. We ensure that every project phase adheres to the
            highest standards of safety, quality, and compliance.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Site and project monitoring</li>
            <li>Quality assurance & technical compliance</li>
            <li>On-site verification and progress tracking</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image
            src="/images/services/supervision.jpg"
            alt="Supervision Services"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">
            Quality. Control. Excellence.
          </h2>
        </div>
      </motion.section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-20"></div>

      {/* ⚙️ Additional Supervision Features */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-yellow-700 mb-10">
          Our Core Supervision Expertise
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Our supervision services ensure that all operations align with
          international quality benchmarks — promoting safety, reliability, and
          excellence in execution.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              name: "Product Quality Monitoring",
              img: "/images/icons/quality.png",
            },
            {
              name: "Supply Chain Inspection",
              img: "/images/icons/supply.png",
            },
            {
              name: "Risk Management Implementation",
              img: "/images/icons/risk.png",
            },
            {
              name: "Regular Client Communication",
              img: "/images/icons/communication.png",
            },
            {
              name: "Regular Reporting",
              img: "/images/icons/reporting.png",
            },
            {
              name: "Operational Transparency",
              img: "/images/icons/monitoring.png",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg border border-yellow-300/50 hover:shadow-yellow-100 transition-all p-6 flex flex-col items-center justify-center"
            >
              <Image
                src={item.img}
                alt={item.name}
                width={80}
                height={80}
                className="mb-4 object-contain"
              />
              <h3 className="text-lg font-semibold text-yellow-700">
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
