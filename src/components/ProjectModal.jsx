import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Users,
  Calendar,
  Award,
  Github,
  Globe,
} from "lucide-react";

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-space-navy rounded-2xl border border-space-cyan/20 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-space-cyan/20">
              <div>
                <h2 className="text-3xl font-orbitron font-bold text-white mb-2">
                  {project.title}
                </h2>
                <div className="flex items-center space-x-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      project.status === "completed"
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-space-cyan/20 text-space-cyan border border-space-cyan/30">
                    {project.type}
                  </span>
                  <span className="text-gray-400 text-sm">{project.year}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan transition-colors duration-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Project Image */}
              <div className="relative h-64 bg-gradient-to-br from-space-cyan/20 to-space-teal/20">
                <div className="absolute inset-0 bg-gradient-to-t from-space-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-lg font-medium">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Long Description */}
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-3">
                    Project Overview
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {project.longDescription}
                  </p>
                </div>

                {/* Team Members */}
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-3 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-space-cyan" />
                    Team Members
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.team.map((member, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-3 bg-space-black/30 rounded-lg"
                      >
                        <div className="w-8 h-8 bg-space-cyan/20 rounded-full flex items-center justify-center">
                          <span className="text-space-cyan font-semibold text-sm">
                            {member
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <span className="text-white">{member}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-3">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-space-cyan/10 text-space-cyan text-sm rounded-full border border-space-cyan/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-3 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-space-cyan" />
                    Achievements
                  </h3>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-space-cyan rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <div>
                    <h3 className="text-xl font-orbitron font-bold text-white mb-3">
                      Project Gallery
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.gallery.map((image, index) => (
                        <div
                          key={index}
                          className="relative h-48 bg-gradient-to-br from-space-cyan/20 to-space-teal/20 rounded-lg overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-space-black/50 to-transparent"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white text-sm">
                              Project Image {index + 1}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-space-cyan/20">
                  <button className="flex items-center justify-center px-6 py-3 bg-space-cyan text-space-black font-semibold rounded-lg hover:bg-space-cyan/90 transition-colors duration-300">
                    <Github className="h-5 w-5 mr-2" />
                    View on GitHub
                  </button>
                  <button className="flex items-center justify-center px-6 py-3 border border-space-cyan text-space-cyan font-semibold rounded-lg hover:bg-space-cyan hover:text-space-black transition-colors duration-300">
                    <Globe className="h-5 w-5 mr-2" />
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
