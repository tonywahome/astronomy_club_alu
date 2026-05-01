import { motion } from "framer-motion";
import { Construction, ShieldAlert } from "lucide-react";

const Inspiration = () => {
  return (
    <div className="min-h-screen pt-16 bg-space-black flex items-center justify-center px-4">
      <section className="w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-space-cyan/20 bg-linear-to-br from-space-navy/90 via-space-black to-space-black p-10 text-center shadow-[0_0_40px_rgba(102,252,241,0.12)]"
        >
          <div className="absolute inset-0 starfield opacity-20"></div>
          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-space-cyan/10 text-space-cyan">
              <Construction className="h-10 w-10" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-space-cyan/20 bg-space-cyan/10 px-4 py-2 text-sm font-semibold text-space-cyan mb-6">
              <ShieldAlert className="h-4 w-4" />
              Under Maintenance
            </div>

            <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-4">
              Inspiration Page Temporarily Unavailable
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
              We’re updating this section with fresh content and a new
              experience. Please check back later.
            </p>

            <div className="inline-flex items-center gap-3 rounded-full border border-space-cyan/20 bg-space-black/50 px-6 py-3 text-gray-200">
              <span className="h-2.5 w-2.5 rounded-full bg-space-cyan animate-pulse"></span>
              Maintenance in progress
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Inspiration;
