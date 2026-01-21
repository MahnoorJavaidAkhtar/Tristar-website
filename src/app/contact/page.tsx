"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [data, setData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✨ Thank you! Your message has been sent (Demo).");
    setData({ name: "", email: "", subject: "", message: "" });
  };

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
          Contact Us
        </h1>
        <p className="text-gray-600 mt-5 text-lg max-w-3xl mx-auto">
          Get in touch with{" "}
          <span className="text-yellow-600 font-semibold">Tri Star International</span> — 
          we’re here to help you with valuation, inspection, and advisory services across Pakistan.
        </p>
        <div className="mt-8 h-[2px] w-48 mx-auto bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-600 rounded-full"></div>
      </motion.section>

     {/* 🏢 Head + Sub Head Offices */}
<section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 mb-28 items-stretch">
  {/* Head Office — Lahore */}
  <div
    className="rounded-3xl shadow-2xl overflow-hidden border border-yellow-300/60 flex flex-col justify-end"
    style={{
      backgroundImage: "url('/images/lahore-bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "400px",
    }}
  >
    <div className="bg-gradient-to-t from-black/70 via-black/40 to-transparent text-white p-10 h-full flex flex-col justify-end">
      <h2 className="text-3xl font-bold text-yellow-400 mb-3">Head Office — Lahore</h2>
      <p><strong>📍 Address:</strong> Suit #17, 3rd Floor, Davis Heights, 38-Davis Road, Lahore</p>
      <p><strong>✉️ Emails:</strong> tristar@tristarint.net, & valuation.tristar@gmail.com</p>
      <p className="mt-2"><strong>👤 MANAGEMENT</strong> — 03225480000</p>
      <p className="mt-2"><strong>👤 SYED ADNAN JILANI</strong> — 03002081119</p>
      <p><strong>👤 MALIK ZEESHAN ALI</strong> — 03002081118</p>
    </div>
  </div>

  {/* Sub Head Office — Karachi */}
  <div
    className="rounded-3xl shadow-2xl overflow-hidden border border-yellow-300/60 flex flex-col justify-end"
    style={{
      backgroundImage: "url('/images/karachi-bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "400px",
    }}
  >
    <div className="bg-gradient-to-t from-black/70 via-black/40 to-transparent text-white p-10 h-full flex flex-col justify-end">
      <h2 className="text-3xl font-bold text-yellow-400 mb-3">Sub Head Office — Karachi</h2>
      <p><strong>📍 Address:</strong> Room No. 804, 8th Floor, Saima Trade Tower B, I.I. Chundrigar Road, Karachi</p>
      <p><strong>✉️ Emails:</strong> tristar@tristarint.net, & valuation.tristar@gmail.com</p>
      <p className="mt-2"><strong>👤 MANAGEMENT</strong> — 03225300000</p>
      <p className="mt-2"><strong>👤 FAHEEM-UR-REHMAN</strong> — 03002081112</p>
      <p className="mt-2"><strong>👤 ZEESHAN ALI</strong> — 03002081118</p>
    </div>
  </div>
</section>

      {/* ✨ Divider */}
      <div className="h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent mb-20"></div>

     {/* 🏙 Branch Offices */}
<section className="max-w-7xl mx-auto text-center mb-28">
  <h2 className="text-4xl font-bold text-yellow-700 mb-12">
    Branch Offices in Other Cities
  </h2>

  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {[
      {
        city: "Multan",
        address: "Orchard Plaza, Street No. 2 Gulgasht, Katchery Road Chowk, Old Bahawalpur Road, Multan",
        email: "valuation.tristar@gmail.com",
        bg: "/images/multan-bg.jpg",
      },
      {
        city: "Rawalpindi",
        address: "House No 12 Lane No 1, Chaklala Scheme 3, Rawalpindi",
        email: "valuation.tristar@gmail.com",
        bg: "/images/rawalpindi-bg.jpg",
      },
      {
        city: "Faisalabad",
        address: "Office No. 9, 2nd Floor, Faisal Chambers, Susan Road, Madina Town, Faisalabad",
        email: "valuation.tristar@gmail.com",
        bg: "/images/faisalabad-bg.jpg",
      },
      {
        city: "Gujranwala",
        address: "2nd Floor, Al-Fateh Plaza, GT Road, Near Bank Alfalah, Gujranwala",
        email: "valuation.tristar@gmail.com",
        bg: "/images/gujranwala-bg.jpg",
      },
      {
        city: "Abbottabad",
        address: "Noor Building, Near Tehsil Gate, Abbottabad",
        email: "valuation.tristar@gmail.com",
        bg: "/images/abbottabad-bg.jpg",
      },
      {
        city: "Sukkur",
        address: "C-19/322 Model Town, Opposite Larkana High School, Sukkur",
        email: "valuation.tristar@gmail.com",
        bg: "/images/sukkur-bg.jpg",
      },
      {
        city: "Hyderabad",
        address: "Office 102, Al-Khair Heights, Noor Chamber, Auto Bahn Road, Hyderabad",
        email: "valuation.tristar@gmail.com",
        bg: "/images/hyderabad-bg.jpg",
      },
      {
        city: "Gilgit",
        address: "Jutial, Near Army Public School, Gilgit",
        email: "valuation.tristar@gmail.com",
        bg: "/images/gilgit-bg.jpg",
      },
    ].map((b, i) => (
      <div
        key={i}
        className="rounded-2xl shadow-lg overflow-hidden border border-yellow-300/60 hover:shadow-yellow-200 transition-all hover:-translate-y-1 flex flex-col justify-end"
        style={{
          backgroundImage: `url(${b.bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "280px",
        }}
      >
        <div className="bg-gradient-to-t from-black/75 via-black/40 to-transparent h-full flex flex-col justify-end p-6 text-white text-left">
          <h3 className="text-2xl font-semibold text-yellow-400 mb-2 leading-snug">{b.city}</h3>
          <p className="text-sm leading-relaxed mb-1 break-words">{b.address}</p>
          <p className="text-sm text-yellow-300 leading-relaxed break-words">
            Email: {b.email}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* ✉️ GET IN TOUCH FORM */}
      <section className="max-w-3xl mx-auto bg-gradient-to-br from-white to-gray-50 border border-yellow-200 rounded-3xl shadow-xl p-10 md:p-12 hover:shadow-2xl transition text-center">
        <h2 className="text-4xl font-bold mb-3">
          Get in <span className="text-yellow-600">Touch</span>
        </h2>
        <p className="text-gray-500 mb-8 text-sm md:text-base">
          We’d love to hear from you — please fill out the form below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {["name", "email", "subject"].map((field, i) => (
            <div key={i}>
              <label className="block text-gray-700 text-sm font-medium mb-2 capitalize">{field}</label>
              <input
                name={field}
                value={(data as any)[field]}
                onChange={handleChange}
                type={field === "email" ? "email" : "text"}
                placeholder={`Enter your ${field}`}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:outline-none transition shadow-sm hover:shadow-md"
                required={field !== "subject"}
              />
            </div>
          ))}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={data.message}
              onChange={handleChange}
              rows={5}
              placeholder="Write your message..."
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:outline-none transition shadow-sm hover:shadow-md"
              required
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center px-10 py-3 text-lg font-semibold text-black rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-400 shadow-md hover:shadow-yellow-200 transition-all duration-500"
            >
              Send Message ✉️
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}