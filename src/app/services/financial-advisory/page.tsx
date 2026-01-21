 "use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function FinancialAdvisoryPage() {
  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden">
      <motion.section initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700 mb-6">
            Financial Advisory Services
          </h1>
          <p className="text-gray-700 text-lg mb-6">
            We offer ICR, BIR, and IBR financial advisory services, providing independent and professional assessments for financial stability and performance of businesses.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Independent Business Reviews (IBR)</li>
            <li>Creditworthiness & Risk Evaluation</li>
            <li>Financial Forecasting and Analysis</li>
            <li>Strategic Planning and Advisory</li>
          </ul>
        </div>
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image src="/images/services/advisory.jpg" alt="Financial Advisory" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">Insight. Integrity. Impact.</h2>
        </div>
      </motion.section>
    </main>
  );
}