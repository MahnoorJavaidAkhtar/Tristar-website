"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function IncomeEstimationPage() {
  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden">
      <motion.section initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700 mb-6">
            Income Estimation
          </h1>
          <p className="text-gray-700 text-lg mb-6">
            Our income estimation services provide banks and financial institutions with reliable assessments of clients’ income potential based on industry data and business performance.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>SME and corporate income verification</li>
            <li>Detailed business performance analysis</li>
            <li>Bank-approved estimation methodologies</li>
          </ul>
        </div>
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image src="/images/services/income.jpg" alt="Income Estimation" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">Accuracy that Builds Trust.</h2>
        </div>
      </motion.section>
    </main>
  );
}
