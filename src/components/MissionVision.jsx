import React from "react";
import { motion } from "framer-motion";
import { Telescope, Target, Eye, Heart, Rocket } from "lucide-react";

const AstronautIcon = ({ className = "h-8 w-8" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2c-1.1 0-2 .9-2 2v1H8a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2V4c0-1.1-.9-2-2-2z" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <path d="M9 11a3 3 0 0 0 6 0" />
  </svg>
);

const MissionVision = () => {
  const cards = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To foster a vibrant community of space enthusiasts at the African Leadership University, where students can explore the wonders of the universe, share knowledge, and engage in hands- on activities that ignite curiosity and inspire lifelong learning.",
      color: "from-space-cyan to-space-teal",
      bgColor: "bg-space-cyan/10",
      borderColor: "border-space-cyan/30",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To foster scientific inquiry, spark curiosity and advocate for the importance of the Scientific Method in research and policymaking.",
      color: "from-space-teal to-space-cyan",
      bgColor: "bg-space-teal/10",
      borderColor: "border-space-teal/30",
    },
  ];

  return (
    <section className="py-20 bg-space-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Telescope className="h-6 w-6 text-space-cyan" />
            <span className="text-space-cyan font-semibold">Our Purpose</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
            Mission & Vision
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Driven by curiosity and guided by purpose, we're building the future
            of space exploration in Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                y: -5,
                transition: { duration: 0.3 },
              }}
              className={`group relative p-8 rounded-2xl ${card.bgColor} ${card.borderColor} border backdrop-blur-sm hover:backdrop-blur-md transition-all duration-500`}
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-6">
                  <div
                    className={`p-3 rounded-xl ${card.bgColor} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {card.title === "Our Mission" ? (
                      <AstronautIcon className={`h-8 w-8 text-space-cyan`} />
                    ) : card.title === "Our Vision" ? (
                      <Rocket className="h-8 w-8 text-space-cyan" />
                    ) : (
                      <card.icon
                        className={`h-8 w-8 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}
                      />
                    )}
                  </div>
                  <h3 className="text-2xl font-orbitron font-bold text-white group-hover:text-space-cyan transition-colors duration-300">
                    {card.title}
                  </h3>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  {card.description}
                </p>

                {/* Decorative Elements removed per request */}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-orbitron font-bold text-white mb-8">
            Our Core Values
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Curiosity", "Discovery", "Innovation", "Collaboration"].map(
              (value, index) => (
                <motion.span
                  key={value}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.1,
                    textShadow: "0 0 20px rgba(102,252,241,0.5)",
                    transition: { duration: 0.2 },
                  }}
                  className="px-6 py-3 bg-space-cyan/10 border border-space-cyan/30 rounded-full text-space-cyan font-semibold hover:bg-space-cyan/20 hover:border-space-cyan/50 transition-all duration-300 cursor-default"
                >
                  {value}
                </motion.span>
              ),
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;
