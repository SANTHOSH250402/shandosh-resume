import {
  Mail,
  Phone,
  MapPin,
  Download,
  Briefcase,
  Code,
  GraduationCap,
  Award,
  Languages,
  Heart,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Users,
  Wrench,
  Trophy,
  Music,
  Wallet,
  Activity,
  Star,
  ChevronRight,
} from "lucide-react";

// Custom brand icons (not in lucide)
const LinkedinIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const GithubIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.16c-3.34.73-4.04-1.41-4.04-1.41a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.61c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.18s1-.32 3.3 1.23a11.37 11.37 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.3 4.3 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.23 3.22c0 4.61-2.81 5.63-5.48 5.92a2.86 2.86 0 0 1 .82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
  </svg>
);

const skills = {
  "IT Support & Troubleshooting": [
    "Remote Desktop Support",
    "Root Cause Analysis",
    "Issue Diagnosis",
    "Ticketing Systems",
    "Hardware Troubleshooting",
    "Mobile Troubleshooting",
    "Customer Resolution",
  ],
  "Software & Tools": [
    "McAfee Security Suite",
    "Windows OS Installation",
    "Windows Configuration",
    "MS Office Suite",
  ],
  "Development & IDEs": [
    "HTML5",
    "CSS3",
    "VS Code",
    "PyCharm",
    "Eclipse",
    "Prompt Engineering",
  ],
  "Business Skills": [
    "Upselling",
    "Customer Success",
    "Escalation Management",
    "Communication",
  ],
};

const highlights = [
  { icon: ShieldCheck, label: "98% Issue Resolution", desc: "Root-cause driven support" },
  { icon: Trophy, label: "Global Topper in Sales", desc: "Recognized upseller at Sutherland" },
  { icon: Headphones, label: "Enterprise AV Support", desc: "McAfee endpoint & security" },
  { icon: TrendingUp, label: "High CSAT Scores", desc: "Consistent customer delight" },
];

const experience = [
  {
    role: "Technical Support Engineer",
    sub: "McAfee Antivirus Process",
    company: "Sutherland Global Services",
    location: "Chennai, India",
    period: "Nov 2023 – June 2025",
    bullets: [
      "Provided comprehensive technical support and remote troubleshooting for McAfee antivirus and endpoint security products.",
      "Diagnosed and resolved complex customer issues related to software installation, activation, malware removal, system performance optimization, and OS configuration.",
      "Achieved a 98% issue resolution rate by effectively diagnosing root causes, utilizing troubleshooting workflows, and ensuring prompt customer follow-ups.",
      'Recognized as "Global Topper in Sales" among peers by consistently identifying upselling opportunities and converting technical support interactions into software upgrades.',
      "Handled technical escalations, documented troubleshooting steps in ticketing systems, and maintained high customer satisfaction (CSAT) scores.",
    ],
  },
];

const education = [
  {
    school: "Loyola Institute of Technology",
    degree: "B.E. in Electronics and Communication Engineering (ECE)",
    period: "2019 – 2023",
    score: "CGPA: 7.76 / 10",
  },
  {
    school: "Dr.G.M.T.T.V. Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2019",
    score: "Percentage: 75.6%",
  },
  {
    school: "Dr.G.M.T.T.T.V. Higher Secondary School",
    degree: "Secondary School Leaving Certificate (SSLC)",
    period: "2017",
    score: "Percentage: 96.4%  •  Gold Medalist",
    badge: "Gold Medalist",
  },
];

const languages = [
  { name: "English", level: "Professional" },
  { name: "Tamil", level: "Native" },
  { name: "Hindi", level: "Intermediate" },
];

const interests = [
  { icon: Music, label: "Music Production" },
  { icon: Wallet, label: "Personal Finance" },
  { icon: Activity, label: "Cricket" },
];

function SectionTitle({ icon: Icon, title, id }: { icon: any; title: string; id: string }) {
  return (
    <div id={id} className="flex items-center gap-3 mb-5 scroll-mt-24">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25">
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
      <div className="ml-auto hidden h-px flex-1 bg-gradient-to-r from-indigo-200 to-transparent sm:block" />
    </div>
  );
}

