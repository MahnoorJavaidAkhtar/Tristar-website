"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* 🔹 Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src="/TRISTAR - LOGO-01.jpg"
            alt="TriStar Logo"
            width={160}
            height={60}
            className="object-contain"
          />
        </Link>

        {/* 🔹 Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-800 font-medium">
          <li>
            <Link
              href="/introduction"
              className="hover:text-yellow-600 transition-colors duration-300"
            >
              Introduction
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className="hover:text-yellow-600 transition-colors duration-300"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="/team"
              className="hover:text-yellow-600 transition-colors duration-300"
            >
              Team
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className="hover:text-yellow-600 transition-colors duration-300"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-yellow-700 text-white rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-500 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* 🔹 Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* 🔹 Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <ul className="flex flex-col items-center space-y-4 py-5 text-gray-800 font-medium">
            <li>
              <Link
                href="/introduction"
                className="hover:text-yellow-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Introduction
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="hover:text-yellow-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="/team"
                className="hover:text-yellow-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Team
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-yellow-600 transition"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white px-5 py-2 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-500 shadow-md hover:shadow-lg transition-all"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
