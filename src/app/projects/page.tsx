"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projects = [
    { title: "Airport Infrastructure Valuation", desc: "Comprehensive valuation of airport assets, runways, terminals, and navigation systems ensuring regulatory and aviation compliance.", img: "/images/projects/airport.jpg" },
    { title: "Power Sector Evaluation", desc: "Assessment and valuation of power generation facilities, including thermal, hydro, and renewable energy plants.", img: "/images/projects/power.jpg" },
    { title: "Bulk Oil Terminal", desc: "Valuation and technical inspection of large-scale oil storage terminals, pipelines, and logistics systems across Karachi ports.", img: "/images/projects/oil-terminal.jpg" },
    { title: "LPG Unit", desc: "Asset valuation of LPG storage, bottling, and distribution facilities ensuring safety compliance and international standards.", img: "/images/projects/lpg.jpg" },
    { title: "Cement Factory", desc: "Valuation of cement production plants and kilns with machinery efficiency, structural stability, and market analysis.", img: "/images/projects/cement.jpg" },
    { title: "Chemical & Fertilizer Plant", desc: "Industrial chemical and fertilizer plants evaluated for operational capacity, asset reliability, and environmental standards.", img: "/images/projects/fertilizer.jpg" },
    { title: "Pharmaceuticals", desc: "Valuation and compliance inspection of pharmaceutical plants ensuring GMP and WHO manufacturing standards.", img: "/images/projects/pharma.jpg" },
    { title: "Steel Mills", desc: "Inspection and valuation of rolling mills, furnaces, and industrial steel plants for production capacity verification.", img: "/images/projects/steel.jpg" },
    { title: "Plastic Unit", desc: "Valuation of plastic manufacturing units and extrusion lines with focus on equipment performance and sustainability.", img: "/images/projects/plastic.jpg" },
    { title: "Textile Unit", desc: "Comprehensive valuation of textile spinning, weaving, and dyeing units across Pakistan’s major industrial zones.", img: "/images/projects/textile.jpg" },
    { title: "Sugar Mills", desc: "Technical valuation of sugar production plants, machinery, and inventory across Punjab and Sindh.", img: "/images/projects/sugar.jpg" },
    { title: "Motorways", desc: "Infrastructure valuation and supervision for national highways and motorways, ensuring long-term structural integrity.", img: "/images/projects/motorway.jpg" },
    { title: "Feed Mills", desc: "Evaluation of poultry and cattle feed plants with asset audits and operational assessments.", img: "/images/projects/feed.jpg" },
    { title: "Oil & Ghee Mills", desc: "Valuation of oil and ghee processing units, refining machinery, and storage tanks for accurate financial reporting.", img: "/images/projects/oil-ghee.jpg" },
    { title: "Beverages Unit", desc: "Valuation of soft drink and bottling plants focusing on production capacity, equipment, and hygiene compliance.", img: "/images/projects/beverage.jpg" },
    { title: "Cotton Mills", desc: "Asset verification and valuation of cotton spinning and processing mills for industrial loan facilitation.", img: "/images/projects/cotton.jpg" },
    { title: "Miscellaneous Properties", desc: "Valuation of warehouses, showrooms, and mixed-use properties for financial and investment purposes.", img: "/images/projects/misc.jpg" },
    { title: "Hotels & Resorts", desc: "Valuation and financial feasibility of luxury hotels, resorts, and hospitality chains across Pakistan.", img: "/images/projects/hotel.jpg" },
    { title: "Flour Mill Unit", desc: "Asset valuation and condition assessment of flour mills ensuring machinery accuracy and output efficiency.", img: "/images/projects/flour.jpg" },
    { title: "Rice Mills", desc: "Valuation and capacity assessment of rice processing plants and storage units with export-grade standards.", img: "/images/projects/rice.jpg" },
  ];

  return (
    <main className="bg-[#f4f4f4] text-gray-900 py-20 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-yellow-50 to-white rounded-3xl p-10 shadow-md border border-yellow-200">
      {/* 🌟 Header Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-700">
          Our Landmark Projects
        </h1>
        <p className="text-gray-600 mt-5 text-lg max-w-3xl mx-auto">
          Discover the diverse range of{" "}
          <span className="text-yellow-600 font-semibold">Tri Star International</span> projects —
          delivering excellence, trust, and precision across Pakistan’s leading industrial sectors.
        </p>
        <div className="mt-8 h-[2px] w-48 mx-auto bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-600 rounded-full"></div>
      </motion.section>

      {/* 🏗️ Projects Grid */}
      <section className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: i * 0.03 }}
            viewport={{ once: true }}
            className="rounded-3xl shadow-xl overflow-hidden border border-yellow-300/60 hover:shadow-yellow-200 transition-all hover:-translate-y-1 bg-white"
            style={{
              backgroundImage: `url(${p.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "340px",
            }}
          >
            <div className="bg-gradient-to-t from-black/70 via-black/40 to-transparent text-white flex flex-col justify-end h-full p-8">
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-200">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent mt-24 mb-12"></div>

      <p className="text-center text-gray-600 text-sm max-w-2xl mx-auto">
        Each project reflects <span className="text-yellow-600 font-semibold">Tri Star International’s</span> 
        commitment to quality, transparency, and excellence in valuation and consulting services.
      </p>
    </main>
  );
}
