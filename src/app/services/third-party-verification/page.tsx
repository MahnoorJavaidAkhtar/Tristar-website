"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ThirdPartyVerificationPage() {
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
            Third-Party Verification
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We provide <span className="font-semibold text-yellow-600">unbiased third-party verification</span> 
            services ensuring authenticity of data, compliance, and operational processes for 
            <span className="text-yellow-600 font-semibold"> corporate </span> and 
            <span className="text-yellow-600 font-semibold"> banking clients</span>.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Document & asset verification</li>
            <li>Independent compliance audits</li>
            <li>Detailed photographic & technical reporting</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image
            src="/images/services/verification.jpg"
            alt="Third Party Verification"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">
            Independent. Accurate. Reliable.
          </h2>
        </div>
      </motion.section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-20"></div>

      {/* 🔍 Verification Process Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-yellow-700 mb-10">
          Our Verification Process
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Each verification is conducted through a detailed and structured process, 
          combining technology, field research, and expert analysis to ensure 
          transparent, compliant, and credible results.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              name: "Address & Telephone Verification",
              img: "/images/icons/address.png",
            },
            {
              name: "Job Type & Status Verification",
              img: "/images/icons/job.png",
            },
            {
              name: "Financial Strength Verification",
              img: "/images/icons/finance.png",
            },
            {
              name: "Repayment History Verification",
              img: "/images/icons/repayment.png",
            },
            {
              name: "Business Type & Dealing Verification",
              img: "/images/icons/business.png",
            },
            {
              name: "Surveyor Remarks / Comments",
              img: "/images/icons/remarks.png",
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