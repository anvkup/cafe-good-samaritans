"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { FiFilter } from "react-icons/fi";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("coffee");

  const menuItems = {
    coffee: [
      { name: "Cappuccino", price: "₹180", desc: "Creamy espresso perfection" },
      { name: "Latte", price: "₹170", desc: "Rich and smooth" },
      { name: "Americano", price: "₹150", desc: "Pure espresso power" },
      { name: "Cold Coffee", price: "₹220", desc: "Chilled perfection" },
      { name: "Iced Coffee", price: "₹200", desc: "Refreshing morning" },
      { name: "Mocha", price: "₹200", desc: "Coffee + chocolate love" },
    ],
    pizza: [
      { name: "American Pizza", price: "₹450", desc: "Classic with pepperoni" },
      { name: "Paneer Makhani Pizza", price: "₹380", desc: "Rich & creamy" },
      { name: "Veg Pizza", price: "₹320", desc: "Fresh vegetables" },
      { name: "BBQ Chicken Pizza", price: "₹480", desc: "Smoky flavors" },
      { name: "Margherita Pizza", price: "₹300", desc: "Simple & authentic" },
    ],
    pasta: [
      { name: "White Sauce Pasta", price: "₹320", desc: "Creamy & authentic" },
      { name: "Red Sauce Pasta", price: "₹300", desc: "Tangy & delicious" },
      { name: "Pesto Pasta", price: "₹340", desc: "Herby goodness" },
      { name: "Cheese Pasta", price: "₹310", desc: "Comfort in a bowl" },
    ],
    burgers: [
      { name: "Cheese Burger", price: "₹200", desc: "Classic & delicious" },
      { name: "Paneer Burger", price: "₹180", desc: "Vegetarian delight" },
      { name: "Double Patty Burger", price: "₹250", desc: "Extra meat" },
      { name: "Spicy Burger", price: "₹220", desc: "Heat on your plate" },
    ],
    sandwiches: [
      { name: "Cheese Sandwich", price: "₹80", desc: "Golden & melty" },
      { name: "Paneer Sandwich", price: "₹100", desc: "Soft tofu joy" },
      { name: "Grilled Veggie Sandwich", price: "₹110", desc: "Fresh & crispy" },
      { name: "Chicken Sandwich", price: "₹140", desc: "Juicy & tender" },
    ],
    mojitos: [
      { name: "Strawberry Mojito", price: "₹150", desc: "Sweet & refreshing" },
      { name: "Mint Mojito", price: "₹120", desc: "Classic cool" },
      { name: "Mango Mojito", price: "₹150", desc: "Tropical vibes" },
      { name: "Passion Fruit Mojito", price: "₹160", desc: "Exotic flavor" },
    ],
    shakes: [
      { name: "Chocolate Shake", price: "₹180", desc: "Rich & indulgent" },
      { name: "Strawberry Shake", price: "₹170", desc: "Fruity bliss" },
      { name: "Vanilla Shake", price: "₹160", desc: "Classic smooth" },
      { name: "Oreo Shake", price: "₹200", desc: "Cookie lover's dream" },
    ],
  };

  const categories = [
    { id: "coffee", label: "Coffee", icon: "☕" },
    { id: "pizza", label: "Pizza", icon: "🍕" },
    { id: "pasta", label: "Pasta", icon: "🍝" },
    { id: "burgers", label: "Burgers", icon: "🍔" },
    { id: "sandwiches", label: "Sandwiches", icon: "🥪" },
    { id: "mojitos", label: "Mojitos", icon: "🍹" },
    { id: "shakes", label: "Shakes", icon: "🥤" },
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
            <span className="text-[#C26D4F] font-medium text-sm">CULINARY EXCELLENCE</span>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-[#6F4E37] mt-4 mb-6">
              Our Menu
            </h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Crafted with love, served with warmth. Every dish tells a story of authentic flavors and premium ingredients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <FiFilter className="text-[#C26D4F]" size={20} />
              <span className="text-sm font-medium text-[#6B6B6B]">Category:</span>
            </div>
            <div className="flex flex-wrap gap-3 mb-16">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? "bg-[#C26D4F] text-white shadow-lg"
                      : "bg-[#F8F5F1] text-[#6F4E37] hover:bg-[#E8D8C4]"
                  }`}
                >
                  {cat.icon} {cat.label}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Menu Items Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <ScrollReveal>
              {menuItems[activeCategory as keyof typeof menuItems]?.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-br from-[#F8F5F1] to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-[#E8D8C4]"
                >
                  <div className="text-4xl mb-4">🍽️</div>
                  <h3 className="font-serif text-xl font-bold text-[#6F4E37] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] mb-4">{item.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-[#C26D4F]">{item.price}</span>
                    <button className="px-4 py-2 bg-[#E8D8C4] text-[#6F4E37] rounded-full text-sm font-medium hover:bg-[#C26D4F] hover:text-white transition">
                      Order
                    </button>
                  </div>
                </motion.div>
              ))}
            </ScrollReveal>
          </motion.div>
        </div>
      </section>

      {/* Dietary Info */}
      <section className="py-20 bg-gradient-to-b from-[#F8F5F1] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-[#6F4E37]">
                Dietary Preferences
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "🌱", label: "Vegetarian Options" },
              { icon: "🌾", label: "Vegan Friendly" },
              { icon: "🥛", label: "Dairy Free" },
              { icon: "⚡", label: "No Preservatives" },
            ].map((diet, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center border border-[#E8D8C4]"
                >
                  <div className="text-5xl mb-4">{diet.icon}</div>
                  <p className="font-serif font-bold text-[#6F4E37]">{diet.label}</p>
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
              Ready to Taste the Magic?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Visit us now and experience flavors that will keep you coming back.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => window.location.href = "/contact"}
              className="px-10 py-4 bg-white text-[#6F4E37] rounded-full font-bold text-lg hover:bg-[#F8F5F1] transition shadow-xl"
            >
              Reserve Table
            </motion.button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
