import { useState, useEffect, ReactNode } from "react";
import { 
  ShieldCheck, 
  Cloud, 
  Monitor, 
  LifeBuoy, 
  Code, 
  Lock, 
  Network, 
  FileText, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  Download, 
  ExternalLink, 
  Menu, 
  X, 
  CheckCircle2,
  Award,
  GraduationCap,
  Briefcase,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Types ---
interface SkillCategory {
  title: string;
  icon: ReactNode;
  skills: string[];
}

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
}

interface ProjectItem {
  title: string;
  description: string;
}

interface CertificationItem {
  title: string;
  status?: string;
  date?: string;
}

// --- Data ---
const SKILLS: SkillCategory[] = [
  {
    title: "Identity & Access Management",
    icon: <ShieldCheck className="w-6 h-6 text-accent-blue" />,
    skills: ["SSO", "SCIM", "MFA", "Conditional Access", "RBAC", "Least Privilege", "Azure AD/Entra ID", "Okta (concepts)", "ConductorOne (transferable)"]
  },
  {
    title: "SaaS & Cloud Administration",
    icon: <Cloud className="w-6 h-6 text-accent-blue" />,
    skills: ["Microsoft 365 (Exchange, Teams, SharePoint, OneDrive)", "Google Workspace", "Slack", "Notion", "Zoom"]
  },
  {
    title: "Endpoint & MDM",
    icon: <Monitor className="w-6 h-6 text-accent-blue" />,
    skills: ["macOS Device Management", "Apple Business Manager (ABM)", "SimpleMDM", "Microsoft Intune", "Windows endpoint deployment & troubleshooting"]
  },
  {
    title: "Automation & Workflows",
    icon: <Code className="w-6 h-6 text-accent-blue" />,
    skills: ["User provisioning automation", "PowerShell", "Bash", "Python scripting", "iPaaS/workflow automation (n8n, Okta Workflows)"]
  },
  {
    title: "ITSM, CRM & Ticketing",
    icon: <LifeBuoy className="w-6 h-6 text-accent-blue" />,
    skills: ["Freshservice (Expert Certified)", "Freshdesk", "Hubspot", "Zendesk", "SLA-based incident triage", "Jira Service Management"]
  },
  {
    title: "Security & Compliance",
    icon: <Lock className="w-6 h-6 text-accent-blue" />,
    skills: ["Endpoint compliance", "Access audits", "Device security policies", "ISO 27001", "SOC 2 awareness", "Data privacy controls"]
  },
  {
    title: "License & SaaS Management",
    icon: <Briefcase className="w-6 h-6 text-accent-blue" />,
    skills: ["License utilization audits", "SaaS cost optimization", "Onboarding/offboarding workflow design", "Partnering with People Ops"]
  },
  {
    title: "Documentation & Self-Service",
    icon: <FileText className="w-6 h-6 text-accent-blue" />,
    skills: ["IT documentation", "Runbooks", "Process improvement", "Knowledge base development"]
  }
];

const EXPERIENCE: ExperienceItem[] = [
  {
    company: "mDoc Healthcare Limited",
    role: "IT Associate",
    period: "Aug 2025 – Jan 2026",
    description: [
      "Administered Google Workspace for the organization, managing user provisioning, de-provisioning, access control, password resets, and security configurations",
      "Provided L2 technical support for internal users across Windows systems and cloud-based SaaS tools, ensuring minimal downtime and fast resolution",
      "Managed IT asset inventory and device lifecycle — tracking assignments, configurations, and compliance across laptops and peripherals",
      "Supported endpoint configuration, troubleshooting, and maintenance; diagnosed and resolved hardware, software, and network-related issues",
      "Assisted with onboarding and offboarding processes, including account setup, access revocation, and device handover"
    ]
  },
  {
    company: "Bitscape Technology Services (MSP)",
    role: "Technical Support Engineer",
    period: "Jan 2023 – Aug 2025",
    description: [
      "Managed day-to-day Microsoft 365 administration for multiple enterprise MSP clients: user lifecycle, license assignment, Azure AD provisioning, MFA, and conditional access",
      "Executed user onboarding and offboarding procedures, ensuring secure, auditable access provisioning across SaaS platforms — partnering with HR and Operations",
      "Led macOS Mobile Device Management (MDM) implementation using Apple Business Manager (ABM) and SimpleMDM for automated device enrollment",
      "Performed endpoint deployment, configuration, and troubleshooting across Windows and macOS devices; enforced device compliance policies",
      "Administered Microsoft Intune for corporate mobile device management, enforcing security policies and access control across endpoints",
      "Conducted license utilization analysis across Microsoft, Oracle, and Adobe products, identifying underutilized licenses and optimizing SaaS costs",
      "Responded to incidents and service requests via Freshservice ticketing system, consistently meeting SLA requirements for finance, legal, and healthcare clients",
      "Delivered CRM and ITSM implementation, including service desk workflows and ITIL-aligned practices using Freshservice, Freshdesk and Hubspot"
    ]
  },
  {
    company: "Hillcity Schools",
    role: "ICT Subject Teacher & IT Support",
    period: "Dec 2021 – Nov 2022",
    description: [
      "Provided daily L1/L2 IT support to staff and students across the school's computer infrastructure",
      "Maintained and administered the school computer laboratory, managing device availability and software configurations"
    ]
  }
];