function Chip({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "indigo" | "cyan" | "amber" | "emerald" }) {
  const tones: Record<string, string> = {
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    amber: "bg-amber-50 text-amber-800 border-amber-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Decorative header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 font-display font-bold shadow-lg">
              SG
            </div>
            <span className="font-display text-lg font-semibold">Shandosh G</span>
          </div>
          <a
            href="#contact"
            className="no-print inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur transition hover:bg-white/10"
          >
            <Download className="h-4 w-4" /> Contact
          </a>
        </nav>

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-8 sm:pt-14">
          <div className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Open to Technical Support & IT Operations roles
          </div>

          <h1 className="rise rise-2 mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Hi, I'm <span className="grad-text">Shandosh G</span>
            <br className="hidden sm:block" />
            <span className="text-white/90">Technical Support Engineer</span>
          </h1>

          <p className="rise rise-3 mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Results-driven engineer delivering remote troubleshooting, endpoint security, and enterprise
            antivirus support — with a <span className="font-semibold text-white">98% issue resolution rate</span>{" "}
            and a global sales topper badge from Sutherland.
          </p>

          <div id="contact" className="rise rise-4 mt-8 flex flex-wrap items-center gap-2.5 scroll-mt-24">
            <a href="mailto:santhoshsneha256@gmail.com" className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-white/10">
              <Mail className="h-4 w-4 text-indigo-300" />
              santhoshsneha256@gmail.com
            </a>
            <a href="tel:+919080418109" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-white/10">
              <Phone className="h-4 w-4 text-cyan-300" />
              +91 90804 18109
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur">
              <MapPin className="h-4 w-4 text-emerald-300" />
              Chennai, India
            </span>
            <a href="https://www.linkedin.com/in/shandosh-g-ab51523b1/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-white/10">
              <LinkedinIcon className="h-4 w-4 text-sky-300" />
              shandosh-g-ab51523b1
            </a>
            <a href="https://github.com/SANTHOSH250402" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-white/10">
              <GithubIcon className="h-4 w-4 text-slate-200" />
              SANTHOSH250402
            </a>
          </div>

          {/* Highlight strip */}
          <div className="rise rise-5 mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10">
                <h.icon className="h-5 w-5 text-cyan-300" />
                <div className="mt-2 font-display text-sm font-semibold text-white">{h.label}</div>
                <div className="text-xs text-slate-300">{h.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left column */}
          <div className="space-y-10 lg:col-span-2">
            {/* About */}
            <section className="rise rise-2 glass rounded-3xl p-6 shadow-sm sm:p-8">
              <SectionTitle icon={Users} title="Professional Summary" id="about" />
              <p className="text-[15px] leading-relaxed text-slate-700">
                Results-driven <span className="font-semibold text-slate-900">Technical Support Engineer</span> with hands-on experience
                providing remote troubleshooting, endpoint security support, and issue resolution for enterprise
                antivirus software. Proven track record of achieving a{" "}
                <span className="font-semibold text-indigo-700">98% issue resolution rate</span> and recognized
                globally for upselling and customer conversion. Skilled in root cause analysis, software diagnostics,
                and customer handling. Seeking to leverage technical expertise to resolve complex IT issues and
                ensure seamless user experiences.
              </p>
            </section>

            {/* Experience */}
            <section className="rise rise-3 glass rounded-3xl p-6 shadow-sm sm:p-8">
              <SectionTitle icon={Briefcase} title="Experience" id="experience" />
              <div className="space-y-8">
                {experience.map((job) => (
                  <article key={job.role} className="relative timeline pl-10">
                    <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30">
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">{job.role}</h3>
                        <div className="text-sm font-medium text-indigo-700">{job.sub}</div>
                      </div>
                      <Chip tone="indigo">{job.period}</Chip>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                      <span className="font-semibold text-slate-800">{job.company}</span>
                      <span className="text-slate-400">•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {job.location}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {job.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-slate-700">
                          <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-500" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="rise rise-4 glass rounded-3xl p-6 shadow-sm sm:p-8">
              <SectionTitle icon={Code} title="Projects" id="projects" />
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:shadow-lg">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-red-100 to-pink-100 blur-2xl transition group-hover:scale-125" />
                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-md">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
                          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">YouTube Interface Clone</h3>
                        <div className="text-sm text-slate-500">Frontend UI replication</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Chip tone="slate">HTML5</Chip>
                      <Chip tone="slate">CSS3</Chip>
                      <Chip tone="emerald">Responsive</Chip>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-700">
                    <li className="flex gap-2.5">
                      <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-500" />
                      Developed a fully responsive YouTube front-end clone using modern HTML5 and CSS3.
                    </li>
                    <li className="flex gap-2.5">
                      <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-500" />
                      Designed a dynamic video-grid layout, interactive navigation UI, and sidebar elements to
                      accurately replicate the core user experience.
                    </li>
                    <li className="flex gap-2.5">
                      <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-500" />
                      Enhanced frontend structuring skills, responsive design understanding, and cross-browser
                      compatibility principles.
                    </li>
                  </ul>

                  <a
                    href="https://github.com/SANTHOSH250402"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Right column */}
          <aside className="space-y-10">
            {/* Skills */}
            <section className="rise rise-3 glass rounded-3xl p-6 shadow-sm">
              <SectionTitle icon={Wrench} title="Technical Skills" id="skills" />
              <div className="space-y-5">
                {Object.entries(skills).map(([category, items]) => {
                  const tone: "indigo" | "cyan" | "amber" | "emerald" =
                    category.includes("Support")
                      ? "indigo"
                      : category.includes("Software")
                      ? "cyan"
                      : category.includes("Dev")
                      ? "amber"
                      : "emerald";
                  return (
                    <div key={category}>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {category}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((s) => (
                          <Chip key={s} tone={tone}>
                            {s}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Education */}
            <section className="rise rise-4 glass rounded-3xl p-6 shadow-sm">
              <SectionTitle icon={GraduationCap} title="Education" id="education" />
              <div className="space-y-5">
                {education.map((e) => (
                  <div key={e.degree} className="relative border-l-2 border-indigo-200 pl-4">
                    <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 ring-4 ring-white" />
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <div className="font-display text-sm font-bold text-slate-900">{e.school}</div>
                      {e.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                          <Star className="h-3 w-3" /> {e.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[13px] leading-snug text-slate-700">{e.degree}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                      <span>{e.period}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-medium text-indigo-700">{e.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section className="rise rise-5 glass rounded-3xl p-6 shadow-sm">
              <SectionTitle icon={Languages} title="Languages" id="languages" />
              <div className="space-y-3">
                {languages.map((l) => (
                  <div key={l.name} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/60 px-3.5 py-2.5">
                    <div className="font-semibold text-slate-900">{l.name}</div>
                    <Chip tone="indigo">{l.level}</Chip>
                  </div>
                ))}
              </div>
            </section>

            {/* Interests */}
            <section className="rise rise-6 glass rounded-3xl p-6 shadow-sm">
              <SectionTitle icon={Heart} title="Interests" id="interests" />
              <div className="grid grid-cols-3 gap-2">
                {interests.map((i) => (
                  <div key={i.label} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white/60 p-3 text-center transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 text-indigo-700">
                      <i.icon className="h-5 w-5" />
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-700">{i.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="rise rise-6 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 p-6 text-white shadow-xl shadow-indigo-500/20">
              <Award className="h-7 w-7 text-cyan-200" />
              <h3 className="mt-3 font-display text-lg font-bold">Let's build seamless support together.</h3>
              <p className="mt-1 text-sm text-indigo-100">
                Open to Technical Support, IT Helpdesk, and Customer Success Engineering roles.
              </p>
              <a
                href="mailto:santhoshsneha256@gmail.com"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
            </section>
          </aside>
        </div>

        {/* Footer */}
        <footer className="no-print mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row">
          <div>© {new Date().getFullYear()} Shandosh G. Crafted with care.</div>
          <div className="flex items-center gap-4">
            <a href="mailto:santhoshsneha256@gmail.com" className="hover:text-indigo-700">Email</a>
            <a href="https://www.linkedin.com/in/shandosh-g-ab51523b1/" target="_blank" rel="noreferrer" className="hover:text-indigo-700">LinkedIn</a>
            <a href="https://github.com/SANTHOSH250402" target="_blank" rel="noreferrer" className="hover:text-indigo-700">GitHub</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
