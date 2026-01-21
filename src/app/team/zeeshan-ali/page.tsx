"use client";
import Image from "next/image";

export default function ZeeshanAliPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen py-24 px-6 text-center">
      {/* 🔹 Profile Image */}
      <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-yellow-400 shadow-lg">
        <Image
          src="/images/team/zeeshan2.jpg"
          alt="MALIK ZEESHAN ALI"
          fill
          className="object-cover"
        />
      </div>

      {/* 🔹 Name */}
      <h1 className="text-5xl font-bold text-yellow-700 mb-6">
        MALIK ZEESHAN ALI
      </h1>

      {/* 🔹 Description */}
      <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
        Zeeshan Malik is a highly seasoned professional with over 20 years of extensive experience in the
        valuation industry. Throughout his distinguished career, he has held various senior positions within
        renowned organizations, demonstrating his expertise across a wide spectrum of valuation projects.
        <br />
        <br />
        His specialization includes Industrial, Residential, Commercial, Retail, Agricultural, Specialized, Equity
        & Commodities, and Telecommunication valuations, spanning diverse sectors such as textile units,
        sugar mills, cotton mills, feed mills, rice mills, flour mills, hotels, cement factories, oil and gas, steel
        mills, power sector, airports, pharmaceuticals, and plastic units.
        <br />
        <br />
        During his tenure of more than 15 years at Tristar, Zeeshan Malik has consistently exhibited
        exceptional project management skills and technical proficiency. His illustrious portfolio features the
        successful completion of significant projects for prestigious clients including Jinnah International
        Airport, Maple Leaf Cement, Fuji Fertilizer Company, Naveena Textile Mills, Ramzan Sugar Mills, Punjab
        Beverages, Pakistan Cables, PC Hotel, Muridke Rene Oill Mills (Pvt) Ltd, among others.
        <br />
        <br />
        Renowned for his unwavering dedication to excellence and his ability to deliver meticulous asset
        valuations, Zeeshan Malik is highly esteemed within the industry for consistently achieving successful
        outcomes in valuation projects.
      </p>
    </main>
  );
}

