import Nav from '../components/Nav';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        role: "Hacktoberfest Participant",
        company: "Hacktoberfest",
        period: "2026",
        location: "Remote / India",
        points: [
            "Built open-weight projects for DEV Challenges: Sloth Organizer, Dead Stock Dost, and PhotoProof.",
            "Earned Completionist and Completionist++ milestones (25/29 stickers)"
        ],
        tags: ["Open Source AI", "OpenCLIP", "Tiger Data", "Fine-Tuning"]
    },
    {
        role: "Google Cloud Study Jam",
        company: "GDG on Campus, BCE Patna",
        period: "2025",
        location: "Patna, India",
        points: [
            "Completed hands-on labs in Google Cloud fundamentals and GenAI application development using Gemini."
        ],
        tags: ["Google Cloud", "Gemini", "GenAI"]
    }
];

const education = [
    {
        degree: "Bachelor of Technology (CSE)",
        institution: "Bakhtiyarpur College of Engineering",
        location: "Patna, India",
        period: "2024 – 2028",
        grade: "CGPA: 8.8",
    },
    {
        degree: "Higher Secondary (Class XII - PCM)",
        institution: "Techno Mission International School",
        location: "Bhagalpur, India",
        period: "2021 – 2023",
        grade: "Percentage: 89.4%",
    }
];

const achievements = [
    {
        title: "200+ DSA Problems Solved",
        desc: "Solved 200+ problems on LeetCode and GeeksforGeeks using C++."
    },
    {
        title: "Open Source · OSCI ’26",
        desc: "Contributed to open-source projects with 10+ successful pull requests."
    },
    {
        title: "Leadership & Community",
        desc: "Tech Lead at GDG on Campus, BCE Patna; member of the Bytes.io college coding club. Also participated in Smart India Hackathon 2025."
    }
];

const Journey = () => {
    return (
        <div className="journey-view view-shell relative min-h-screen text-white flex flex-col justify-between pt-3 pb-3 px-4 sm:pt-4 sm:pb-4 sm:px-10 md:pt-4 md:pb-5 md:px-12 overflow-x-hidden select-none hide-scrollbar">
            {/* Top Navigation */}
            <Nav />

            {/* Main Content - Abstract Mosaic Layout */}
            <main className="w-full max-w-5xl mx-auto my-auto py-6 sm:py-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-1 lg:gap-6 items-end">
                    {/* Box 1: Experience Card - Middle */}
                    <div className="crt-card journey-experience md:col-span-5 md:col-start-4 lg:col-start-2 lg:col-span-6 border border-zinc-900 bg-[#0a0a0a]/90 backdrop-blur-sm p-6 sm:p-8 flex flex-col space-y-6">
                        <div className="journey-section-heading flex items-center justify-between border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2 text-zinc-400 font-mono-code text-xs">
                                <Briefcase size={14} className="text-zinc-500" />
                                <span>// experience</span>
                            </div>
                            <span className="font-mono-code text-[11px] text-zinc-600">work history</span>
                        </div>

                        <div className="experience-list space-y-5">
                            {experiences.map((exp, idx) => (
                                <div key={idx} className="experience-entry space-y-3">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                        <div>
                                            <h3 className="font-pixel text-base sm:text-lg text-white tracking-wide">
                                                {exp.role}
                                            </h3>
                                            <div className="journey-title-row flex items-center gap-1.5 mt-1">
                                                <span className="text-sm sm:xs text-zinc-200 tracking-wide">{exp.company}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-row sm:flex-col sm:items-end gap-2 sm:gap-0 font-mono-code text-[11px] text-zinc-500">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={11} className="text-zinc-600" />
                                                {exp.period}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin size={11} className="text-zinc-600" />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>

                                    <ul className="space-y-1.5 pt-1 text-xs text-zinc-300 font-sans leading-relaxed list-disc list-inside marker:text-zinc-600">
                                        {exp.points.map((pt, i) => (
                                            <li key={i}>{pt}</li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-1.5 pt-2 font-mono-code text-[10px] text-zinc-400">
                                        {exp.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="border border-zinc-900 bg-zinc-950 px-2 py-0.5 rounded"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Box 2: Education Card - Next right to experience, aligned to its bottom */}
                    <div className="crt-card journey-education md:col-span-4 lg:col-span-4 self-end border border-zinc-900 bg-[#0a0a0a]/90 backdrop-blur-sm p-6 sm:p-8 flex flex-col space-y-6">
                        <div className="journey-section-heading flex items-center justify-between border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2 text-zinc-400 font-mono-code text-xs">
                                <GraduationCap size={15} className="text-zinc-500" />
                                <span>// education</span>
                            </div>
                            <span className="font-mono-code text-[11px] text-zinc-600">academics</span>
                        </div>

                        <div className="space-y-6">
                            {education.map((edu, idx) => (
                                <div
                                    key={idx}
                                    className={`education-entry space-y-2 ${idx !== 0 ? 'pt-5 border-t border-zinc-900/80' : ''}`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono-code text-[11px] text-zinc-500 flex items-center gap-1">
                                            <Calendar size={11} className="text-zinc-600" />
                                            {edu.period}
                                        </span>
                                        <span className="education-grade font-mono-code text-[11px] text-amber-400/90 border border-amber-500/20 bg-amber-500/5 px-2 py-0.5 rounded">
                                            {edu.grade}
                                        </span>
                                    </div>

                                    <div>
                                        <p className="font-mono-code text-[11px] text-zinc-500">
                                            {edu.degree}
                                        </p>
                                        <h3 className="journey-title font-pixel text-sm sm:text-base text-white tracking-wide pt-0.5">
                                            {edu.institution}
                                        </h3>
                                        <p className="font-mono-code text-[11px] text-zinc-600">
                                            {edu.location}
                                        </p>
                                    </div>
                                    {edu.highlights && (
                                        <p className="text-xs text-zinc-400 font-sans pt-1 leading-relaxed">
                                            <span className="text-zinc-500 font-mono-code text-[11px]">Focus: </span>
                                            {edu.highlights}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Box 3: Highlights & Achievements Card - Stretched to left underneath */}
                    <div className="crt-card journey-highlights md:col-span-9 md:col-start-1 lg:col-start-2 lg:col-span-10 border border-zinc-900 bg-[#0a0a0a]/90 backdrop-blur-sm p-6 sm:p-8 flex flex-col space-y-4">
                        <div className="journey-section-heading flex items-center justify-between border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2 text-zinc-400 font-mono-code text-xs">
                                <Award size={14} className="text-zinc-500" />
                                <span>// highlights</span>
                            </div>
                            <span className="font-mono-code text-[11px] text-zinc-600">achievements</span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 pt-1">
                            {achievements.map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`achievement-row border border-zinc-900 bg-[#0d0d0d] p-3 flex flex-col gap-1 hover:border-zinc-800 transition-colors`}
                                >
                                    <div className="achievement-row-heading">
                                        <span className="font-mono-code text-xs text-white font-medium">{item.title}</span>
                                        <span className="achievement-meter" aria-hidden="true">{Array.from({ length: 8 }, (_, segment) => <i key={segment} />)}</span>
                                    </div>
                                    <span className="text-xs text-zinc-400 font-sans leading-relaxed">{item.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Footer */}
            <footer className="w-full flex justify-between items-center text-xs font-mono-code text-zinc-500 pt-6">
                <span>// journey</span>
                <span className="text-zinc-600">typeflux</span>
            </footer>
        </div>
    );
};

export default Journey;
