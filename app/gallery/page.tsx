"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { FiHeart } from "react-icons/fi";

export default function Gallery() {
  const [liked, setLiked] = useState<string[]>([]);

  const galleryItems = [
    {
      id: 1,
      title: "Swing Seating",
      category: "ambience",
      desc: "Our signature swing counters perfect for memorable moments",
      emoji: "🎪",
      size: "large",
    },
    {
      id: 2,
      title: "Cappuccino Art",
      category: "coffee",
      desc: "Perfectly crafted coffee with latte art",
      emoji: "☕",
      size: "small",
    },
    {
      id: 3,
      title: "Pizza Goals",
      category: "food",
      desc: "Crispy crust, authentic flavors",
      emoji: "🍕",
      size: "small",
    },
    {
      id: 4,
      title: "Aesthetic Lights",
      category: "ambience",
      desc: "Warm, cinematic lighting creating the perfect mood",
      emoji: "💡",
      size: "large",
    },
    {
      id: 5,
      title: "Pasta Perfection",
      category: "food",
      desc: "Creamy white sauce pasta magic",
      emoji: "🍝",
      size: "small",
    },
    {
      id: 6,
      title: "Date Night Spot",
      category: "ambience",
      desc: "The perfect corner for romantic moments",
      emoji: "💕",
      size: "medium",
    },
    {
      id: 7,
      title: "Cold Coffee Vibes",
      category: "coffee",
      desc: "Refreshing, smooth, Instagram-worthy",
      emoji: "🥤",
      size: "medium",
    },
    {
      id: 8,
      title: "Plant Corner",
      category: "ambience",
      desc: "Natural, aesthetic, green spaces",
      emoji: "🪴",
      size: "small",
    },
    {
      id: 9,
      title: "Birthday Celebrations",
      category: "events",
      desc: "Making memories one celebration at a time",
      emoji: "🎉",
      size: "large",
    },
    {
      id: 10,
      title: "Friend Vibes",
      category: "events",
      desc: "Where best friends create best memories",
      emoji: "👥",
      size: "medium",
    },
    {
      id: 11,
      title: "Cozy Corners",
      category: "ambience",
      desc: "Every angle is perfect for Instagram",
      emoji: "✨",
      size: "small",
    },
    {
      id: 12,
      title: "Strawberry Mojito",
      category: "beverages",
      desc: "Fresh, fruity, refreshing perfection",
      emoji: "🍓",
      size: "medium",
    },
  ];

  const categories = [
    { id: "all", label: "All" },
    { id: "ambience", label: "Ambience" },
    { id: "coffee", label: "Coffee" },
    { id: "food", label: "Food" },
    { id: "beverages", label: "Beverages" },
    { id: "events", label: "Events" },
  ];

  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const toggleLike = (id: string) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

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
            <span className="text-[#C26D4F] font-medium text-sm">VISUAL JOURNEY</span>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-[#6F4E37] mt-4 mb-6">
              Gallery
            </h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              A glimpse into the cozy, aesthetic world of Cafe Good Samaritans.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 mb-16 justify-center">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    activeFilter === cat.id
                      ? "bg-[#C26D4F] text-white shadow-lg"
                      : "bg-[#F8F5F1] text-[#6F4E37] hover:bg-[#E8D8C4]"
                  }`}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Masonry Gallery */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.05 }}
                className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer group ${
                  item.size === "large"
                    ? "md:col-span-2 md:row-span-2"
                    : item.size === "medium"
                      ? "md:row-span-2"
                      : ""
                }`}
              >
                <motion.div
                  className="relative h-80 md:h-96 bg-gradient-to-br from-[#E8D8C4] to-[#C26D4F] flex items-center justify-center overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Background decoration */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-black rounded-full blur-3xl"></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 text-center text-white">
                    <div className="text-8xl md:text-9xl mb-4">{item.emoji}</div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/90 mb-4">{item.desc}</p>

                    {/* Like Button */}
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleLike(item.id.toString())}
                      className="p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition"
                    >
                      <FiHeart
                        size={24}
                        className={`transition ${
                          liked.includes(item.id.toString())
                            ? "fill-red-500 text-red-500"
                            : "text-white"
                        }`}
                      />
                    </motion.button>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/50 backdrop-blur opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-6"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <p className="text-white text-sm font-medium">
                      {liked.includes(item.id.toString())
                        ? "You loved this!"
                        : "Double tap to love"}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-purple-500 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              Follow Us on Instagram
            </h2>
            <p className="text-xl text-white/90 mb-8">
              For more café aesthetics, behind-the-scenes, and exclusive content!
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="https://instagram.com/cafegoodsamaritans"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-white text-pink-600 rounded-full font-bold text-lg hover:bg-pink-50 transition shadow-xl"
            >
              @cafegoodsamaritans
            </motion.a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
