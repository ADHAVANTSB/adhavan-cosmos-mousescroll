import { motion } from "framer-motion";
import { Heart, Sparkles, Users } from "lucide-react";
import { community } from "../data/config";

const Community = () => {
  return (
    <section role="region" aria-label="Community and leadership" className="w-full h-full overflow-y-auto hide-scrollbar flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 py-10">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-12 bg-sys-cyan flex-shrink-0" />
            <span className="font-mono text-xs text-sys-cyan tracking-widest uppercase">06 // Community</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-none">
            {community.heading} <span className="text-gradient">{community.headingAccent}</span>
          </h2>
          <div className="h-[2px] w-16 bg-sys-cyan mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-12 gap-5 max-h-[68vh] overflow-y-auto hide-scrollbar pr-1 -mr-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-7 glass-panel rounded-2xl border border-white/[0.06] p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full border border-sys-cyan/30 bg-sys-cyan/10 flex items-center justify-center flex-shrink-0">
                <Heart size={17} className="text-sys-cyan" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">{community.organisation}</p>
                <p className="font-mono text-[10px] text-sys-cyan/70 uppercase tracking-widest">Volunteer since {community.since}</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">{community.intro}</p>

            <div className="grid sm:grid-cols-2 gap-3">
              {community.roles.map((role, index) => (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.07 }}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-sys-cyan/20 transition-colors duration-300"
                >
                  <p className="text-white/90 text-xs font-semibold leading-snug">{role.title}</p>
                  <p className="font-mono text-[9px] text-sys-cyan/60 uppercase tracking-wider mt-1 mb-2">{role.period}</p>
                  <p className="text-gray-500 text-[11px] font-light leading-relaxed">{role.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 flex flex-col gap-5"
          >
            <div className="glass-panel rounded-2xl border border-sys-cyan/15 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={14} className="text-sys-cyan" />
                <p className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">On-the-ground impact</p>
              </div>
              <div className="space-y-3">
                {community.highlights.map((highlight) => (
                  <div key={highlight.label} className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold text-white w-14 flex-shrink-0">{highlight.value}</span>
                    <span className="text-gray-500 text-[11px] font-light leading-snug">{highlight.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl border border-white/[0.06] p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users size={14} className="text-sys-purple" />
                <p className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">Initiatives</p>
              </div>
              <div className="space-y-3">
                {community.initiatives.map((initiative) => (
                  <div key={initiative.name}>
                    <p className="text-white/90 text-xs font-semibold mb-0.5">{initiative.name}</p>
                    <p className="text-gray-500 text-[11px] font-light leading-relaxed">{initiative.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Community;
