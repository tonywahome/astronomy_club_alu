import React from "react";
import { motion } from "framer-motion";
import { Telescope, Target, Eye, Users, Award, Star } from "lucide-react";
import MissionVision from "../components/MissionVision";
import JourneyTimeline from "../components/JourneyTimeline";

const About = () => {
  const quotes = [
    {
      text: "Extraordinary claims require extraordinary evidence but the absence of evidence is not evidence of absence.",
      author: "Carl Sagan",
      role: "Astronomer & Science Communicator",
    },
    {
      text: "I would rather have a question that nobody knows the answer to than have an answer that nobody questions.",
      author: "Richard Feynman",
      role: "Theoretical Physicist & Nobel Laureate",
    },
    {
      text: "As the area of our knowledge expands, so does the circumference of our ignorance.",
      author: "Neil De Grasse Tyson",
      role: "Astronomer & Science Communicator",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-r from-space-black via-space-navy to-space-black overflow-hidden">
        <div className="absolute inset-0 starfield opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Discover the story behind Africa's premier student astronomy
              organization
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <MissionVision />

      {/* Journey Timeline */}
      <JourneyTimeline />

      {/* Team Values */}
      <section className="py-20 bg-space-navy/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
              What Drives Us
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our values shape everything we do, from the projects we undertake
              to the community we build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Telescope,
                title: "Curiosity",
                description:
                  'We believe that asking questions is the first step to discovery. Every great scientific breakthrough started with someone asking "What if?"',
                color: "text-space-cyan",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "Space exploration is a team effort. We foster an environment where diverse minds come together to solve complex problems.",
                color: "text-space-teal",
              },
              {
                icon: Star,
                title: "Excellence",
                description:
                  "We strive for the highest standards in everything we do, from our research projects to our educational programs.",
                color: "text-space-cyan",
              },
              {
                icon: Target,
                title: "Innovation",
                description:
                  "We embrace new technologies and methodologies, always looking for better ways to explore and understand the cosmos.",
                color: "text-space-teal",
              },
              {
                icon: Award,
                title: "Impact",
                description:
                  "Our work extends beyond the club. We aim to inspire the next generation and contribute to scientific knowledge.",
                color: "text-space-cyan",
              },
              {
                icon: Eye,
                title: "Wonder",
                description:
                  "We never lose sight of the awe and beauty of the universe. Wonder drives our passion and fuels our dedication.",
                color: "text-space-teal",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.3 },
                }}
                className="p-6 rounded-2xl bg-space-black/50 border border-space-cyan/20 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300 group"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-xl bg-space-cyan/10 group-hover:bg-space-cyan/20 transition-colors duration-300">
                    <value.icon className={`h-8 w-8 ${value.color}`} />
                  </div>
                  <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-space-cyan transition-colors duration-300">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspirational Quotes */}
      <section className="py-20 bg-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
              Words That Inspire
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The wisdom of great minds who have shaped our understanding of the
              universe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quotes.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-gradient-to-br from-space-cyan/10 to-space-teal/10 border border-space-cyan/20 backdrop-blur-sm text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl text-space-cyan mb-4">"</div>
                <p className="text-gray-300 italic text-lg leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">
                  {quote.text}
                </p>
                <div className="border-t border-space-cyan/20 pt-4">
                  <p className="font-semibold text-space-cyan">
                    {quote.author}
                  </p>
                  <p className="text-sm text-gray-400">{quote.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-space-navy to-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
              Ready to Join Our Story?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Become part of a community that's pushing the boundaries of human
              knowledge and inspiring the next generation of space explorers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/projects"
                className="inline-flex items-center px-8 py-4 border-2 border-space-cyan text-space-cyan font-semibold rounded-full hover:bg-space-cyan hover:text-space-black transition-all duration-300 hover:scale-105"
              >
                View Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
