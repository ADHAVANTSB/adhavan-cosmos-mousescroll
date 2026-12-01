import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, BookOpen, ExternalLink, Download, Briefcase, Award,
  MapPin, RefreshCw, Star,
} from "lucide-react";
import { siteConfig, experience, education, certifications } from "../data/config";
import { fetchGitHubData } from "../utils/github";
import GithubIcon from "../components/icons/GithubIcon";

const TABS = [
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "github", label: "GitHub", icon: GithubIcon },
  { id: "resume", label: "Resume", icon: Download },
];

const PREFERRED_REPOS = [
  "nakshatra-app",
  "aval-speak-listen-do",
  "Agreeny.github.co",
  "6MonthsTechStar",
];

const REPO_NOTES = {
  "nakshatra-app": "Angular application built with TypeScript.",
  "aval-speak-listen-do": "Voice-driven task assistant built with React and TypeScript.",
  "Agreeny.github.co": "Responsive plant storefront built with HTML and CSS.",
  "6MonthsTechStar": "HTML project repository.",
};

const panelVariants = {
  initial: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
  exit: (dir) => ({ opacity: 0, x: dir < 0 ? 40 : -40, transition: { duration: 0.3, ease: "easeIn" } }),
};

const Heading = ({ eyebrow, accent, children }) => (
  <>
    <div className="flex items-center gap-3 mb-3">
      <div className="h-px w-8 bg-sys-cyan flex-shrink-0" />
      <span className="font-mono text-[10px] text-sys-cyan tracking-[0.25em] uppercase">{eyebrow}</span>
    </div>
    <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-8">
      {children} <span className="text-gradient">{accent}</span>
    </h3>
  </>
);