const PROJECTS: ProjectItem[] = [
  {
    title: "macOS MDM Implementation",
    description: "End-to-end setup of Apple Business Manager + SimpleMDM for automated Mac device enrollment, policy enforcement, and secure configuration across a corporate fleet."
  },
  {
    title: "Microsoft 365 Tenant Deployment",
    description: "Full M365 tenant configuration including Azure AD/Entra ID, Exchange Online, Teams, SharePoint, and security policy setup for enterprise clients."
  },
  {
    title: "User Provisioning Automation",
    description: "Designed and executed automated onboarding/offboarding workflows using Azure AD, reducing manual steps and improving access governance."
  },
  {
    title: "SaaS License Optimization",
    description: "Conducted utilization audits across Microsoft, Oracle, and Adobe products; identified underutilised licenses and reduced SaaS spend across multi-client environments."
  },
  {
    title: "Freshservice ITSM Implementation",
    description: "Delivered end-to-end ITSM deployment including service desk workflows, asset management, and ITIL-aligned practices; led presales demonstrations to enterprise clients."
  },
  {
    title: "Enterprise M365 Suite Deployment",
    description: "Planned and executed org-wide Office 365 rollout with secure configuration, user readiness training, and minimal service disruption."
  }
];

const CERTIFICATIONS: CertificationItem[] = [
  { title: "Microsoft Certified: Identity and Access Administrator Associate", status: "In Progress" },
  { title: "AWS Solutions Architect Associate", status: "Training — Jan 2025" },
  { title: "HubSpot Service Hub Software Certified", date: "Mar 2026" },
  { title: "Freshworks Freshdesk Expert Certification", date: "Apr 2023" },
  { title: "Fortinet NSE 1 Network Security Associate", date: "Sep 2022" }
];

