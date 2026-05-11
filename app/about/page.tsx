"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  const team = [
    { role: "Founder & Vision", name: "Rahul Sharma", desc: "Passionate about café culture" },
    { role: "Operations Head", name: "Priya Singh", desc: "Ensures perfect service every time" },
    { role: "Head Chef", name: "Arjun Mehta", desc: "Culinary excellence & innovation" },
  ];

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-[70vh] bg-gradient-to-b from-[#E8D8C4] to-[#F8F5F1] flex items-center justify-center pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C26D4F] font-medium text-sm">OUR STORY</span>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-[#6F4E37] mt-4 mb-6">
              More Than Just Coffee
            </h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Cafe Good Samaritans is a cozy little escape in the heart of Ranchi where people come together over coffee, comfort food, conversations, and memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-6">
                <h2 className="text-4xl font-serif font-bold text-[#6F4E37]">
                  Our Journey Started with a Dream
                </h2>
                <p className="text-[#6B6B6B] leading-relaxed">
                  What began as a simple dream to create a cozy café where everyone felt welcome has grown into Ranchi's favorite hangout spot. We believe in the power of good conversations over good coffee.
                </p>
                <p className="text-[#6B6B6B] leading-relaxed">
                  Every swing, every light, every corner of Cafe Good Samaritans has been thoughtfully designed to make you feel at home. We're not just serving food and beverages; we're creating experiences.
                </p>
                <p className="text-[#6B6B6B] leading-relaxed">
                  From college students seeking a study haven to couples looking for their perfect date spot, from friends celebrating milestones to solo travelers finding their tribe – everyone finds their place here.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="h-96 bg-gradient-to-br from-[#E8D8C4] to-[#C26D4F] rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-9xl mb-4">☕</div>
                  <p className="text-2xl font-serif text-white font-bold">Good Stories</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-[#F8F5F1] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">OUR VALUES</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                What We Stand For
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "💚",
                title: "Warmth & Welcome",
                desc: "Every guest is family. We create an atmosphere where you feel embraced and valued.",
              },
              {
                icon: "🎨",
                title: "Aesthetic Excellence",
                desc: "Beauty in every detail. From our interiors to our presentation, we believe in creating Instagram moments.",
              },
              {
                icon: "⭐",
                title: "Quality & Authenticity",
                desc: "Real ingredients, real flavors, real experiences. No shortcuts, just pure café culture.",
              },
            ].map((value, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center border border-[#E8D8C4]"
                >
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-[#6F4E37] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{value.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">SPECIAL FEATURES</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                What Makes Us Unique
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            {[
              {
                title: "🪴 Aesthetic Interiors",
                desc: "Every corner is designed to be beautiful. Minimalist yet warm, modern yet cozy. Plants, soft lighting, and thoughtfully curated décor create a cinematic eating experience.",
              },
              {
                title: "🎪 Unique Swing Seating",
                desc: "Our signature swing counters have become legendary in Ranchi. Perfect for photos, perfect for conversations. A café experience unlike any other.",
              },
              {
                title: "☕ Premium Coffee & Beverages",
                desc: "We source quality beans and craft each cup with care. From cappuccino to cold brew, every sip tells a story of our commitment to excellence.",
              },
              {
                title: "🍝 Affordable Comfort Food",
                desc: "Authentic Italian snacks, pizzas, pastas, and more. Gourmet flavors at prices that don't hurt your pocket. Because good food should be accessible.",
              },
              {
                title: "❤️ Community-Centric Vibe",
                desc: "We're not just a café; we're a gathering place. Birthdays, anniversaries, study sessions, first dates – we're the backdrop to your best moments.",
              },
              {
                title: "📸 Instagram-Worthy Everything",
                desc: "From our aesthetic corners to our beautifully plated dishes, everything here is designed for those perfect social media moments.",
              },
            ].map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <motion.div
                  className="bg-gradient-to-r from-[#F8F5F1] to-white rounded-2xl p-8 shadow-lg border border-[#E8D8C4] hover:shadow-xl transition"
                  whileHover={{ x: 10 }}
                >
                  <h3 className="text-2xl font-serif font-bold text-[#6F4E37] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#6B6B6B] leading-relaxed">{feature.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#F8F5F1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[#C26D4F] font-medium text-sm">OUR TEAM</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#6F4E37] mt-2">
                Meet the People Behind the Magic
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition border border-[#E8D8C4]"
                >
                  <div className="h-48 bg-gradient-to-br from-[#E8D8C4] to-[#C26D4F] flex items-center justify-center">
                    <div className="text-6xl">👤</div>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-sm font-medium text-[#C26D4F] mb-2">{member.role}</p>
                    <h3 className="font-serif text-2xl font-bold text-[#6F4E37] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-[#6B6B6B]">{member.desc}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[#6F4E37] to-[#C26D4F] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              Join Our Growing Community
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Experience the warmth, the aesthetics, and the vibes that make Cafe Good Samaritans special.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => window.location.href = "/contact"}
              className="px-10 py-4 bg-white text-[#6F4E37] rounded-full font-bold text-lg hover:bg-[#F8F5F1] transition shadow-xl"
            >
              Visit Us Today
            </motion.button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
