"use client";

import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-[#6F4E37] to-[#8B6F47] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Good Samaritans</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              A cozy escape in the heart of Ranchi. Where coffee meets conversations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/menu" className="hover:text-white transition">Menu</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition">Gallery</Link></li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 className="font-semibold mb-4">Café Timings</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Mon - Fri: 10 AM - 11 PM</li>
              <li>Sat - Sun: 11 AM - 12 AM</li>
              <li>Holidays: 12 PM - 11 PM</li>
              <li><span className="text-[#F8D8BC]">Happy Hours: 2-5 PM</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
                <FiPhone size={16} />
                <a href="tel:+919876543210">+91 9876543210</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
                <FiMail size={16} />
                <a href="mailto:hello@goodsamaritans.com">hello@goodsamaritans.com</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
                <FiMapPin size={16} />
                <span>Walking Street, Ranchi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/20 pt-8 flex justify-between items-center flex-wrap gap-4">
          <p className="text-sm text-white/70">
            © {currentYear} Cafe Good Samaritans. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition transform hover:scale-110"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition transform hover:scale-110"
            >
              <FaWhatsapp size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition transform hover:scale-110"
            >
              <FiTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
