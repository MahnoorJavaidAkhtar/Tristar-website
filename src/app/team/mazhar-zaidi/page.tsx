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
        Mr. Mazhar is a seasoned banking professional with over 40 years of experience in
        credit processing, risk appraisal, CAD, SAM, audit, and operations. He graduated in
        Economics from Punjab University in 1971 and began his career with M/S. Riaz Ahmad & Co.,
        Chartered Accountants. He later joined Allied Bank Ltd as MTO in 1976 and served there for
        35 years, working at managerial as well as executive levels at different locations across
        Pakistan.
        <br />
        <br />
        During his long career in banking, Mr. Zaidi has attended numerous seminars and
        workshops on different segments of the banking business and remained on the in-house
        panel of trainers on Credit & Regulatory requirements at ABL Training Academy for 15 years.
        He has also been associated with The Bank of Khyber as Regional Manager CAD, Punjab,
        where he served for 5 years after his retirement from ABL.
        <br />
        <br />
        In 2016, Mr. Zaidi joined Tristar and currently serves as its Resident Director based at the
        Head Office in Lahore. He is responsible for major assignments related to Mucaddamage,
        Valuation, Inspection of Stocks, Accounts & Recovery Departments, in addition to handling
        special assignments related to Business Promotion, Training & Official correspondence with
        Banks. Mr. Zaidi’s extensive experience and expertise make him a valuable asset to Tristar,
        and his dedication to excellence and professionalism is evident in everything he does.
      </p>
    </main>
  );
}

