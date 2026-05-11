"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { FiArrowRight, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Home() {
  const signature = [
    { name: "White Sauce Pasta", price: "₹320", desc: "Creamy & authentic" },
    { name: "American Pizza", price: "₹450", desc: "Crispy crust perfection" },
    { name: "Paneer Makhani", price: "₹380", desc: "Rich & aromatic" },
    { name: "Cappuccino", price: "₹180", desc: "Premium espresso blend" },
  ];

  const reasons = [
    {
      icon: "☕",
      title: "Aesthetic Vibes",
      desc: "Instagram-worthy interiors with perfect lighting for memories",
    },
    {
      icon: "🪴",
      title: "Comfort Seating",
      desc: "Unique swing seating and cozy corners for you",
    },
    {
      icon: "💬",
      title: "Great Coffee",
      desc: "Premium blend for conversations that last hours",
    },
    {
      icon: "👥",
      title: "Community",
      desc: "Where Ranchi comes to unwind and connect",
    },
  ];

  const reviews = [
    {
      name: "Priya Sharma",
      text: "Best café in Ranchi! The swing seating is unique and the ambience is perfect for dates.",
      rating: 5,
    },
    {
      name: "Arjun & Neha",
      text: "Affordable, cozy, and Instagram-worthy. Spent 5 hours here and didn't want to leave!",
      rating: 5,
    },
    {
      name: "Rohit Verma",
      text: "Great coffee, amazing vibe. Staff is super friendly. Definitely coming back!",
      rating: 5,
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8F5F1] to-[#E8D8C4]/30">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-10 w-96 h-96 bg-[#C26D4F] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#E8D8C4] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block text-[#C26D4F] font-medium text-sm mb-4"
              >
                ✨ Welcome to Cafe Good Samaritans
              </motion.span>
              <h1 className="text-5xl lg:text-7xl font-serif font-bold text-[#6F4E37] mb-6 leading-tight">
                Your Cozy Corner in Ranchi
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xl text-[#6B6B6B] mb-8 leading-relaxed"
              >
                Good Food. Better Vibes. Lose yourself in our aesthetic ambience, swing seating, and the aroma of premium coffee. Where conversations flow and memories are made.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={() => window.location.href = "/menu"}
                  className="px-8 py-4 bg-gradient-to-r from-[#E8D8C4] to-[#C26D4F] text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition flex items-center justify-center gap-2"
                >
                  Explore Menu
                  <FiArrowRight size={20} />
                </button>
                <button
                  onClick={() => window.location.href = "/contact"}
                  className="px-8 py-4 border-2 border-[#C26D4F] text-[#C26D4F] rounded-full font-semibold hover:bg-[#C26D4F] hover:text-white transition flex items-center justify-center gap-2"
                >
                  Visit Us
                  <FiArrowRight size={20} />
                </button>
              </motion.div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="w-96 h-96 bg-gradient-to-br from-[#E8D8C4] to-[#C26D4F] rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-9xl mb-4">☕</div>
                  <p className="text-2xl font-serif text-white font-bold">Sip. Chill. Repeat.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#C26D4F] rounded-full flex items-start justify-center p-2">
            <motion.div className="w-1 h-2 bg-[#C26D4F] rounded-full"></motion.div>
          </div>
        </motion.div>
      </section>

      {/* Signature Dishes */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">OUR MENU</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                Signature Dishes
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {signature.map((dish, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-b from-[#F8F5F1] to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-[#E8D8C4]"
                >
                  <div className="text-5xl mb-4">🍽️</div>
                  <h3 className="font-serif text-xl font-bold text-[#6F4E37] mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] mb-4">{dish.desc}</p>
                  <p className="text-2xl font-bold text-[#C26D4F]">{dish.price}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.5}>
            <div className="text-center mt-12">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#E8D8C4] text-[#6F4E37] rounded-full font-semibold hover:bg-[#C26D4F] hover:text-white transition"
              >
                View Full Menu
                <FiArrowRight size={20} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why People Love Us */}
      <section className="py-20 bg-gradient-to-b from-[#F8F5F1] to-[#E8D8C4]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">WHY VISIT</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                Why Ranchi Loves Us
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center border border-[#E8D8C4]/50"
                >
                  <div className="text-5xl mb-4">{reason.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-[#6F4E37] mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm leading-relaxed">
                    {reason.desc}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ambience Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">AESTHETIC SPACE</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                Feel the Ambience
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <ScrollReveal>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#E8D8C4] to-[#C26D4F] rounded-2xl p-12 text-white space-y-4">
                  <h3 className="text-3xl font-serif font-bold">Swing Seating</h3>
                  <p className="text-white/90">
                    Unique aesthetic swing counters perfect for Instagram-worthy moments and comfortable hangouts.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#6B7A4F] to-[#8B9E6F] rounded-2xl p-12 text-white space-y-4">
                  <h3 className="text-3xl font-serif font-bold">Warm Lighting</h3>
                  <p className="text-white/90">
                    Soft, cinematic lighting that creates the perfect ambience for dates, hangouts, or solo moments.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#C26D4F] to-[#E8A87C] rounded-2xl p-12 text-white space-y-4">
                  <h3 className="text-3xl font-serif font-bold">Cozy Corners</h3>
                  <p className="text-white/90">
                    Thoughtfully designed spaces with plants, comfortable seating, and every corner Instagram-ready.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="h-96 bg-gradient-to-br from-[#E8D8C4] to-[#C26D4F] rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="text-8xl mb-4 animate-float">🪴</div>
                  <p className="text-2xl font-serif text-white font-bold">Aesthetic Interiors</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-gradient-to-b from-[#F8F5F1] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">TESTIMONIALS</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                What Our Guests Say
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-[#E8D8C4]"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <FiStar key={j} size={20} className="fill-[#C26D4F] text-[#C26D4F]" />
                    ))}
                  </div>
                  <p className="text-[#6B6B6B] mb-6 italic">"{review.text}"</p>
                  <p className="font-serif font-bold text-[#6F4E37]">{review.name}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-20 bg-gradient-to-r from-[#6F4E37] to-[#C26D4F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              Ready to Experience the Vibes?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book your table now and be part of Ranchi's favorite café community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="/contact"
                className="px-10 py-4 bg-white text-[#6F4E37] rounded-full font-bold text-lg hover:bg-[#F8F5F1] transition shadow-xl"
              >
                Reserve Table
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition flex items-center justify-center gap-2"
              >
                <FaWhatsapp size={24} />
                Message Us
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Location Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">OUR LOCATION</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                Visit Us Today
              </h2>
            </div>
          </ScrollReveal>

          <div className="bg-gradient-to-b from-[#E8D8C4] to-[#F8F5F1] rounded-3xl p-12 text-center">
            <h3 className="text-3xl font-serif font-bold text-[#6F4E37] mb-4">
              Walking Street, Main Road
            </h3>
            <p className="text-lg text-[#6B6B6B] mb-8">
              Opposite Capitol Hill Hotel, Ranchi, Jharkhand, India
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <p className="text-sm text-[#6B6B6B] mb-2">PHONE</p>
                <p className="text-xl font-bold text-[#6F4E37]">+91 9876543210</p>
              </div>
              <div>
                <p className="text-sm text-[#6B6B6B] mb-2">EMAIL</p>
                <p className="text-xl font-bold text-[#6F4E37]">hello@goodsamaritans.com</p>
              </div>
              <div>
                <p className="text-sm text-[#6B6B6B] mb-2">OPEN NOW</p>
                <p className="text-xl font-bold text-[#C26D4F]">10 AM - 11 PM</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-block mt-8 px-8 py-3 bg-[#C26D4F] text-white rounded-full font-semibold hover:bg-[#6F4E37] transition"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-40"
        whileHover={{ scale: 1.1 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <FaWhatsapp size={28} />
      </motion.a>
    </main>
  );
}
