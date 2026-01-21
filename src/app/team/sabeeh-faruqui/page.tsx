"use client";
import Image from "next/image";

export default function MazharPage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen py-24 px-6 text-center">
      {/* 🔹 Profile Image */}
      <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-yellow-400 shadow-lg">
        <Image
          src="/images/team/mazhar.jpg"
          alt="SYED MAZHAR IMAM ZAIDI"
          fill
          className="object-cover"
        />
      </div>

      {/* 🔹 Name */}
      <h1 className="text-5xl font-bold text-yellow-700 mb-6">
        SYED MAZHAR IMAM ZAIDI
      </h1>

      {/* 🔹 Description */}
      <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
        Sabeeh U. Faruqui is a seasoned Sr. Electrical Engineer and Technical Advisor with over 28 years
        of experience in business development, contracts management, project management, strategy
        formulation, framework development, and organizational capacity development. He has extensive
        experience in the Industrial, Power, and Banking sectors.
        <br />
        <br />
        Mr. Faruqui is proficient in Framework development (G to G and G to B), Financial and Technical
        evaluation of projects, selecting Engineering, Procurement, and Construction Contractors (EPCC),
        and monitoring of various projects’ aspects and progress.
        <br />
        <br />
        He holds a basic engineering education complemented by an MBA degree from the USA, a PMP
        (Project Management Professional) from PMI (Project Management Institute), USA, and a Certified
        Director under the Code of Corporate Governance from the Security Exchange Commission of
        Pakistan (SECP).
        <br />
        <br />
        His professional qualifications include Certified Director under the Code of Corporate Governance
        SECP Pakistan, a Project Management Professional (PMP) from Project Management Institute, USA,
        and Qualified Quality Lead Assessor/Auditor from BSI Training, UK.
      </p>
    </main>
  );
}

