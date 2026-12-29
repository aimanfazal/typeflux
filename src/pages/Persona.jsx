import Nav from '../components/Nav';
import profilePic from '../assets/image.jpg';
import resumePdf from '/resume.pdf';
import { FaReact, FaJava, FaFile, FaCoffee } from "react-icons/fa";
import { SiFastapi, SiJavascript, SiTypescript, SiPython, SiGithub, SiLinkedin, SiLeetcode, SiMysql } from 'react-icons/si';
import { Code, Terminal, Mail } from 'lucide-react';

const techStack = [
    { name: 'C++', icon: Code },
    { name: 'SQL', icon: SiMysql },
    { name: 'Python', icon: SiPython },
    { name: 'Java', icon: FaJava },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'React', icon: FaReact },
    { name: 'FastAPI', icon: SiFastapi },
    { name: 'GitHub', icon: SiGithub },
];

const Persona = () => {
    return (
      <div className="persona-view view-shell relative min-h-screen text-white flex flex-col justify-between pt-3 pb-3 px-4 sm:pt-4 sm:pb-4 sm:px-10 md:pt-4 md:pb-5 md:px-12 overflow-x-hidden select-none hide-scrollbar">
        {/* Top Navigation */}
        <Nav />

        {/* Main Content Area - Abstract Mosaic Layout */}
        <main className="w-full max-w-5xl mx-auto my-auto py-6 sm:py-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-end">
            {/* Box 1: Identity Card (aiman) - Middle */}
            <div className="identity-card md:col-span-4 md:col-start-2 lg:col-start-3 lg:col-span-4 border border-zinc-900 bg-black/70 backdrop-blur-sm p-4 sm:p-5 lg:p-6 flex flex-col justify-between space-y-4 sm:space-y-5">
              <div className="space-y-3 sm:space-y-4">
                <h1 className="text-center font-pixel text-xl sm:text-2xl lg:text-3xl text-white tracking-wide">
                  aiman
                </h1>
                {/* Square Profile Image with subtle framing */}
                <div className="identity-photo relative w-full aspect-square max-w-[130px] sm:max-w-[160px] md:max-w-[180px] mx-auto overflow-hidden border border-zinc-800 bg-[#161616] p-1.5 sm:p-2">
                  <img
                    src={profilePic}
                    alt="Aiman Fazal"
                    className="w-full h-full object-cover grayscale contrast-105 hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                {/* Name & Identity */}
                <div className="text-center sm:text-left space-y-0.5 sm:space-y-1">
                  <p className="font-mono-code text-[11px] sm:text-xs text-zinc-400">
                    # Aiman Fazal
                  </p>
                  <p className="font-mono-code text-[10px] sm:text-xs text-zinc-500">
                    CS Undergraduate · Developer
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="persona-social pt-3 sm:pt-4 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono-code text-xs">
                <a
                  href="https://github.com/aimanfazal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="persona-social-box inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
                >
                  <SiGithub
                    size={14}
                    className="text-zinc-500 group-hover:text-white transition-colors"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/aimanfazal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="persona-social-box inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
                >
                  <SiLinkedin
                    size={14}
                    className="text-zinc-500 group-hover:text-white transition-colors"
                  />
                </a>
                <a
                  href="mailto:voidaiman.dev@gmail.com"
                  className="persona-social-box inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
                >
                  <Mail size={14} />
                </a>
                <a
                  href="https://leetcode.com/u/aimanfazal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="persona-social-box inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
                >
                  <SiLeetcode
                    size={14}
                    className="text-zinc-500 group-hover:text-[#FFA116] transition-colors"
                  />
                </a>
              </div>
            </div>

            {/* Box 2: Tech Stack Card (stack & tools) - Compact right box, bottom aligned */}
            <div className="crt-card stack-tools-card md:col-span-4 lg:col-span-6 self-end border border-zinc-900 bg-black/70 backdrop-blur-sm p-4 sm:p-5 lg:p-6 flex flex-col justify-start space-y-3 sm:space-y-2">
              <div className="flex items-center gap-2 text-zinc-500 font-mono-code text-xs">
                <Code size={13} />
                <span>// stack & tools</span>
              </div>

              <div className="persona-stack-grid grid grid-cols-2 gap-2 pt-0.5">
                {techStack.map((tech) => {
                  const IconComponent = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="persona-box stack-tile flex items-center gap-2 px-2.5 py-1.5 border border-zinc-900 bg-[#0d0d0d] hover:border-zinc-700 hover:bg-zinc-900/60 text-zinc-300 hover:text-white text-[10px] sm:text-xs font-mono-code transition-colors"
                    >
                      <IconComponent className="text-zinc-400 text-xs sm:text-sm flex-shrink-0" />
                      <span className="truncate">{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Box 3: Bio Card (whoami) - Extended to left, right edge does not align with stack box */}
            <div className="crt-card md:col-span-9 md:col-start-1 lg:col-start-1 lg:col-span-10 border border-zinc-900 bg-black/70 backdrop-blur-sm p-4 sm:p-5 lg:p-6 flex flex-col justify-start space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 text-zinc-500 font-mono-code text-xs">
                <Terminal size={13} />
                <span>// whoami</span>
              </div>

              <p className="text-zinc-300 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-sans">
                Curiosity writes the code, coffee keeps it running. I'm a
                Computer Science student passionate about building web
                applications, exploring new technologies, and tackling
                challenging problems.
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                I spend most of my time learning, creating, and turning ideas
                into projects — and I'm always open to collaborations, new
                challenges, and conversations with fellow builders.
              </p>

              {/* Actions: Download Resume & Buy Me A Coffee */}
              <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="persona-box action-button inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border border-zinc-700 bg-zinc-900 hover:border-zinc-500 hover:bg-zinc-800 text-white font-mono-code text-[10px] sm:text-xs transition-all duration-200"
                >
                  <FaFile size={11} />
                  <span>View Resume</span>
                </a>

                <a
                  href="https://buymeacoffee.com/aimanfazal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="persona-box action-button inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border border-zinc-800 bg-[#121212] hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400 hover:text-white font-mono-code text-[10px] sm:text-xs transition-all duration-200"
                >
                  <FaCoffee
                    size={11}
                    className="text-zinc-400 group-hover:text-white transition-colors"
                  />
                  <span>Buy Me A Coffee</span>
                </a>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Footer */}
        <footer className="w-full flex justify-between items-center text-[11px] sm:text-xs font-mono-code text-zinc-500 pt-3 shrink-0">
          <span>// about me</span>
          <span className="text-zinc-600">typeflux</span>
        </footer>
      </div>
    );
};

export default Persona;
