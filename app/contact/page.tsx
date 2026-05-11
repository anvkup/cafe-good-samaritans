"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiInstagram,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "casual",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        occasion: "casual",
        message: "",
      });
    }, 3000);
  };

  const occasions = [
    "casual",
    "date",
    "birthday",
    "anniversary",
    "friends meetup",
    "business",
    "other",
  ];

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-[60vh] bg-gradient-to-b from-[#E8D8C4] to-[#F8F5F1] flex items-center justify-center pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C26D4F] font-medium text-sm">
              GET IN TOUCH
            </span>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-[#6F4E37] mt-4 mb-6">
              Visit Us Today
            </h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              We're excited to welcome you to our cozy corner of Ranchi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: <FiMapPin size={28} />,
                title: "Location",
                content: "Walking Street, Main Road",
                subtext: "Opposite Capitol Hill Hotel",
              },
              {
                icon: <FiPhone size={28} />,
                title: "Phone",
                content: "+91 9876543210",
                subtext: "Available 10 AM - 11 PM",
              },
              {
                icon: <FiMail size={28} />,
                title: "Email",
                content: "hello@goodsamaritans.com",
                subtext: "We reply within 2 hours",
              },
              {
                icon: <FiClock size={28} />,
                title: "Hours",
                content: "10 AM - 11 PM",
                subtext: "Open daily • Closed Mondays",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-br from-[#F8F5F1] to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition text-center border border-[#E8D8C4]"
                >
                  <div className="text-[#C26D4F] mb-4 flex justify-center">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#6F4E37] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-semibold text-[#6F4E37] mb-1">
                    {item.content}
                  </p>
                  <p className="text-sm text-[#6B6B6B]">{item.subtext}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Reservation Form */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-[#F8F5F1] to-white rounded-3xl p-8 shadow-xl border border-[#E8D8C4]"
              >
                <h2 className="text-3xl font-serif font-bold text-[#6F4E37] mb-2">
                  Reserve Your Table
                </h2>
                <p className="text-[#6B6B6B] mb-8">
                  Book ahead for your favorite time slot
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] placeholder-[#6B6B6B] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] placeholder-[#6B6B6B] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                    />
                  </div>

                  {/* Phone */}
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] placeholder-[#6B6B6B] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                  />

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                    />
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                    />
                  </div>

                  {/* Guests & Occasion */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition capitalize"
                    >
                      {occasions.map((occ) => (
                        <option key={occ} value={occ} className="capitalize">
                          {occ.charAt(0).toUpperCase() + occ.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <textarea
                    name="message"
                    placeholder="Any special requests? (optional)"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8D8C4] text-[#6F4E37] placeholder-[#6B6B6B] focus:outline-none focus:border-[#C26D4F] focus:ring-2 focus:ring-[#C26D4F]/20 transition resize-none"
                  ></textarea>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#E8D8C4] to-[#C26D4F] text-white rounded-xl font-bold text-lg hover:shadow-xl transition"
                  >
                    {submitted ? "✓ Reservation Sent!" : "Reserve Now"}
                  </motion.button>

                  {/* WhatsApp Alternative */}
                  <div className="flex items-center gap-2 text-[#6B6B6B] text-sm">
                    <div className="h-px flex-1 bg-[#E8D8C4]"></div>
                    <span>Or</span>
                    <div className="h-px flex-1 bg-[#E8D8C4]"></div>
                  </div>

                  <motion.a
                    href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20reserve%20a%20table"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg hover:bg-[#20BA5A] transition"
                  >
                    <FaWhatsapp size={24} />
                    Message on WhatsApp
                  </motion.a>
                </form>
              </motion.div>

              {/* Map & Social */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Map */}
                <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E8D8C4] h-96">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3664.234567890123!2d85.33!3d23.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzAwLjAiTiA4NcKwMTknNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Cafe Good Samaritans Location"
                  ></iframe>
                </div>

                {/* Social Links */}
                <div className="bg-gradient-to-br from-[#F8F5F1] to-white rounded-3xl p-8 shadow-xl border border-[#E8D8C4]">
                  <h3 className="text-2xl font-serif font-bold text-[#6F4E37] mb-6">
                    Follow Us
                  </h3>
                  <div className="space-y-4">
                    <motion.a
                      whileHover={{ x: 10 }}
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white hover:bg-pink-50 transition border border-[#E8D8C4]"
                    >
                      <FiInstagram size={28} className="text-pink-600" />
                      <div>
                        <p className="font-bold text-[#6F4E37]">Instagram</p>
                        <p className="text-sm text-[#6B6B6B]">
                          @cafegoodsamaritans
                        </p>
                      </div>
                    </motion.a>

                    <motion.a
                      whileHover={{ x: 10 }}
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white hover:bg-green-50 transition border border-[#E8D8C4]"
                    >
                      <FaWhatsapp size={28} className="text-[#25D366]" />
                      <div>
                        <p className="font-bold text-[#6F4E37]">WhatsApp</p>
                        <p className="text-sm text-[#6B6B6B]">
                          +91 9876543210
                        </p>
                      </div>
                    </motion.a>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-gradient-to-br from-[#6F4E37] to-[#8B6F47] text-white rounded-3xl p-8 shadow-xl">
                  <h3 className="text-2xl font-serif font-bold mb-4">Café Hours</h3>
                  <div className="space-y-2">
                    <p>Monday - Friday: 10 AM - 11 PM</p>
                    <p>Saturday - Sunday: 11 AM - 12 AM</p>
                    <p>Holidays: 12 PM - 11 PM</p>
                    <p className="text-[#E8D8C4] font-bold mt-4">
                      Happy Hours: 2 PM - 5 PM (20% Off)
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Location Info Banner */}
      <section className="py-16 bg-gradient-to-r from-[#E8D8C4] to-[#C26D4F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              Walking Street, Main Road
            </h2>
            <p className="text-lg text-white/90 mb-6">
              Opposite Capitol Hill Hotel, Ranchi, Jharkhand, India
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="https://maps.google.com/maps/search/Ranchi,+Jharkhand/@23.35,85.33,13z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-white text-[#C26D4F] rounded-full font-bold hover:bg-[#F8F5F1] transition"
            >
              Get Directions
            </motion.a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
