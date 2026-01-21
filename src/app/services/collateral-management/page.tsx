"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CollateralManagementPage() {
  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700 mb-6">
            Muccaddamage & Collateral Management
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We provide secure and transparent collateral management services across Pakistan, ensuring proper supervision and documentation for pledged goods and assets.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Warehouse & commodity collateral monitoring</li>
            <li>Real-time reporting for banks</li>
            <li>Physical inspection & verification</li>
            <li>End-to-end risk management solutions</li>
          </ul>
        </div>

        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image
            src="/images/services/collateral.jpg"
            alt="Collateral Management"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">
            Secure. Reliable. Transparent.
          </h2>
        </div>
      </motion.section>
    </main>
  );
}
