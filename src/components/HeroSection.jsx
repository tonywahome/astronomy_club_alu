import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Rocket, ArrowRight, Star, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 starfield"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-space-black/50 to-space-black"></div>

      {/* Floating Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-space-cyan rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center space-x-3 mb-8"
          >
            <Rocket className="h-12 w-12 text-space-cyan animate-bounce" />
            <span className="text-3xl md:text-4xl font-orbitron font-bold text-white">
              ALU Astronomy Club
            </span>
          </motion.div>

          {/* Main Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-orbitron font-bold text-white mb-6"
          >
            Staying
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-space-cyan to-space-teal">
              Curious
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Community of Space Enthusiasts at the African Leadership University
            inspired to explore the cosmos, foster innovation and build the
            future of space sciences in Africa.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center px-8 py-4 border-2 border-space-cyan text-space-cyan font-semibold text-lg rounded-full hover:bg-space-cyan hover:text-space-black transition-all duration-300 hover:scale-105"
            >
              <Star className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
              Explore Our Work
            </Link>

            <a
              href="https://chat.whatsapp.com/CDFAzJ1rcZqE0U3z4X2C5X"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center px-8 py-4 border-2 border-space-teal text-space-teal font-semibold text-lg rounded-full hover:bg-space-teal hover:text-space-black transition-all duration-300 hover:scale-105"
            >
              <ArrowRight className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              Join Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
