"use client";
import Image from "next/image";

export default function IbrahimAminPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen py-24 px-6 text-center">
      {/* 🔹 Profile Image */}
      <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-yellow-400 shadow-lg">
        <Image
          src="/images/team/ibrahim.jpg"
          alt="Ibrahim Amin"
          fill
          className="object-cover"
        />
      </div>

      {/* 🔹 Name */}
      <h1 className="text-5xl font-bold text-yellow-700 mb-6">IBRAHIM AMIN</h1>

      {/* 🔹 Description */}
      <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
        Introducing Ibrahim Amin, a visionary entrepreneur with a successful track record in the financial services
        sector. As the Founder and Chairman of Dellsons Group and TriStar International, he has established himself
        as a prominent figure in the industry. Dellsons Conferences, a subsidiary of the group, has been organizing
        flagship events such as the Financial Crime and Digital Payment Summit for years.
        <br />
        <br />
        With over a decade of experience in valuation, consultancy, training, and events, Ibrahim Amin has made
        significant contributions to the banking and financial sectors. He has developed innovative IT projects,
        including the “E Bot solution” and “Commodity Pricing Portal”, which have helped streamline processes and
        improve efficiency.
        <br />
        <br />
        As a Co-Founder & Chairman of the Pakistan Freelancers Association (PAFLA), he has been working tirelessly
        to increase remittances and promote self-employment opportunities for the youth of Pakistan. His passion
        for empowering emerging freelancers has been instrumental in resolving payment issues in the country.
        <br />
        <br />
        Ibrahim Amin is known for his collaborative approach and actively supports other prominent
        associations and organizations to build synergy in the industry. His unwavering dedication to excellence and
        commitment to social responsibility has earned him a reputation as a respected leader in the business
        community.
      </p>
    </main>
  );
}

