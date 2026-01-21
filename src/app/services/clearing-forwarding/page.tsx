"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ClearingForwardingPage() {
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
            Clearing & Forwarding
          </h1>
          <p className="text-gray-700 text-lg mb-6">
            Tri Star’s clearing & forwarding services simplify import/export processes with efficient documentation and on-ground logistics handling.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Customs clearance and documentation</li>
            <li>Transportation and warehousing support</li>
            <li>End-to-end shipment handling</li>
          </ul>
        </div>

        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-yellow-300/50">
          <Image src="/images/services/clearing.jpg" alt="Clearing and Forwarding" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-yellow-400">Global Reach. Local Expertise.</h2>
        </div>
      </motion.section>
    </main>
  );
}
