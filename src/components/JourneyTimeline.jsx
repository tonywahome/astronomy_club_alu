import React from "react";
import { motion } from "framer-motion";
import { Calendar, Rocket, Users, Award, Star } from "lucide-react";

const JourneyTimeline = () => {
  const milestones = [
    {
      year: "Jan 2025",
      title: "Club Founded",
      description:
        "ALU Astronomy Club was established with the aim to nurture a space to spark curiosity and inspire lifelong learning.",
      icon: Rocket,
      color: "text-space-cyan",
      bgColor: "bg-space-cyan/10",
    },
    {
      year: "Mar 2025",
      title: "First Stargazing Event",
      description:
        "Organized our inaugural stargazing night with club members as well as observing a deep partial solar eclipse.",
      icon: Star,
      color: "text-space-teal",
      bgColor: "bg-space-teal/10",
    },
    {
      year: "May 2025",
      title: "Masterclass Series",
      description:
        "Launched our masterclass series teaching concepts, from Orbital Mechanics to Black Holes.",
      icon: Award,
      color: "text-space-cyan",
      bgColor: "bg-space-cyan/10",
    },
    {
      year: "Sep 2025",
      title: "100+ Members",
      description:
        "Reached our first major milestone with over 100 active members at ALU.",
      icon: Users,
      color: "text-space-teal",
      bgColor: "bg-space-teal/10",
    },
    {
      year: "Oct 2025",
      title: "Field Trip To Anne Heyman Solar Plant",
      description:
        "Travelled to Eastern Province, Rwanda to one of the largest solar plants in Africa, learning about renewable energy and its role in powering the future.",
      icon: Rocket,
      color: "text-space-cyan",
      bgColor: "bg-space-cyan/10",
    },
    {
      year: "Nov 2025",
      title: "Partnership with Agahozo Shalom Youth Village",
      description:
        "Established a partnership with ASYV aiming to provide mentorship to young curious students.",
      icon: Rocket,
      color: "text-space-cyan",
      bgColor: "bg-space-cyan/10",
    },
  ];

  return (
    <section className="py-20 bg-space-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Calendar className="h-6 w-6 text-space-cyan" />
            <span className="text-space-cyan font-semibold">Our Journey</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-space-cyan via-space-teal to-space-cyan rounded-full"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`p-6 rounded-2xl ${milestone.bgColor} border border-space-cyan/20 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300`}
                  >
                    <div
                      className={`inline-flex items-center space-x-2 mb-3 ${index % 2 === 0 ? "justify-end" : "justify-start"}`}
                    >
                      <milestone.icon
                        className={`h-5 w-5 ${milestone.color}`}
                      />
                      <span
                        className={`text-sm font-semibold ${milestone.color}`}
                      >
                        {milestone.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-orbitron font-bold text-white mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="w-2/12 flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`w-6 h-6 rounded-full ${milestone.bgColor} border-4 border-space-cyan flex items-center justify-center z-10`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${milestone.color.replace("text-", "bg-")}`}
                    ></div>
                  </motion.div>
                </div>

                {/* Spacer */}
                <div className="w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-space-cyan/10 to-space-teal/10 border border-space-cyan/20 backdrop-blur-sm">
            <h3 className="text-3xl font-orbitron font-bold text-white mb-4">
              The Future Awaits
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              Join us in our journey as we continue to learn about the space
              sciences!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