/* ── Experience ─────────────────────────────────────────── */
const ExperiencePanel = () => (
  <motion.div key="experience" custom={1} variants={panelVariants} initial="initial" animate="animate" exit="exit">
    <Heading eyebrow="Professional Journey" accent="Worked">Where I&apos;ve</Heading>

    <div className="relative flex flex-col gap-6">
      <div className="absolute left-[22px] top-12 bottom-12 w-px bg-gradient-to-b from-sys-cyan/40 via-sys-purple/20 to-transparent" />

      {experience.map((job, index) => (
        <motion.div
          key={job.company}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 + index * 0.12 }}
          className="flex gap-5 items-start"
        >
          <div className={`flex-shrink-0 w-11 h-11 rounded-full border flex items-center justify-center z-10 ${index === 0 ? "border-sys-cyan/30 bg-sys-cyan/10" : "border-sys-purple/30 bg-sys-purple/10"}`}>
            <Briefcase size={17} className={index === 0 ? "text-sys-cyan" : "text-sys-purple"} />
          </div>
          <div className="flex-1 glass-panel rounded-2xl p-5 border border-white/[0.06] hover:border-sys-cyan/20 transition-all duration-300">
            <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
              <h4 className="text-white font-bold text-sm leading-snug">{job.company}</h4>
              <span className="font-mono text-[10px] text-sys-cyan/70 border border-sys-cyan/20 bg-sys-cyan/5 px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                {job.period}
              </span>
            </div>
            <p className="text-sys-cyan text-xs font-mono mb-1">{job.role}</p>
            <p className="font-mono text-[10px] text-gray-600 flex items-center gap-1 mb-3">
              <MapPin size={10} /> {job.location}
            </p>
            <p className="text-gray-400 text-xs font-light leading-relaxed mb-3">{job.summary}</p>
            <ul className="space-y-1.5 mb-4">
              {job.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-gray-500 text-xs font-light leading-relaxed">
                  <span className="text-sys-cyan/60 mt-1.5 w-1 h-1 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {job.tech.map((tech) => (
                <span key={tech} className="font-mono text-[9px] text-gray-400 border border-white/[0.08] bg-white/[0.03] px-2 py-1 rounded-md uppercase tracking-wider">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

/* ── Education ──────────────────────────────────────────── */
const EducationPanel = () => (
  <motion.div key="education" custom={1} variants={panelVariants} initial="initial" animate="animate" exit="exit">
    <Heading eyebrow="Academic Background" accent="Foundation">The</Heading>

    <div className="relative flex flex-col gap-6">
      <div className="absolute left-[22px] top-12 bottom-12 w-px bg-gradient-to-b from-sys-cyan/40 via-sys-purple/20 to-transparent" />

      {education.map((item) => (
        <div key={item.institution} className="flex gap-5 items-start">
          <div className="flex-shrink-0 w-11 h-11 rounded-full border border-sys-cyan/30 bg-sys-cyan/10 flex items-center justify-center z-10">
            <GraduationCap size={18} className="text-sys-cyan" />
          </div>
          <div className="flex-1 glass-panel rounded-2xl p-5 border border-white/[0.06] hover:border-sys-cyan/20 transition-all duration-300">
            <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
              <h4 className="text-white font-bold text-sm leading-snug max-w-[230px]">{item.institution}</h4>
              <span className="font-mono text-[10px] text-sys-cyan/70 border border-sys-cyan/20 bg-sys-cyan/5 px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                {item.period}
              </span>
            </div>
            <p className="text-sys-cyan text-xs font-mono mb-1">{item.degree}</p>
            <p className="text-gray-500 text-xs font-light leading-relaxed">{item.university} · {item.location}</p>
            <p className="mt-3 inline-block font-mono text-[10px] text-white/70 border border-white/10 bg-white/[0.04] px-2.5 py-1 rounded-full">
              {item.score}
            </p>
          </div>
        </div>
      ))}

      <div className="flex gap-5 items-start">
        <div className="flex-shrink-0 w-11 h-11 rounded-full border border-sys-purple/30 bg-sys-purple/10 flex items-center justify-center z-10">
          <BookOpen size={18} className="text-sys-purple" />
        </div>
        <div className="flex-1 glass-panel rounded-2xl p-5 border border-white/[0.06] hover:border-sys-purple/20 transition-all duration-300">
          <h4 className="text-white font-bold text-sm mb-3">Certifications</h4>
          <ul className="space-y-2">
            {certifications.map((cert) => (
              <li key={cert} className="flex items-start gap-2 text-gray-400 text-xs font-light leading-relaxed">
                <Award size={13} className="text-sys-purple/70 flex-shrink-0 mt-0.5" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ── GitHub ─────────────────────────────────────────────── */
const selectedRepos = (repos) => {
  const byName = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));
  const picked = PREFERRED_REPOS.map((name) => byName.get(name.toLowerCase())).filter(Boolean);
  const extras = [...repos]
    .filter((repo) => !repo.fork && !picked.some((pickedRepo) => pickedRepo.id === repo.id))
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, Math.max(0, 4 - picked.length));
  return [...picked, ...extras].slice(0, 4);
};

const GitHubPanel = () => {
  const [state, setState] = useState({ loading: true, error: null, data: null });
  const [attempt, setAttempt] = useState(0);
  const [chartError, setChartError] = useState(false);

  useEffect(() => {
    let active = true;
    fetchGitHubData()
      .then((data) => active && setState({ loading: false, error: null, data }))
      .catch((error) => active && setState({ loading: false, error: error.message, data: null }));
    return () => {
      active = false;
    };
  }, [attempt]);

  const repos = state.data?.repos || [];
  const profile = state.data?.profile;
  const stars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const topLanguage = (() => {
    const counts = repos.reduce((acc, repo) => {
      if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  })();

  return (
    <motion.div key="github" custom={1} variants={panelVariants} initial="initial" animate="animate" exit="exit">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-px w-8 bg-emerald-400 flex-shrink-0" />
        <span className="font-mono text-[10px] text-emerald-400 tracking-[0.25em] uppercase">Open Source</span>
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-8">
        GitHub <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Activity</span>
      </h3>

      {state.loading && (
        <div className="glass-panel rounded-2xl p-6 border border-white/[0.06]">
          <div className="h-4 w-40 bg-white/[0.05] rounded animate-pulse mb-4" />
          <div className="h-24 bg-white/[0.03] rounded-xl animate-pulse mb-5" />
          <div className="flex gap-3">
            {[1, 2, 3].map((i) => <div key={i} className="flex-1 h-16 bg-white/[0.03] rounded-lg animate-pulse" />)}
          </div>
        </div>
      )}

      {!state.loading && state.error && (
        <div className="glass-panel rounded-2xl p-6 border border-white/[0.06] text-center">
          <p className="text-gray-400 text-sm font-light mb-4">{state.error}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setState({ loading: true, error: null, data: null });
                setAttempt((n) => n + 1);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-emerald-400/40 text-gray-300 hover:text-white transition-all font-mono text-xs"
            >
              <RefreshCw size={13} /> Retry
            </button>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 hover:bg-emerald-400/20 transition-all font-mono text-xs"
            >
              <GithubIcon size={14} /> Visit GitHub
            </a>
          </div>
        </div>
      )}

      {!state.loading && !state.error && profile && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="glass-panel rounded-2xl p-5 border border-white/[0.06]"
        >
          <div className="flex items-center gap-3 mb-5">
            <img src={profile.avatar_url} alt={`${profile.name || siteConfig.name} GitHub avatar`} className="w-10 h-10 rounded-full border border-white/10" loading="lazy" />
            <div className="min-w-0 flex-1">
              <p className="text-white font-bold text-sm truncate">{profile.name || siteConfig.githubUsername}</p>
              <p className="font-mono text-[10px] text-gray-500">@{profile.login} · joined {new Date(profile.created_at).getFullYear()}</p>
            </div>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
              className="text-gray-500 hover:text-emerald-400 transition-colors"
            >
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="relative w-full rounded-xl">
            <div className="w-full overflow-x-auto hide-scrollbar rounded-xl">
              {!chartError && (
                <img
                  src={`https://ghchart.rshah.org/40c463/${siteConfig.githubUsername}`}
                  alt={`GitHub contribution graph for ${siteConfig.githubUsername} over the past year`}
                  className="w-full min-w-[680px] h-auto rounded-xl invert"
                  loading="lazy"
                  onError={() => setChartError(true)}
                />
              )}
              {chartError && (
                <div className="flex flex-col items-center justify-center h-24 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 text-center">
                  <p className="font-mono text-[10px] text-gray-600 mb-2">Contribution graph unavailable right now.</p>
                  <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" className="font-mono text-xs text-emerald-400 hover:underline">
                    View the live profile on GitHub →
                  </a>
                </div>
              )}
            </div>
            {!chartError && <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-[#0a0a0a] to-transparent rounded-r-xl pointer-events-none md:hidden" />}
          </div>

          <div className="grid grid-cols-3 gap-3 mt-5">
            {[
              { label: "Public Repos", value: profile.public_repos },
              { label: "Total Stars", value: stars },
              { label: "Top Language", value: topLanguage },
            ].map(({ label, value }) => (
              <div key={label} className="bg-emerald-400/5 border border-emerald-400/10 rounded-lg px-2 py-2.5 text-center">
                <div className="font-mono text-sm font-bold text-emerald-400 truncate">{value}</div>
                <div className="font-mono text-[9px] text-gray-600 uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-[10px] text-gray-600 tracking-widest uppercase">Selected Repositories</p>
              <a href={`${siteConfig.socials.github}?tab=repositories`} target="_blank" rel="noreferrer" className="font-mono text-[10px] text-gray-500 hover:text-emerald-400 transition-colors">
                All repos →
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {selectedRepos(repos).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-emerald-400/25 p-3 transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-white/80 text-xs font-semibold truncate group-hover:text-emerald-300 transition-colors">{repo.name}</span>
                    <span className="flex items-center gap-1 font-mono text-[9px] text-gray-600 flex-shrink-0"><Star size={9} />{repo.stargazers_count}</span>
                  </div>
                  <p className="text-gray-500 text-[10px] font-light leading-relaxed line-clamp-2 min-h-[28px]">
                    {REPO_NOTES[repo.name] || repo.description || `${repo.language || "Public"} repository on GitHub.`}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-mono text-[9px] text-gray-600">{repo.language || "—"}</span>
                    <ExternalLink size={10} className="text-gray-600 group-hover:text-emerald-400 transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

/* ── Resume ─────────────────────────────────────────────── */
const ResumePanel = () => (
  <motion.div key="resume" custom={1} variants={panelVariants} initial="initial" animate="animate" exit="exit" className="flex justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-8 sm:p-12 rounded-3xl max-w-xl w-full text-center border border-sys-purple/20 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-sys-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="text-sys-purple font-mono text-xs tracking-[0.3em] uppercase mb-8 relative z-10">
        System Blueprint
      </div>
      <h2 className="text-3xl font-light text-white mb-6 relative z-10">
        Download My Resume
      </h2>
      <p className="text-gray-400 font-light mb-10 text-sm relative z-10">
        The full technical profile, work history, education and certifications.
      </p>
      <motion.a
        href={siteConfig.resumeUrl}
        download={siteConfig.resumeDownloadName}
        aria-label="Download Adhavan's resume PDF"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className="relative z-10 inline-flex items-center gap-3 px-8 py-4 bg-sys-purple/10 border border-sys-purple/30 rounded-full text-sys-purple hover:bg-sys-purple/20 hover:border-sys-purple/50 transition-colors"
      >
        <span className="font-mono text-sm tracking-widest uppercase">Initialize Download</span>
        <Download size={18} />
      </motion.a>
    </motion.div>
  </motion.div>
);

const Journey = () => {
  const [active, setActive] = useState("experience");
  const [dir, setDir] = useState(1);

  const switchTab = (id) => {
    const oldIdx = TABS.findIndex((t) => t.id === active);
    const newIdx = TABS.findIndex((t) => t.id === id);
    setDir(newIdx > oldIdx ? 1 : -1);
    setActive(id);
  };

  return (
    <div role="region" aria-label="Experience, education and GitHub" className="w-full h-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 py-10 overflow-y-auto hide-scrollbar">
      <div className="w-full max-w-2xl relative">
        <div className="max-h-[66vh] overflow-y-auto hide-scrollbar pr-1 -mr-1">
          <AnimatePresence mode="wait" custom={dir}>
            {active === "experience" && <ExperiencePanel />}
            {active === "education" && <EducationPanel />}
            {active === "github" && <GitHubPanel />}
            {active === "resume" && <ResumePanel />}
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-1 p-1 glass-panel rounded-2xl border border-white/[0.08] mt-8"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => switchTab(id)}
              aria-label={`Switch to ${label} tab`}
              aria-pressed={isActive}
              className={`
                relative flex items-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-2.5 rounded-xl
                font-mono text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase
                transition-all duration-300 cursor-pointer
                ${isActive ? "text-white" : "text-gray-500 hover:text-gray-300"}
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="journey-tab-pill"
                  className="absolute inset-0 rounded-xl bg-white/[0.07] border border-sys-cyan/20"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <Icon size={13} className={`relative z-10 ${isActive ? "text-sys-cyan" : ""}`} />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Journey;
