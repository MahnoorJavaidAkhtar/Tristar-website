"use client";
import Image from "next/image";

export default function HassanAhmedPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen py-24 px-6 text-center">
      {/* 🔹 Profile Image */}
      <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-yellow-400 shadow-lg">
        <Image
          src="/images/team/hassan.jpg"
          alt="Hassan Ahmed"
          fill
          className="object-cover"
        />
      </div>

      {/* 🔹 Name */}
      <h1 className="text-5xl font-bold text-yellow-700 mb-6">HASSAN AHMED</h1>

      {/* 🔹 Description */}
      <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
        Mr. Hasan Ahmed is a seasoned financial management executive with over 20 years of experience in
        finance and operations management across local and global organizations. Currently serving as the
        Group Executive Director, Mr. Ahmed has proven his ability to streamline business operations, drive
        growth, increase efficiency, and enhance bottom-line profits in diverse cross-cultural environments
        and industries.
        <br />
        <br />
        He has demonstrated extensive experience and qualifications in developing and implementing
        financial controls and processes, productivity improvements, and change management expertise.
        Mr. Ahmed is also recognized for his remarkable leadership, communication, and interpersonal skills
        that enable him to interact with all levels of staff and management.
        <br />
        <br />
        Moreover, Mr. Ahmed has established in-depth connectivity with key financial institutions and DFIs,
        along with strong interaction with key players in the Capital Market. He is quite familiar with all types
        of financial transactions, including syndication & Islamic Finance. Over the years, he has successfully
        delivered in challenging environments and arranged funding for various organizations for working
        capital and term loans for both ongoing and Greenfield projects. In addition to his role as Group
        Executive Director, Mr. Ahmed is a member of the American Institute of Certified Public Accountants
        and a Certified Director under the code of Corporate Governance of SECP.
      </p>
    </main>
  );
}

