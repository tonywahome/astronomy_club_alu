import React from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Users,
  Award,
  Star,
  Linkedin,
  Globe,
  Mail,
} from "lucide-react";

const Leadership = () => {
  const antonyHeadshot = `${import.meta.env.BASE_URL}antony%20headshot.jpg`;
  const emmanuelHeadshot = `${import.meta.env.BASE_URL}ofuje.jpg`;

  const founders = [
    {
      name: "Antony Wahome",
      role: "Co-Founder & President",
      image: antonyHeadshot,
      bio: "Antony is a Certified Data Scientist and final year Machine Learning student at ALU and a champion of independent and critical thinking. He leads the club in its mission to inspire the next generation of African space scientists.",
      achievements: [
        "Founded ALU Astronomy Club in 2025",
        "Led partnership with ASYV",
        "Organized stargazing events and 2 field trips",
        "Built 100+ member community",
      ],
      social: {
        linkedin: "https://www.linkedin.com/in/antony-wahome-975950194/",
        Website: "https://tonywahome.github.io/portfolio/personal_portfolio/",
        email: "antonywahome5@gmail.com",
      },
    },
    {
      name: "Emmanuel Ofuje",
      role: "Co-Founder & Vice President",
      image: emmanuelHeadshot,
      bio: "Emmanuel leads club strategy and operations. He is a creative problem solver with a passion for space exploration and education.",
      achievements: [
        "Supports club operations and strategy",
        "Drives outreach and community growth",
        "Champions hands-on learning",
      ],
      social: {
        linkedin: "https://www.linkedin.com/in/emmanuel-dania-93a08b24a",
        email: "e.dania@alustudent.com",
      },
    },
  ];

  const leadershipTeam = [];

  const values = [
    { word: "Curiosity", icon: Star },
    { word: "Discovery", icon: Rocket },
    { word: "Wonder", icon: Award },
    { word: "Innovation", icon: Users },
  ];

  return (
    <div className="min-h-screen pt-16 bg-space-black">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-space-black via-space-navy to-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-6">
              Leadership
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Meet the passionate individuals driving our mission to explore the
              cosmos
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founders Section */}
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
              Our Founders
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The visionary leaders who started our journey to the stars
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-space-black/40 rounded-2xl border border-space-cyan/20 overflow-hidden backdrop-blur-sm"
              >
                <div className="relative h-96 bg-gradient-to-br from-space-cyan/20 to-space-teal/20 overflow-hidden">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-black/60 to-transparent"></div>
                </div>

                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-3xl font-orbitron font-bold text-white mb-2">
                      {founder.name}
                    </h3>
                    <p className="text-xl text-space-cyan font-semibold mb-4">
                      {founder.role}
                    </p>
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {founder.bio}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-orbitron font-bold text-white mb-4">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {founder.achievements.map(
                        (achievement, achievementIndex) => (
                          <li
                            key={achievementIndex}
                            className="flex items-center space-x-3"
                          >
                            <Award className="h-5 w-5 text-space-cyan flex-shrink-0" />
                            <span className="text-gray-300">{achievement}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div className="flex space-x-4">
                    <a
                      href={founder.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan rounded-full transition-colors duration-300"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    {founder.social.Website ? (
                      <a
                        href={founder.social.Website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan rounded-full transition-colors duration-300"
                      >
                        <Globe className="h-5 w-5" />
                      </a>
                    ) : null}
                    <a
                      href={`mailto:${founder.social.email}`}
                      className="p-3 bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan rounded-full transition-colors duration-300"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      {leadershipTeam.length > 0 ? (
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
                Leadership Team
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                The dedicated individuals who make our mission possible
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {leadershipTeam.map((member, index) => (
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
                  className="group"
                >
                  <div className="bg-space-navy/50 rounded-2xl p-6 border border-space-cyan/20 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300 hover:border-space-cyan/40 hover:shadow-[0_0_30px_rgba(102,252,241,0.2)]">
                    {/* Profile Image */}
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <div className="w-full h-full bg-gradient-to-br from-space-cyan/20 to-space-teal/20 rounded-full flex items-center justify-center">
                        <Users className="h-12 w-12 text-space-cyan" />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-space-cyan rounded-full flex items-center justify-center">
                        <Star className="h-4 w-4 text-space-black" />
                      </div>
                    </div>

                    {/* Member Info */}
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-space-cyan transition-colors duration-300">
                        {member.name}
                      </h3>
                      <p className="text-space-cyan font-semibold mb-3">
                        {member.role}
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                        {member.bio}
                      </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center space-x-3">
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan rounded-full transition-colors duration-300"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${member.social.email}`}
                        className="p-2 bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan rounded-full transition-colors duration-300"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-space-navy to-space-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.1,
                  textShadow: "0 0 20px rgba(102,252,241,0.5)",
                  transition: { duration: 0.2 },
                }}
                className="flex flex-col items-center space-y-4 p-6 rounded-2xl bg-space-cyan/10 border border-space-cyan/20 backdrop-blur-sm hover:bg-space-cyan/20 hover:border-space-cyan/40 transition-all duration-300 group"
              >
                <div className="p-4 bg-space-cyan/20 rounded-full group-hover:bg-space-cyan/30 transition-colors duration-300">
                  <value.icon className="h-8 w-8 text-space-cyan" />
                </div>
                <span className="text-2xl font-orbitron font-bold text-white group-hover:text-space-cyan transition-colors duration-300">
                  {value.word}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