const EDUCATION = [
  { school: "AltSchool Africa", degree: "Diploma, Cloud Engineering", year: "2024" },
  { school: "Ladoke Akintola University of Technology", degree: "B.Tech, Computer Engineering", year: "2021" }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display font-bold text-xl text-accent-blue tracking-tight">
          Toluwani<span className="text-dark-navy">.Ajani</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-dark-navy/70 hover:text-accent-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-accent-blue text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-blue/90 transition-all shadow-md hover:shadow-lg"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-dark-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border-blue overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-dark-navy"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold text-dark-navy mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-dark-navy/60 max-w-2xl text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      className="h-1.5 bg-accent-blue mt-4 rounded-full"
    />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent-blue/20 selection:text-accent-blue">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-white border border-border-blue px-4 py-2 rounded-full mb-6 shadow-sm"
            >
              <MapPin className="w-4 h-4 text-accent-blue" />
              <span className="text-xs font-semibold text-dark-navy/80 tracking-wide uppercase">
                Lagos, Nigeria · Remote-Ready · WAT GMT+1 · C2 English
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-dark-navy mb-6 leading-[1.1]"
            >
              Toluwani Temitayo <span className="text-accent-blue">Ajani</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl font-medium text-dark-navy/80 mb-4"
            >
              IT Support Engineer · Identity & Access Management · SaaS & Cloud Administration
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-dark-navy/60 mb-10 leading-relaxed italic"
            >
              "Keeping systems running, users productive, and data secure — remotely, reliably, and at scale."
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a 
                href="/cv.pdf" 
                download="Toluwani_Ajani_CV.pdf"
                className="bg-accent-blue text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20 hover:shadow-xl hover:shadow-accent-blue/30"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
              <a href="#contact" className="bg-white text-dark-navy border border-border-blue px-8 py-4 rounded-xl font-bold hover:bg-primary-bg transition-all shadow-sm">
                Contact Me
              </a>
            </motion.div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-blue rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/2 w-64 h-64 bg-blue-300 rounded-full blur-[100px]" />
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-primary-bg rounded-3xl overflow-hidden border-2 border-border-blue p-4">
                <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center overflow-hidden">
                  <img 
                    src="/profile.jpg" 
                    alt="Toluwani Ajani" 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent-blue text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-bold">5+</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Years Exp.</p>
              </div>
            </motion.div>
            
            <div>
              <SectionHeading title="About Me" />
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-dark-navy/70 leading-relaxed mb-6"
              >
                Results-driven IT Support Engineer with 5+ years of experience across MSP, healthcare, and education environments. I specialise in SaaS platform administration, identity & access management, endpoint lifecycle management, and ITSM operations.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-dark-navy/70 leading-relaxed"
              >
                I've supported enterprise clients across fintech, legal, and healthcare sectors — managing Microsoft 365, Google Workspace, Azure AD/Entra ID, macOS MDM, and ITSM tooling. I thrive in remote-first environments and love building scalable, well-documented IT operations.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Skills */}
      <section id="skills" className="py-24 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Core Skills" 
            subtitle="Specialized expertise in managing enterprise IT infrastructure and cloud operations." 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-8 rounded-card border border-border-blue card-hover group"
              >
                <div className="mb-6 p-3 bg-primary-bg rounded-xl inline-block group-hover:bg-accent-blue group-hover:text-white transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-dark-navy mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-sm text-dark-navy/60">
                      <CheckCircle2 className="w-4 h-4 text-accent-blue mt-0.5 shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section id="experience" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Professional Experience" />
          
          <div className="space-y-12 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-border-blue">
            {EXPERIENCE.map((item, idx) => (
              <motion.div 
                key={item.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-0 w-4 h-4 rounded-full bg-accent-blue border-4 border-white shadow-sm z-10" />
                
                <div className="w-full md:w-1/2 md:px-12">
                  <div className="bg-primary-bg p-8 rounded-card border border-border-blue card-hover">
                    <span className="inline-block px-3 py-1 bg-accent-blue text-white text-xs font-bold rounded-full mb-4">
                      {item.period}
                    </span>
                    <h3 className="text-2xl font-bold text-dark-navy mb-1">{item.role}</h3>
                    <p className="text-accent-blue font-semibold mb-6">{item.company}</p>
                    <ul className="space-y-3">
                      {item.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-dark-navy/70 leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-accent-blue mt-1 shrink-0" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Projects */}
      <section id="projects" className="py-24 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Key Projects" 
            subtitle="Real-world implementations and strategic IT initiatives delivered for enterprise clients." 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-card border border-border-blue card-hover flex flex-col h-full border-l-4 border-l-accent-blue"
              >
                <h3 className="text-xl font-bold text-dark-navy mb-4">{project.title}</h3>
                <p className="text-dark-navy/60 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education */}
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Certifications */}
            <div>
              <SectionHeading title="Certifications" />
              <div className="grid gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div 
                    key={cert.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 p-5 bg-primary-bg rounded-2xl border border-border-blue group hover:border-accent-blue transition-colors"
                  >
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:bg-accent-blue group-hover:text-white transition-colors">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-navy text-sm md:text-base">{cert.title}</h4>
                      <p className="text-xs font-semibold text-accent-blue mt-1">
                        {cert.status || cert.date}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionHeading title="Education" />
              <div className="grid gap-6">
                {EDUCATION.map((edu, idx) => (
                  <motion.div 
                    key={edu.school}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-accent-blue/20"
                  >
                    <div className="absolute left-0 top-0 w-1 h-1/2 bg-accent-blue" />
                    <div className="flex items-center gap-2 text-accent-blue mb-2">
                      <GraduationCap className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">{edu.year}</span>
                    </div>
                    <h4 className="text-xl font-bold text-dark-navy mb-1">{edu.degree}</h4>
                    <p className="text-dark-navy/60 font-medium">{edu.school}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-border-blue">
            <div className="grid lg:grid-cols-2">
              {/* Contact Info */}
              <div className="bg-dark-navy p-12 lg:p-16 text-white">
                <h2 className="text-4xl font-bold mb-8">Let's connect</h2>
                <p className="text-white/60 text-lg mb-12">
                  Interested in collaborating or have a role that fits my profile? Reach out via the form or through my contact details below.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-accent-blue transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/40 uppercase font-bold tracking-widest">Email</p>
                      <a href="mailto:ttoluwani55@gmail.com" className="text-lg font-medium hover:text-accent-blue transition-colors">ttoluwani55@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-accent-blue transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/40 uppercase font-bold tracking-widest">Phone</p>
                      <a href="tel:+2348117141275" className="text-lg font-medium hover:text-accent-blue transition-colors">+234 811 714 1275</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-accent-blue transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/40 uppercase font-bold tracking-widest">LinkedIn</p>
                      <a href="https://www.linkedin.com/in/toluwani-ajani/" target="_blank" rel="noreferrer" className="text-lg font-medium hover:text-accent-blue transition-colors">toluwani-ajani</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="p-12 lg:p-16">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark-navy uppercase tracking-wider">Name</label>
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        className="w-full px-5 py-4 bg-primary-bg border border-border-blue rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark-navy uppercase tracking-wider">Email</label>
                      <input 
                        type="email" 
                        placeholder="Your Email"
                        className="w-full px-5 py-4 bg-primary-bg border border-border-blue rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-navy uppercase tracking-wider">Message</label>
                    <textarea 
                      rows={5}
                      placeholder="How can I help you?"
                      className="w-full px-5 py-4 bg-primary-bg border border-border-blue rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all resize-none"
                    ></textarea>
                  </div>
                  <button className="w-full bg-accent-blue text-white py-5 rounded-xl font-bold text-lg hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20 hover:shadow-xl hover:shadow-accent-blue/30 flex items-center justify-center gap-2">
                    Send Message
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-border-blue">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-dark-navy/40 text-sm font-medium">
            © {new Date().getFullYear()} Toluwani Temitayo Ajani. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-dark-navy/40 hover:text-accent-blue transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-dark-navy/40 hover:text-accent-blue transition-colors text-sm font-bold uppercase tracking-widest">
              Resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
