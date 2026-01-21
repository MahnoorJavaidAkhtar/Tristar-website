"use client";
import Image from "next/image";

export default function KashifPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen py-24 px-6 text-center">
      {/* 🔹 Profile Image */}
      <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-yellow-400 shadow-lg">
        <Image
          src="/images/team/kashif.jpg"
          alt="M. Kashif Hussain"
          fill
          className="object-cover"
        />
      </div>

      {/* 🔹 Name */}
      <h1 className="text-5xl font-bold text-yellow-700 mb-6">M. KASHIF HUSSAIN</h1>

      {/* 🔹 Description */}
      <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
        Muhammad Kashif Hussain is a highly professional individual with over 15 years of extensive
        experience in the engineering industry. Throughout his career, he has assumed various
        senior roles within reputable organizations, showcasing his expertise in project management, design,
        fabrication, and installation of equipment and structures across diverse sectors, including oil and gas,
        manufacturing, and construction.
        <br />
        <br />
        Having held significant positions at HI-TEK Manufacturing Pvt Ltd. and Olympia Chemical Pvt Ltd.,
        Muhammad Kashif has consistently demonstrated exceptional project management skills and
        technical proficiency. His impressive portfolio includes the successful completion of notable
        projects for esteemed clients such as Sui Southern Gas Co., Nestle Pakistan, Siemens Pakistan, and OMV
        Pakistan, among others. Renowned for his unwavering commitment to excellence and his ability to
        deliver high-quality engineering solutions, Muhammad Kashif is highly regarded within the industry
        for his track record of driving successful project outcomes.
      </p>
    </main>
  );
}
