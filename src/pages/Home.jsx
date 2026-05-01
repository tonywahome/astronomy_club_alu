import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Rocket,
  Users,
  MapPinned,
  Handshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import HeroSection from "../components/HeroSection";
import MissionVision from "../components/MissionVision";
import JourneyTimeline from "../components/JourneyTimeline";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Mission & Vision Section */}
      <MissionVision />

      {/* Journey Timeline */}
      <JourneyTimeline />

      {/* Stats Section */}
      <section className="py-20 bg-space-navy/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Numbers that tell our story of growth and discovery
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "140", label: "Active Members", icon: Users },
              { number: "9", label: "Projects Completed", icon: Rocket },
              { number: "3", label: "Field Trips", icon: MapPinned },
              { number: "2", label: "External Partners", icon: Handshake },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-space-cyan/10 rounded-full mb-4 group-hover:bg-space-cyan/20 transition-colors duration-300">
                  <stat.icon className="h-8 w-8 text-space-cyan" />
                </div>
                <div className="text-4xl font-orbitron font-bold text-white mb-2 group-hover:text-space-cyan transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-space-black via-space-navy to-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <Sparkles className="h-6 w-6 text-space-cyan animate-pulse" />
              <span className="text-space-cyan font-semibold">
                Ready to Explore?
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Become part of a community that's pushing the boundaries of human
              knowledge and inspiring the next generation of space explorers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/projects"
                className="inline-flex items-center px-8 py-4 border-2 border-space-cyan text-space-cyan font-semibold rounded-full hover:bg-space-cyan hover:text-space-black transition-all duration-300 hover:scale-105"
              >
                View Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
