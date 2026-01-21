"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function TeamPage() {
  return (
    <main className="relative bg-white text-gray-900 min-h-screen py-20 px-6 overflow-hidden bg-gradient-to-b from-yellow-50 to-white rounded-3xl p-10 shadow-md border border-yellow-200">
      {/* 🌟 Page Header */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-4xl mx-auto mb-20 relative z-10"
      >
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 drop-shadow-[0_0_20px_rgba(255,235,150,0.3)]">
          Our Team
        </h1>
        <p className="mt-6 text-gray-700 text-lg md:text-xl leading-relaxed">
          The strength of{" "}
          <span className="text-yellow-700 font-semibold">Tri Star International</span>{" "}
          lies in its people — dedicated, visionary, and driven by excellence.
        </p>
      </motion.section>

      {/* 🏆 CORE TEAM */}
      <section className="relative z-10 max-w-6xl mx-auto text-center mb-24">
        <h2 className="text-4xl font-bold text-yellow-700 mb-12">Meet Our Core Team</h2>
        <div className="grid md:grid-cols-2 gap-10 justify-center">
          {[
            {
              name: "Ibrahim Amin",
              img: "/images/team/ibrahim.jpg",
              titles: [
                "Founder & Chairman, Tri Star International",
                "Founder & Chairman, Dellsons Group",
                "Co-Founder & Chairman, Pakistan Freelancer Association (PAFLA)",
              ],
              link: "/team/ibrahim-amin",
            },
            {
              name: "Hassan Ahmed",
              img: "/images/team/hassan.jpg",
              titles: ["Group Executive Director"],
              link: "/team/hassan-ahmed",
            },
            {
              name: "SYED MAZHAR IMAM ZAIDI",
              img: "/images/team/mazhar.jpg",
              titles: ["Group Executive Director"],
              link: "/team/mazhar-zaidi",
            },
            {
              name: "SABEEH U. FARUQUI",
              img: "/images/team/sabeeh.jpg",
              titles: ["Sr. Electrical Engineer & Technical Advisor"],
              link: "/team/sabeeh-faruqui",
            },
            {
              name: "MALIK ZEESHAN ALI",
              img: "/images/team/zeeshan.jpg",
              titles: ["Chief Operating Officer"],
              link: "/team/zeeshan-ali",
            },
            {
              name: "M. KASHIF HUSSAIN",
              img: "/images/team/kashif.jpg",
              titles: ["Director"],
              link: "/team/kashif-hussain",
            },
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden border border-yellow-200 p-8 hover:border-yellow-500 transition-all duration-700 hover:shadow-xl hover:shadow-yellow-100"
            >
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-2 ring-yellow-300 group-hover:ring-yellow-500 transition-all duration-500">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <h3 className="text-2xl font-bold text-yellow-700 mb-3">
                {member.name}
              </h3>
              {member.titles.map((t, idx) => (
                <p key={idx} className="text-gray-700 text-sm leading-relaxed">
                  {t}
                </p>
              ))}

              <Link
                href={member.link}
                className="inline-block mt-6 px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-400 transition duration-300 shadow-md hover:shadow-yellow-200"
              >
                See More →
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 💼 MANAGEMENT TEAM */}
      <section className="relative z-10 max-w-6xl mx-auto text-center mb-24">
        <h2 className="text-4xl font-bold text-yellow-700 mb-12">
          Our Management Team
        </h2>

        <div className="grid md:grid-cols-2 gap-10 justify-center">
          {[
            {
              name: "Shiraz Azam",
              img: "/images/team/shiraz.jpg",
              titles: ["Chief Executive Officer"],
            },
            {
              name: "Zeeshan Aslam Malik",
              img: "/images/team/zeeshan2.jpg",
              titles: ["Director Business"],
            },
            {
              name: "Zahida Memon",
              img: "/images/team/zahida.jpg",
              titles: ["Company Secretary"],
            },
            {
              name: "Yousuf Ejaz",
              img: "/images/team/yousuf.jpg",
              titles: ["HOD C & F"],
            },
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden border border-yellow-200 p-8 hover:border-yellow-500 transition-all duration-700 hover:shadow-xl hover:shadow-yellow-100"
            >
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-2 ring-yellow-300 group-hover:ring-yellow-500 transition-all duration-500">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <h3 className="text-2xl font-bold text-yellow-700 mb-3">
                {member.name}
              </h3>
              {member.titles.map((t, idx) => (
                <p key={idx} className="text-gray-700 text-sm leading-relaxed">
                  {t}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 👔 PROFESSIONAL TEAM */}
<section className="relative z-10 max-w-6xl mx-auto text-center">
  <h2 className="text-4xl font-bold text-yellow-700 mb-12">
    Our Professional Team
  </h2>

  <div className="grid md:grid-cols-2 gap-6 justify-center bg-gradient-to-b from-yellow-50 to-white rounded-3xl p-10 shadow-md border border-yellow-200">
    {[
      { name: "Zeeshan Ali", title: "Chief Operating Officer", gender: "male" },
      { name: "Muhammad Qasim", title: "HOD Multan", gender: "male" },
      { name: "Muhammad Asif", title: "Rider", gender: "male" },
      { name: "Usama Shafiq", title: "Computer Operator", gender: "male" },
      { name: "Faheem Ur Rehman", title: "Operation Manager (South)", gender: "male" },
      { name: "Huzaifa Baig", title: "Surveyor", gender: "male" },
      { name: "Fiza Bibi", title: "Coordinator", gender: "female" },
      { name: "Maryam Khalid", title: "Marketing Executive", gender: "female" },
      { name: "Maham Aslam", title: "Asst Manager SMM", gender: "female" },
      { name: "Mahnoor Javaid", title: "Asst Manager External Relations", gender: "female" },
      { name: "Prianka Rani", title: "Graphic Designer", gender: "female" },
      { name: "Jiya Junaid", title: "Finance Head", gender: "female" },
      { name: "Aimon Sultan", title: "Accounts Officer", gender: "female" },
      { name: "Rimsha Hanif", title: "Asst Project & Partnership", gender: "female" },
      { name: "Iqra Aslam", title: "Civil Engineer", gender: "female" },
      { name: "Nabeha Yousaf", title: "Accounts Assistant", gender: "female" },
      { name: "Muhammad Babar", title: "Surveyor", gender: "male" },
      { name: "Hamid Hussain", title: "Rider", gender: "male" },
      { name: "Athar Hussain", title: "Surveyor", gender: "male" },
      { name: "Zakir Sheikh", title: "Surveyor", gender: "male" },
      { name: "Hunain-Bin-Sohail", title: "Graphic Designer", gender: "male" },
      { name: "Usama-Bin-Ejaz", title: "Data Scientist", gender: "male" },
      { name: "Nadeem Ahmed", title: "Peon", gender: "male" },
      { name: "Omer Farooq", title: "Rider", gender: "male" },
      { name: "Manar Gulzai", title: "Partnership Executive", gender: "male" },
      { name: "Moosa Khan", title: "Accounts Officer", gender: "male" },
      { name: "Saad Ali", title: "Executive Assistant IB SD", gender: "male" },
      { name: "Faisal Tanveer", title: "IT Head", gender: "male" },
      { name: "Syed Mazhar Imam Zaidi", title: "Resident Director", gender: "male" },
      { name: "Muhammad Sheraz Azam", title: "G M Operation", gender: "male" },
      { name: "Asim Farooq", title: "Head Musadam North", gender: "male" },
      { name: "M. Usama Amjad", title: "Project Manager", gender: "male" },
      { name: "Muhammad Usman Khalid", title: "Asst Manager", gender: "male" },
      { name: "Asif Farooq", title: "ICS Manager", gender: "male" },
      { name: "Muhammad Sajid Amir", title: "Accounts Manager", gender: "male" },
      { name: "Ahmed Hassan", title: "Assistant", gender: "male" },
      { name: "Imran Sarwar Khan", title: "Assistant", gender: "male" },
      { name: "Shameer Khan", title: "Office Assistant", gender: "male" },
      { name: "Saad", title: "Office Assistant", gender: "male" },
      { name: "Muhammad Asif Hameed", title: "Auditor", gender: "male" },
      { name: "Muhammad Usman", title: "Multan Office Incharge", gender: "male" },
      { name: "Syed Adnan Hussain Jilani", title: "Head Valuation", gender: "male" },
      { name: "Taheem Hussain", title: "Surveyor", gender: "male" },
      { name: "Muhammad Asad", title: "Surveyor", gender: "male" },
      { name: "Abdul Rehman Khokhar", title: "Rider", gender: "male" },
      { name: "Moen ul Hassan", title: "Office Boy", gender: "male" },
      { name: "Muhammad Nabeel", title: "Electrical Engineer", gender: "male" },
      { name: "Muhammad Kashif Hussain", title: "Chemical Engineer", gender: "male" },
      { name: "Kamran Hafeez Chohan", title: "Civil Engineer", gender: "male" },
      { name: "Muhammad Irfan", title: "Architect", gender: "male" },
      { name: "Muhammad Hamza", title: "Mechanical Engineer", gender: "male" },
      { name: "Hafiz Muhammad Salman Dar", title: "Mechanical Engineer", gender: "male" },
      { name: "Ghulam Mustafa", title: "Manager", gender: "male" },

      // 🆕 Newly added Engineers
      { name: "Syed Iqbal Hussain Bukhari", title: "Engineer", gender: "male" },
      { name: "Syed Muhammad Uzair Abbas Bukhari", title: "Engineer", gender: "male" },
      { name: "Syed Muhammad Anas Bukhari", title: "Engineer", gender: "male" },
      { name: "Syed Zain Hassan Bukhari", title: "Engineer", gender: "male" },
      { name: "Syed Muhammad Umair Abbas", title: "Engineer", gender: "male" },
      { name: "Muhammad Mohid Ayyaz Khan", title: "Engineer", gender: "male" },
      { name: "Muhammad Hamza Saleem", title: "Engineer", gender: "male" },
    ].map((member, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: i * 0.02 }}
        viewport={{ once: true }}
        className="p-4 border border-yellow-100 rounded-2xl bg-white hover:bg-yellow-50 hover:shadow-md transition-all duration-300 flex flex-col items-center"
      >
        <div className="text-3xl mb-3">
          {member.gender === "female" ? "👩‍💼" : "👨‍💼"}
        </div>
        <h3 className="text-xl font-bold text-yellow-700">{member.name}</h3>
        <p className="text-gray-700 text-sm">{member.title}</p>
      </motion.div>
    ))}
  </div>
</section>


      {/* 🌈 Divider */}
      <div className="mt-28 h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50"></div>
    </main>
  );
}



