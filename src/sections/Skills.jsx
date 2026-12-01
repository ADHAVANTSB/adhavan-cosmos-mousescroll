import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiSharp, SiDotnet, SiPython, SiFastapi, SiAngular, SiTypescript,
  SiJavascript, SiHtml5, SiCss, SiGit, SiGithub, SiPostman,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { VscAzure, VscVscode } from "react-icons/vsc";
import { TbApi, TbTopologyStar3, TbDatabase, TbRun, TbChartBar } from "react-icons/tb";
import { skillGroups } from "../data/config";

const ICON_MAP = {
  SiSharp, SiDotnet, SiPython, SiFastapi, SiAngular, SiTypescript,
  SiJavascript, SiHtml5, SiCss, SiGit, SiGithub, SiPostman,
  DiMsqlServer, VscAzure, VscVscode, TbApi, TbTopologyStar3,
  TbDatabase, TbRun, TbChartBar,
};

const COLORS = {
  "C#": "#9B4F96",
  ".NET 8": "#512BD4",
  "ASP.NET Core": "#512BD4",
  "Web API": "#6366F1",
  "Entity Framework": "#512BD4",
  Microservices: "#22D3EE",
  Python: "#3776AB",
  FastAPI: "#009688",
  Angular: "#DD0031",
  "Angular Material": "#DD0031",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  HTML: "#E34F26",
  CSS: "#1572B6",
  "SQL Server": "#CC2927",
  "Azure SQL": "#0078D4",
  SQL: "#6366F1",
  "EF Core": "#512BD4",
  "Microsoft Azure": "#0078D4",
  "Azure Functions": "#0078D4",
  "Blob Storage": "#0078D4",
  "Azure DevOps": "#0078D4",
  "Power BI": "#F2C811",
  "Microsoft Fabric": "#0078D4",
  "Azure Data Factory": "#0078D4",
  Git: "#F05032",
  GitHub: "#ffffff",
  "Visual Studio": "#5C2D91",
  "VS Code": "#007ACC",
  Postman: "#FF6C37",
  SSMS: "#CC2927",
  "Power Apps": "#742774",
  "Agile / Scrum": "#F59E0B",
};

const SkillPill = ({ skill, delay }) => {
  const [showTip, setShowTip] = useState(false);
  const Icon = ICON_MAP[skill.icon] || TbApi;
  const color = COLORS[skill.name] || "#06b6d4";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 280, damping: 18 }}
      className="relative flex flex-col items-center w-full sm:w-auto"
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <motion.div
        whileHover={{ scale: 1.28, y: -8, rotate: 4 }}
        whileTap={{ scale: 0.94 }}
        className="w-full sm:w-16 p-3 sm:p-0 h-auto sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-start sm:justify-center gap-3 sm:gap-0 cursor-default relative"
        style={{
          background: "linear-gradient(135deg, #0d0d1a 0%, #0a0a12 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          color,
          transition: "border-color 0.25s, box-shadow 0.25s, background 0.25s",
        }}
        onMouseEnter={(e) => {
          if (window.innerWidth >= 640) {
            e.currentTarget.style.borderColor = color + "70";
            e.currentTarget.style.boxShadow = `0 0 28px ${color}40, 0 0 8px ${color}20`;
            e.currentTarget.style.background = `linear-gradient(135deg, ${color}15 0%, #0a0a12 100%)`;
          }
        }}
        onMouseLeave={(e) => {
          if (window.innerWidth >= 640) {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.background = "linear-gradient(135deg, #0d0d1a 0%, #0a0a12 100%)";
          }
        }}
      >
        <Icon size={30} className="w-[24px] h-[24px] sm:w-[30px] sm:h-[30px]" />
        <span className="sm:hidden flex-1 min-w-0 font-mono text-[11px] leading-tight text-gray-300">{skill.name}</span>
      </motion.div>

      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.85 }}
            transition={{ duration: 0.15 }}
            className="hidden sm:block absolute top-full mt-2 font-mono text-[10px] text-gray-400 bg-[#0a0a12] border border-white/[0.08] px-2 py-1 rounded-md whitespace-nowrap z-10 pointer-events-none"
          >
            {skill.name}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Skills = () => {
  let delayCounter = 0;

  return (
    <section role="region" aria-label="Skills and technologies" className="w-full h-auto min-h-screen md:h-screen md:overflow-y-auto flex flex-col justify-center items-center px-4 sm:px-8 md:px-16 py-10 overflow-y-auto hide-scrollbar">
      <div className="w-full max-w-5xl mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px w-12 bg-sys-cyan flex-shrink-0" />
          <span className="font-mono text-xs text-sys-cyan tracking-widest uppercase whitespace-nowrap" aria-hidden="true">
            04 // Capabilities
          </span>
          <div className="h-px flex-1 bg-white/5" />
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-none mt-2">
          Core <span className="text-gradient">Arsenal.</span>
        </h2>
        <div className="h-[2px] w-20 bg-sys-cyan mt-5" />
      </div>

      <div className="w-full max-w-5xl flex flex-col gap-4 max-h-[68vh] overflow-y-auto md:max-h-[74vh] md:overflow-y-auto pr-2 md:pr-0">
        {skillGroups.map((cat, ci) => (
          <div key={cat.title}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: ci * 0.07 }}
              className="flex items-center gap-3 mb-3"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
                {cat.title}
              </span>
              <div className="h-px flex-1 bg-white/[0.04]" />
            </motion.div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4 w-full">
              {cat.skills.map((skill) => {
                const d = 0.025 * delayCounter++;
                return <SkillPill key={skill.name} skill={skill} delay={d} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
