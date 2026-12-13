import DayNightStory from './components/DayNightStory';
import React, { useState, useEffect, useMemo, useId } from 'react';
import QRCode from 'qrcode';
import heroArtwork from './enterprise-hero.webp';
import './enterprise.css';
import { COMPANY_INFO, buildVCardString, businessContacts } from './data/siteData';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  MessageSquare,
  Layers,
  QrCode,
  Cloud,
  ShieldCheck,
  Server,
  Smartphone,
  Sparkles,
  Lightbulb,
  Award,
  Handshake,
  UserCheck,
  Globe,
  CloudCog,
  Wrench,
  CheckCircle2,
  ShieldAlert,
  Boxes,
  Users,
  GraduationCap,
  Building2,
  Network,
  Cpu,
  Layout,
  Database,
  Sliders,
  TrendingUp,
  Lock,
  Headphones,
  Target,
  Clock,
  Mail,
  User,
  Briefcase,
  Download,
  FlipHorizontal,
  Send,
} from 'lucide-react';

// ============================================================================
// 1. CONTACT QR CODE
const ScannableQRCode = ({ value, size = 152 }) => {
  const { modules } = useMemo(() => QRCode.create(value, { errorCorrectionLevel: 'M' }), [value]);
  const count = modules.size;
  const quietZone = 4;
  const totalDim = count + quietZone * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${totalDim} ${totalDim}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Scannable vCard QR Code for Dharma Routhu - DN TECH SOLUTION"
      style={{ display: 'block', width: `${size}px`, height: `${size}px` }}
    >
      <rect width={totalDim} height={totalDim} fill="#FFFFFF" />
      {Array.from({ length: count }, (_, y) =>
        Array.from({ length: count }, (_, x) =>
          modules.get(y, x) ? (
            <rect
              key={`${x}-${y}`}
              x={x + quietZone}
              y={y + quietZone}
              width={1}
              height={1}
              fill="#10181C"
            />
          ) : null
        )
      )}
    </svg>
  );
};

// ============================================================================
// 2. COMPANY DATA & CONTENT
// ============================================================================
const PAGE_VIEWS = [
  { id: 'all', label: 'Complete Site' },
  { id: 'home', label: 'Home & Visiting Card' },
  { id: 'services', label: 'Services & Tech Stack' },
  { id: 'contact', label: 'Contact & vCard QR' },
];

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact Us', href: '#contact' },
];

const PORTFOLIO_PROJECTS = [
  {
    title: 'Digital Business Card & QR Contact Sharing',
    description: 'A mobile-friendly business card with a scannable QR code and downloadable vCard for saving business contact details.',
    technology: 'React · QR codes · vCard',
    demo: '#visiting-card',
  },
  {
    title: 'DN TECH SOLUTION Company Website',
    description: 'A responsive corporate website with a service catalogue and an AWS deployment pipeline. The printed ID-card URL and HTTPS domains serve the same build.',
    technology: 'React · Vite · AWS EC2',
  },
];

const SERVICE_FEATURES = [
  {
    title: 'Enterprise Software',
    description: 'Custom applications, integrations, and modern platforms for complex business workflows.',
    href: '#services',
    imageClass: 'feature-software',
  },
  {
    title: 'AI & Automation',
    description: 'Intelligent workflows, QR verification, and real-time operational visibility.',
    href: '#platforms',
    imageClass: 'feature-automation',
  },
  {
    title: 'Cloud & DevOps',
    description: 'Cloud architecture, automated deployments, and support for production systems.',
    href: '#technologies',
    imageClass: 'feature-cloud',
  },
];

const INTEGRATION_CAPABILITIES = [
  {
    title: 'Devices and edge systems',
    description: 'Connect scanners, sensors, and existing hardware to business applications so field events are available to the teams that need them.',
    imageClass: 'integration-devices',
  },
  {
    title: 'Partner integrations',
    description: 'Exchange orders, inventory data, and status updates with suppliers and partner systems through defined interfaces.',
    imageClass: 'integration-partners',
  },
  {
    title: 'Mobile applications',
    description: 'Give field teams access to operational workflows on Android and iOS, from QR scanning to real-time updates.',
    imageClass: 'integration-mobile',
  },
  {
    title: 'Software and API integrations',
    description: 'Connect applications, synchronize records, and automate handoffs across existing tools and new platforms.',
    imageClass: 'integration-software',
  },
];

const ABOUT_PILLARS = [
  {
    title: 'Innovation',
    description:
      'Applying modern software patterns, QR verification intelligence, and cloud-native architectures to solve real operational bottlenecks.',
    icon: Lightbulb,
  },
  {
    title: 'Quality',
    description:
      'Clean, maintainable codebases built with strict engineering standards, thorough testing, and long-term performance in mind.',
    icon: Award,
  },
  {
    title: 'Reliability',
    description:
      'Resilient backend systems and secure database architectures engineered for high availability across business-critical workflows.',
    icon: ShieldCheck,
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Transparent communication, milestone-driven execution, and dedicated technical support tailored to every client organization.',
    icon: Handshake,
  },
];

const SERVICES_DATA = [
  {
    id: 'qr-solutions',
    code: 'A',
    title: 'QR Code Based Applications',
    icon: QrCode,
    shortDescription:
      'QR Generation | Validation | Tracking | Fraud Detection and complete QR-driven business ecosystems.',
    overview:
      'We architect secure QR-driven platforms that connect physical products, assets, and personnel with instant cloud verification and audit trails.',
    items: [
      'QR Code Generation',
      'QR Code Scanning',
      'QR Code Validation',
      'QR Code Tracking',
      'QR-Based Attendance Systems',
      'QR-Based Inventory Management',
      'QR-Based Product Verification',
      'QR Fraud Detection Solutions',
      'QR-Based Digital Information Systems',
    ],
  },
  {
    id: 'web-development',
    code: 'B',
    title: 'Web Application Development',
    icon: Globe,
    shortDescription:
      'Enterprise & Custom Business Applications, dashboards, management systems, and workflow automation.',
    overview:
      'From enterprise web platforms to public-sector and NGO portals, we build responsive, role-based web systems integrated with REST APIs.',
    items: [
      'Custom Business Applications',
      'Enterprise Web Applications',
      'Admin Dashboards',
      'Management Information Systems',
      'Government & NGO Applications',
      'Workflow Automation',
      'Reporting & Analytics',
      'REST API Integration',
    ],
  },
  {
    id: 'java-development',
    code: 'C',
    title: 'Java Application Development',
    icon: Server,
    shortDescription:
      'Java 17 / 21 | Spring Boot 3 | Spring Security | Hibernate | REST APIs and scalable enterprise backends.',
    overview:
      'Specialized enterprise Java engineering designed for data integrity, transaction safety, and seamless relational database performance.',
    items: [
      'Core Java',
      'Advanced Java',
      'Java 8 / Java 17 / Java 21',
      'Spring Framework',
      'Spring Boot 3',
      'Spring MVC',
      'Spring Security',
      'Hibernate',
      'JPA',
      'RESTful APIs',
      'Microservices Architecture',
      'MySQL / SQL Server Integration',
    ],
  },
  {
    id: 'mobile-development',
    code: 'D',
    title: 'Android & iOS Application Development',
    icon: Smartphone,
    shortDescription:
      'Android & iOS (Native / Hybrid) mobile apps with API integration, push notifications, and QR scanning.',
    overview:
      'We deliver fast, field-ready Android and iOS applications empowering teams and customers with real-time mobile dashboards and scanning tools.',
    items: [
      'Android Application Development',
      'iOS Application Development',
      'Cross-Platform Mobile Applications',
      'API Integration',
      'Push Notifications',
      'Mobile Dashboard Applications',
      'QR Scanner Integration',
    ],
  },
  {
    id: 'cloud-devops',
    code: 'E',
    title: 'Cloud & DevOps Solutions',
    icon: CloudCog,
    shortDescription:
      'AWS (EC2, S3, RDS) | CI/CD | DevOps | Application Hosting and SSL-secured production setups.',
    overview:
      'Streamline software releases and infrastructure reliability with automated GitHub Actions, Azure DevOps, and AWS cloud environments.',
    items: [
      'AWS Cloud Deployment',
      'AWS EC2',
      'AWS S3',
      'AWS RDS',
      'CI/CD Pipeline Setup',
      'GitHub Actions',
      'Azure DevOps',
      'Application Hosting',
      'Server Configuration',
      'Domain & SSL Configuration',
    ],
  },
  {
    id: 'maintenance-support',
    code: 'F',
    title: 'Software Maintenance & Support',
    icon: Wrench,
    shortDescription:
      'Enhancements | Bug Fixes | Version Upgrades | Performance & Security Improvements and modernization.',
    overview:
      'Keep existing business applications fast, secure, and modern with structured refactoring, version upgrades, and proactive maintenance.',
    items: [
      'Existing Application Maintenance',
      'Legacy Application Modernization',
      'Spring MVC to Spring Boot Migration',
      'Java Version Upgrades',
      'Bug Fixing',
      'Performance Optimization',
      'Security Improvements',
      'Database Optimization',
      'Application Enhancements',
    ],
  },
];

const SPECIALIZED_SOLUTIONS = [
  {
    number: '01',
    title: 'QR-Based Fraud Detection Systems',
    description:
      'Cryptographically verifiable QR serialization to detect counterfeit goods, duplicate scans, and unauthorized distribution.',
    icon: ShieldAlert,
  },
  {
    number: '02',
    title: 'Digital Attendance Management',
    description:
      'Contactless QR and mobile check-in platforms with real-time shift logs, geolocation validation, and automated reports.',
    icon: UserCheck,
  },
  {
    number: '03',
    title: 'Inventory & Asset Management',
    description:
      'End-to-end stock tracking, warehouse movement audits, and lifecycle asset tagging using instant QR code scanning.',
    icon: Boxes,
  },
  {
    number: '04',
    title: 'Employee Management Systems',
    description:
      'Centralized workforce records, role assignments, leave workflows, performance tracking, and operational dashboards.',
    icon: Users,
  },
  {
    number: '05',
    title: 'School & Education Management',
    description:
      'Unified academic administration covering admissions, student attendance, fee records, timetables, and parent portals.',
    icon: GraduationCap,
  },
  {
    number: '06',
    title: 'NGO & Government Management Systems',
    description:
      'Transparent beneficiary tracking, field data collection, grant reporting, and compliant digital governance portals.',
    icon: Building2,
  },
  {
    number: '07',
    title: 'Custom ERP Solutions',
    description:
      'Modular enterprise resource planning tailored around your exact procurement, finance, operations, and reporting workflows.',
    icon: Network,
  },
  {
    number: '08',
    title: 'Business Automation Systems',
    description:
      'Eliminate manual spreadsheets and repetitive approvals with rule-based digital workflows and automated notifications.',
    icon: Cpu,
  },
];

const TECHNOLOGY_CATEGORIES = [
  { category: 'Backend', icon: Server, items: ['Java', 'Spring Boot', 'Spring MVC', 'Hibernate'] },
  { category: 'Frontend', icon: Layout, items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { category: 'Database', icon: Database, items: ['MySQL', 'MariaDB'] },
  { category: 'Cloud & Deployment', icon: Cloud, items: ['AWS EC2', 'AWS S3', 'Linux', 'Git', 'CI/CD'] },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement Analysis',
    description:
      'Deep-dive discovery into your business objectives, operational challenges, user roles, and compliance requirements.',
  },
  {
    step: '02',
    title: 'Planning & Architecture',
    description:
      'Designing scalable database schemas, secure API contracts, modular system architecture, and clear delivery milestones.',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description:
      'Crafting clean, intuitive, and responsive user interfaces focused on usability, accessibility, and brand consistency.',
  },
  {
    step: '04',
    title: 'Development',
    description:
      'Agile full-stack implementation using Java, Spring Boot, React.js, and modern mobile/cloud technologies.',
  },
  {
    step: '05',
    title: 'Testing & Quality Assurance',
    description:
      'Rigorous functional, API, security, and cross-device testing to ensure defect-free, high-performance execution.',
  },
  {
    step: '06',
    title: 'Deployment',
    description:
      'Seamless production rollout on AWS or dedicated servers with SSL configuration, monitoring, and zero-downtime setup.',
  },
  {
    step: '07',
    title: 'Maintenance & Support',
    description:
      'Continuous performance tuning, security updates, version upgrades, and responsive post-launch technical assistance.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Reliable Solutions',
    description:
      'Dependable application engineering designed to keep mission-critical business operations running smoothly.',
    icon: ShieldCheck,
  },
  {
    title: 'Scalable & Secure',
    description:
      'Modular, API-first system foundations ready to expand smoothly as your users, data, and operations grow.',
    icon: TrendingUp,
  },
  {
    title: 'On-Time Delivery',
    description:
      'Structured sprint planning, clear milestones, and disciplined execution focused on meeting agreed schedules.',
    icon: Clock,
  },
  {
    title: 'Client-Focused Approach',
    description:
      'Direct technical consulting, transparent communication, and complete transparency from concept to launch.',
    icon: Target,
  },

];

// ============================================================================
// 3. CUSTOM DN TECH SOLUTION VECTOR LOGO (MATCHING VISITING CARD SWOOSH MONOGRAM)
// ============================================================================
const BrandLogo = ({ showTagline = true, size = 'md' }) => {
  const logoId = useId();
  const iconHeight = size === 'lg' ? 54 : 42;
  const iconWidth = Math.round(iconHeight * 1.25);

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconWidth}
        height={iconHeight}
        viewBox="0 0 110 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${logoId}-dnWhiteMetal`} x1="16" y1="14" x2="54" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E6F3FF" />
            <stop offset="100%" stopColor="#94C5FF" />
          </linearGradient>
          <linearGradient id={`${logoId}-dnElectricBlue`} x1="52" y1="18" x2="96" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E1FF" />
            <stop offset="50%" stopColor="#007BFF" />
            <stop offset="100%" stopColor="#0044CC" />
          </linearGradient>
          <linearGradient id={`${logoId}-dnSwoosh`} x1="6" y1="68" x2="98" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2F9489" />
            <stop offset="48%" stopColor="#74E5D9" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Orbital Swoosh Arc */}
        <path
          d="M12 63C4 48 16 28 45 16C71 5 94 7 96 20C97 27 89 35 78 41C85 33 88 26 85 21C81 14 61 14 39 23C19 32 10 47 16 58C20 65 33 67 51 64C32 71 17 70 12 63Z"
          fill={`url(#${logoId}-dnSwoosh)`}
        />

        {/* Stylized 'D' */}
        <path
          d="M22 22H42C55 22 63 30 63 44C63 58 55 66 42 66H22L28 56H41C48.5 56 52.5 51.5 52.5 44C52.5 36.5 48.5 32 41 32H27L22 22Z"
          fill={`url(#${logoId}-dnWhiteMetal)`}
        />
        <path d="M25 36H35L30 66H20L25 36Z" fill={`url(#${logoId}-dnWhiteMetal)`} />

        {/* Stylized 'N' */}
        <path
          d="M64 66V24L74 33L88 52V24H98V66L88 57L74 38V66H64Z"
          fill={`url(#${logoId}-dnElectricBlue)`}
        />
        <g fill="#FFD478">
          <circle cx="41" cy="44" r="3.6" />
          <path d="M41 36.5v2m0 11v2m-7.5-7.5h2m11 0h2m-13-5.5 1.5 1.5m8 8 1.5 1.5m0-11-1.5 1.5m-8 8-1.5 1.5" stroke="#FFD478" strokeWidth="1.25" strokeLinecap="round" />
        </g>
        <path d="M84 24.5a5.8 5.8 0 1 0 2.5 9.9A5.3 5.3 0 0 1 84 24.5Z" fill="#DCF5FF" />
        <path d="M86.5 25.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" fill="#DCF5FF" />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-extrabold tracking-wider text-white leading-none ${
            size === 'lg' ? 'text-2xl' : 'text-sm sm:text-lg'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          DN <span className="text-[#74E5D9]">TECH SOLUTION</span>
        </span>
        {showTagline && (
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#74E5D9] mt-1">
            {COMPANY_INFO.tagline}
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [pageView, setPageView] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [cardSide, setCardSide] = useState('both');
  const [selectedService, setSelectedService] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [formData, setFormData] = useState({
    topic: 'general',
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [mailStatus, setMailStatus] = useState('');
  const [mailError, setMailError] = useState('');

  const contactEmail = formData.topic === 'support' ? COMPANY_INFO.supportEmail : COMPANY_INFO.inquiryEmail;
  const vCardPayload = useMemo(() => buildVCardString(), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowBackToTop(window.scrollY > 420);

      const pos = window.scrollY + 140;
      let currentSection = '#home';
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_ITEMS[i].href);
        if (el && el.offsetTop <= pos) {
          currentSection = NAV_ITEMS[i].href;
          break;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (pageView !== 'all') {
      setPageView('all');
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const handleDownloadVCard = () => {
    const blob = new Blob([vCardPayload], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Dharma_Routhu_DN_Tech_Solution.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendMail = async (event) => {
    event.preventDefault();
    if (mailStatus === 'sending') return;

    setMailStatus('sending');
    setMailError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Online mail is unavailable. Please email our support team.');
      }
      setFormData({ topic: formData.topic, name: '', email: '', phone: '', subject: '', message: '' });
      setMailStatus('sent');
    } catch (error) {
      setMailStatus('error');
      setMailError(error instanceof TypeError ? 'Could not connect. Try again or use the email link below.' : error.message);
    }
  };

  const showHomePage = pageView === 'all' || pageView === 'home';
  const showServicesPage = pageView === 'all' || pageView === 'services';
  const showContactPage = pageView === 'all' || pageView === 'contact';

  return (
    <div
      className="enterprise-site min-h-screen text-white"
    >


      {/* ===================================================================== */}
      {/* 1. STICKY RESPONSIVE NAVIGATION BAR                                   */}
      {/* ===================================================================== */}
      <header
        className={`sticky top-0 z-50 border-b border-[#74E5D9]/15 transition-all duration-300 ${
          scrolled
            ? 'bg-[#10181C]/95 backdrop-blur-xl shadow-2xl shadow-black/60'
            : 'bg-[#10181C]/85 backdrop-blur-lg'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            aria-label="DN TECH SOLUTION Home"
          >
            <BrandLogo showTagline={true} />
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href && pageView === 'all';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-sm font-medium transition-colors py-1 relative ${
                    isActive ? 'text-white' : 'text-[#CBD7D8] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#2F9489] to-[#74E5D9]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white dn-gradient-btn"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 rounded-xl bg-[#1B292F] border border-[#74E5D9]/25 text-white hover:border-[#74E5D9]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#041229]/98 backdrop-blur-xl border-b border-[#74E5D9]/25 px-4 pt-3 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-[#CBD7D8] hover:text-white bg-[#1B292F]/60 border border-transparent hover:border-[#74E5D9]/25"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white dn-gradient-btn"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* ===================================================================== */}
      {/* 2. STATIC MULTI-PAGE / VIEW SWITCHER BAR                              */}
      {/* ===================================================================== */}
      <main>
        {/* =================================================================== */}
        {/* 3. HERO SECTION                                                     */}
        {/* =================================================================== */}
        {showHomePage && (
          <>
            <section id="home" className="enterprise-hero">
              <img
                className="enterprise-hero-image"
                src={heroArtwork}
                alt="Engineers inspecting a robotic arm in a manufacturing lab"
                fetchPriority="high"
                decoding="async"
              />
              <div className="enterprise-shell enterprise-hero-content">
                <p className="brand-eyebrow">{COMPANY_INFO.brandMeaning}</p>
                <h1>Transforming Ideas Into Powerful Digital Solutions</h1>
                <p>We build intelligent software, web and mobile applications, QR platforms, and scalable enterprise systems that help businesses grow.</p>
                <div className="enterprise-actions">
                  <a className="enterprise-button enterprise-button-primary" href="#services" onClick={() => handleNavClick('#services')}>
                    Explore Our Services <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                  <a className="enterprise-button enterprise-button-secondary" href="#contact" onClick={() => handleNavClick('#contact')}>
                    Contact Us
                  </a>
                </div>
              </div>
            </section>

            <DayNightStory />

            <section className="enterprise-feature-section" aria-labelledby="enterprise-feature-title">
              <div className="enterprise-shell">
                <h2 id="enterprise-feature-title">What we build</h2>
                <div className="enterprise-features">
                  {SERVICE_FEATURES.map(({ title, description, href, imageClass }) => (
                    <a className="enterprise-feature" key={title} href={href} onClick={() => handleNavClick(href)}>
                      <div className={`enterprise-feature-image ${imageClass}`}>
                        <h3>{title}</h3>
                        <ArrowUpRight size={22} aria-hidden="true" />
                      </div>
                      <p>{description}</p>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {import.meta.env.DEV && new URLSearchParams(window.location.search).has('previewViews') && (
          <nav className="enterprise-view-nav" aria-label="Browse page views">
          <div className="enterprise-shell">
            {PAGE_VIEWS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={pageView === id}
                onClick={() => {
                  setPageView(id);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
              >
                {label}
              </button>
            ))}
          </div>
          </nav>
        )}

        {/* =================================================================== */}
        {/* 4. ABOUT DN TECH SOLUTION                                               */}
        {/* =================================================================== */}
        {showHomePage && (
          <section
            id="about"
            className="py-20 sm:py-24 bg-[#1B292F]/30 border-y border-[#74E5D9]/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-4">
                  Who We Are
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-5">
                  About{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    DN TECH SOLUTION
                  </span>
                </h2>
                <p className="text-[#CBD7D8] text-base leading-relaxed mb-4">
                  DN TECH SOLUTION is a technology-focused software development service provider
                  delivering innovative, reliable, and scalable digital solutions. We help
                  businesses, government organizations, NGOs, startups, and enterprises
                  transform their ideas into practical software applications.
                </p>
                <p className="text-[#CBD7D8] text-base leading-relaxed mb-7">
                  Day &amp; Night represents our continuous commitment to innovation,
                  technology and delivering reliable digital solutions. We start with client
                  requirements, design for maintainability, and test against the workflows
                  the software needs to support.
                </p>

                <p className="brand-statement">{COMPANY_INFO.brandStatement}</p>

                {/* Founder Card Strip */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#1B292F]/80 border border-[#74E5D9]/25 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2F9489]/30 to-[#74E5D9]/20 border border-[#74E5D9]/35 flex items-center justify-center text-[#74E5D9]">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-base">
                        {COMPANY_INFO.founder}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-[#74E5D9]">
                        {COMPANY_INFO.designation}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Pillars Grid */}
              <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
                {ABOUT_PILLARS.map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <div key={pillar.title} className="dn-glass rounded-2xl p-6">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2F9489]/25 to-[#74E5D9]/20 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center mb-4">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                      <p className="text-sm text-[#CBD7D8] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 5. INTERACTIVE VISITING CARD & SCANNABLE VCARD QR SHOWCASE          */}
        {/* =================================================================== */}
        {showHomePage && (
          <section id="visiting-card" className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  Digital Visiting Card &amp; vCard QR
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Scan to Save{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    Professional Contact
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  Scan the QR code with your phone camera, then tap Save Contact
                  to add Dharma Routhu’s name, role, company, and business email.
                </p>
              </div>

              {/* Card Side Switcher */}
              <div className="flex flex-wrap justify-center gap-2.5 mb-8">
                <button
                  type="button"
                  onClick={() => setCardSide('front')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    cardSide === 'front'
                      ? 'dn-gradient-btn text-white'
                      : 'bg-[#1B292F] text-[#CBD7D8] border border-[#74E5D9]/25 hover:text-white'
                  }`}
                >
                  <FlipHorizontal className="w-4 h-4" />
                  Front Side (Contact &amp; QR)
                </button>
                <button
                  type="button"
                  onClick={() => setCardSide('back')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    cardSide === 'back'
                      ? 'dn-gradient-btn text-white'
                      : 'bg-[#1B292F] text-[#CBD7D8] border border-[#74E5D9]/25 hover:text-white'
                  }`}
                >
                  <FlipHorizontal className="w-4 h-4" />
                  Back Side (Our Services)
                </button>
                <button
                  type="button"
                  onClick={() => setCardSide('both')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    cardSide === 'both'
                      ? 'dn-gradient-btn text-white'
                      : 'bg-[#1B292F] text-[#CBD7D8] border border-[#74E5D9]/25 hover:text-white'
                  }`}
                >
                  Show Both Sides
                </button>
              </div>

              {/* Cards Container */}
              <div
                className={`grid gap-7 ${
                  cardSide === 'both' ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'
                }`}
              >
                {/* FRONT OF VISITING CARD */}
                {(cardSide === 'front' || cardSide === 'both') && (
                  <div
                    className="rounded-3xl p-6 sm:p-8 border border-[#74E5D9]/35 shadow-2xl shadow-[#2F9489]/25 relative overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(125deg, #10181C 0%, #071E42 52%, #0A2E63 100%)',
                    }}
                  >
                    <div className="grid sm:grid-cols-12 gap-6 items-center">
                      <div className="sm:col-span-7">
                        <BrandLogo showTagline={true} />

                        <div className="mt-6 pl-3.5 border-l-[3px] border-[#74E5D9]">
                          <h3 className="text-2xl font-extrabold text-white">
                            {COMPANY_INFO.founder}
                          </h3>
                          <p className="text-sm font-semibold text-[#74E5D9] mt-0.5">
                            {COMPANY_INFO.designation}
                          </p>
                        </div>

                        <div className="mt-5 space-y-2.5 text-sm">
                          <a
                            href={`mailto:${COMPANY_INFO.inquiryEmail}`}
                            className="flex items-center gap-2.5 text-white hover:text-[#74E5D9] transition-colors break-all"
                          >
                            <Mail className="w-4 h-4 text-[#74E5D9] shrink-0" />
                            <span>{COMPANY_INFO.inquiryEmail}</span>
                          </a>


                        </div>
                      </div>

                      {/* Real Scannable QR Box */}
                      <div className="sm:col-span-5 flex flex-col items-center text-center p-4 rounded-2xl bg-[#10181C]/80 border border-[#74E5D9]/30">
                        <div className="p-2.5 bg-white rounded-xl shadow-lg mb-3">
                          <ScannableQRCode value={vCardPayload} size={144} />
                        </div>
                        <div className="text-xs font-bold text-white">
                          Scan to Save Contact
                        </div>
                        <div className="text-[11px] text-[#CBD7D8] mt-1 mb-3">
                          Company and business email
                        </div>
                        <button
                          type="button"
                          onClick={handleDownloadVCard}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white dn-gradient-btn"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download .VCF
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* BACK OF VISITING CARD */}
                {(cardSide === 'back' || cardSide === 'both') && (
                  <div
                    className="rounded-3xl p-6 sm:p-8 border border-[#74E5D9]/35 shadow-2xl shadow-[#2F9489]/25 flex flex-col justify-between"
                    style={{
                      background:
                        'linear-gradient(135deg, #10181C 0%, #1B292F 55%, #06254E 100%)',
                    }}
                  >
                    <div>
                      <div className="inline-block px-3.5 py-1 rounded-lg bg-gradient-to-r from-[#2F9489] to-[#74E5D9] text-[#10181C] font-extrabold text-xs uppercase tracking-wider mb-5">
                        Our Services
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <QrCode className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              QR Code Based Applications
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              QR Generation | Validation | Tracking | Fraud Detection
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <Globe className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              Web Application Development
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              Enterprise &amp; Custom Business Applications
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <Smartphone className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              Mobile App Development
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              Android &amp; iOS (Native / Hybrid)
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <Cloud className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              Deployment &amp; Cloud Solutions
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              AWS (EC2, S3, RDS) | CI/CD | DevOps | Hosting
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <Server className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              Java Application Development
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              Java 17 / 21 | Spring Boot 3 | Spring Security | Hibernate | REST APIs
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center shrink-0">
                            <Wrench className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              Application Support &amp; Maintenance
                            </div>
                            <div className="text-xs text-[#CBD7D8] mt-0.5">
                              Enhancements | Bug Fixes | Upgrades | Security
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 mt-6 border-t border-[#74E5D9]/20 text-xs font-semibold text-white">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#74E5D9] shrink-0" />
                        <span>Reliable Solutions</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-[#74E5D9] shrink-0" />
                        <span>Scalable &amp; Secure</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#74E5D9] shrink-0" />
                        <span>On-Time Delivery</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-[#74E5D9] shrink-0" />
                        <span>Client-Focused</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 6. OUR SERVICES (ALL 6 CATEGORIES A-F + DETAIL MODAL)               */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section
            id="services"
            className="py-20 sm:py-24 bg-[#1B292F]/25 border-t border-[#74E5D9]/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  What We Deliver
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Comprehensive{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    Software &amp; Digital Services
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  End-to-end engineering across QR code ecosystems, custom enterprise web
                  portals, Java Spring Boot backends, mobile apps, and AWS cloud
                  infrastructure.
                </p>
              </div>

              <div className="integration-showcase" aria-labelledby="integration-heading">
                <div className="integration-intro">
                  <h3 id="integration-heading">Connect the systems your business relies on</h3>
                  <p>Bring devices, partner platforms, mobile apps, and enterprise software into the same workflow.</p>
                </div>
                <div className="integration-grid">
                  {INTEGRATION_CAPABILITIES.map(({ title, description, imageClass }) => (
                    <article className="integration-card" key={title}>
                      <div className={`integration-artwork ${imageClass}`} aria-hidden="true" />
                      <div className="integration-card-content">
                        <h4>{title}</h4>
                        <p>{description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mb-5">Engineering services</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES_DATA.map((service) => {
                  const IconComp = service.icon;
                  return (
                    <article
                      key={service.id}
                      className="dn-glass rounded-2xl p-6 sm:p-7 flex flex-col h-full"
                    >
                      <div className="flex items-start justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl dn-gradient-btn flex items-center justify-center text-white">
                          <IconComp className="w-6 h-6" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2.5">{service.title}</h3>
                      <p className="text-sm text-[#CBD7D8] mb-5 leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <ul className="space-y-2 mb-6 flex-grow">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#DCE8F8]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#74E5D9] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-2 pt-4 border-t border-[#74E5D9]/15 text-sm font-semibold text-[#74E5D9] hover:text-white transition-colors"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 7. SPECIALIZED SOLUTIONS                                            */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section id="platforms" className="py-20 sm:py-24 bg-[#1B292F]/40 border-y border-[#74E5D9]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  Specialized Platforms
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Smart Digital Solutions{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    For Every Business
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  Purpose-built software platforms engineered to automate operations,
                  prevent counterfeiting, and bring real-time visibility across
                  organizations.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SPECIALIZED_SOLUTIONS.map((sol) => {
                  const IconComp = sol.icon;
                  return (
                    <div key={sol.number} className="dn-glass rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-extrabold text-[#74E5D9]">
                          #{sol.number}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">{sol.title}</h3>
                      <p className="text-sm text-[#CBD7D8] leading-relaxed">
                        {sol.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 8. TECHNOLOGIES WE WORK WITH                                        */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section id="technologies" className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  Technology Stack
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Technologies{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    We Work With
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  Battle-tested enterprise frameworks, modern frontend libraries,
                  relational databases, and cloud automation tools.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TECHNOLOGY_CATEGORIES.map((group) => {
                  const IconComp = group.icon;
                  return (
                    <div key={group.category} className="dn-glass rounded-2xl p-6">
                      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#74E5D9]/15">
                        <div className="w-9 h-9 rounded-lg bg-[#2F9489]/25 text-[#74E5D9] flex items-center justify-center">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{group.category}</h3>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#10181C]/80 border border-[#74E5D9]/20 text-xs sm:text-sm font-semibold text-[#E8F3FF] hover:border-[#74E5D9] hover:bg-[#2F9489]/20 transition-all"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#74E5D9]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 9. OUR DEVELOPMENT PROCESS (7 STEPS)                                */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section
            id="process"
            className="py-20 sm:py-24 bg-[#1B292F]/35 border-y border-[#74E5D9]/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  How We Build
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Our{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    Development Process
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  A structured, transparent seven-stage engineering lifecycle that turns
                  complex requirements into reliable production software.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="dn-glass rounded-2xl p-6">
                    <div className="w-10 h-10 rounded-xl dn-gradient-btn flex items-center justify-center font-extrabold text-sm text-white mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-[#CBD7D8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 10. WHY CHOOSE DN TECH SOLUTION                                         */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  Our Commitment
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Why Choose{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    DN TECH SOLUTION?
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  Practical technical consulting, clean engineering standards, and direct
                  accountability on every project we deliver.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WHY_CHOOSE_ITEMS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.title} className="dn-glass rounded-2xl p-6">
                      <div className="w-11 h-11 rounded-xl bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] flex items-center justify-center mb-4">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-[#CBD7D8] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* 11. CONTACT SECTION                                                 */}
        {/* =================================================================== */}
        {showServicesPage && (
          <section id="portfolio" className="enterprise-portfolio enterprise-shell" aria-labelledby="portfolio-heading">
            <h2 id="portfolio-heading">Portfolio</h2>
            <div className="enterprise-projects">
              {PORTFOLIO_PROJECTS.map((project) => (
                <article key={project.title} className="dn-glass rounded-2xl">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="project-technology">{project.technology}</p>
                  {project.demo && (
                    <a href={project.demo} onClick={() => handleNavClick(project.demo)}>
                      View Demo <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
        {showContactPage && (
          <section
            id="contact"
            className="py-20 sm:py-24 bg-[#1B292F]/35 border-t border-[#74E5D9]/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/20 border border-[#74E5D9]/30 text-[#74E5D9] mb-3">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
                  Have a Project{' '}
                  <span className="bg-gradient-to-r from-[#2F9489] to-[#74E5D9] bg-clip-text text-transparent">
                    in Mind?
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7D8]">
                  Let&apos;s discuss your ideas and turn them into powerful digital
                  solutions.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Business contacts and vCard */}
                <div className="lg:col-span-5 dn-glass rounded-2xl p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-white mb-1.5">
                    Contact Information
                  </h3>
                  <p className="text-sm text-[#CBD7D8] mb-6">
                    Choose the right contact for your inquiry.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#10181C]/70 border border-[#74E5D9]/15">
                      <div className="w-10 h-10 rounded-xl bg-[#2F9489]/20 text-[#74E5D9] flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#A5BBBD]">Name</div>
                        <div className="text-sm font-semibold text-white">
                          {COMPANY_INFO.founder}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#10181C]/70 border border-[#74E5D9]/15">
                      <div className="w-10 h-10 rounded-xl bg-[#2F9489]/20 text-[#74E5D9] flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#A5BBBD]">Company</div>
                        <div className="text-sm font-semibold text-white">
                          {COMPANY_INFO.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#10181C]/70 border border-[#74E5D9]/15">
                      <div className="w-10 h-10 rounded-xl bg-[#2F9489]/20 text-[#74E5D9] flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#A5BBBD]">Designation</div>
                        <div className="text-sm font-semibold text-white">
                          {COMPANY_INFO.designation}
                        </div>
                      </div>
                    </div>

                    <a className="enterprise-contact-website" href={COMPANY_INFO.website}>{COMPANY_INFO.website}</a>
                    {businessContacts.map(({ label, email }) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#10181C]/70 border border-[#74E5D9]/15 hover:border-[#74E5D9] transition-colors"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#2F9489]/20 text-[#74E5D9] flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-[#A5BBBD]">{label}</div>
                          <div className="text-sm font-semibold text-[#74E5D9] break-all">
                            {email}
                          </div>
                        </div>
                      </a>
                    ))}

                  </div>

                  {/* Scannable vCard QR */}
                  <div className="p-4 rounded-2xl bg-[#10181C]/85 border border-[#74E5D9]/25 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <div className="p-2 bg-white rounded-xl shrink-0">
                      <ScannableQRCode value={vCardPayload} size={144} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        Scan for Professional vCard
                      </div>
                      <p className="text-xs text-[#CBD7D8] leading-relaxed mb-2.5">
                        Scan with your camera to save <strong>{COMPANY_INFO.founder}</strong>{' '}
                        ({COMPANY_INFO.name}) with his role and the company email.
                      </p>
                      <button
                        type="button"
                        onClick={handleDownloadVCard}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#74E5D9] hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download .VCF File
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Project Inquiry Form */}
                <div className="lg:col-span-7 dn-glass rounded-2xl p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-white mb-1.5">
                    Send an Enquiry
                  </h3>
                  <p className="text-sm text-[#CBD7D8] mb-6">
                    Choose General Enquiries for new projects or Customer Support for help with an existing application.
                  </p>

                  <form onSubmit={handleSendMail} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#DCE9F8] mb-1.5" htmlFor="contact-topic">Enquiry type</label>
                      <select id="contact-topic" name="topic" value={formData.topic} onChange={handleFormChange} className="w-full px-4 py-3 rounded-xl bg-[#10181C] border border-[#74E5D9]/25 text-sm text-white">
                        <option value="general">General Enquiries</option>
                        <option value="support">Customer Support</option>
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#DCE9F8] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          maxLength={100}
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#10181C]/85 border border-[#74E5D9]/25 text-sm text-white placeholder-[#9CAFB2] focus:outline-none focus:border-[#74E5D9]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#DCE9F8] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          autoComplete="email"
                          maxLength={254}
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#10181C]/85 border border-[#74E5D9]/25 text-sm text-white placeholder-[#9CAFB2] focus:outline-none focus:border-[#74E5D9]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#DCE9F8] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          autoComplete="tel"
                          maxLength={40}
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#10181C]/85 border border-[#74E5D9]/25 text-sm text-white placeholder-[#9CAFB2] focus:outline-none focus:border-[#74E5D9]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#DCE9F8] mb-1.5"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          maxLength={150}
                          type="text"
                          required
                          placeholder="e.g., QR Tracking System / Java Web App"
                          value={formData.subject}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#10181C]/85 border border-[#74E5D9]/25 text-sm text-white placeholder-[#9CAFB2] focus:outline-none focus:border-[#74E5D9]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#DCE9F8] mb-1.5"
                      >
                        Project Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                          maxLength={4000}
                        rows={5}
                        required
                        placeholder="Describe your project goals, timeline, and key features..."
                        value={formData.message}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#10181C]/85 border border-[#74E5D9]/25 text-sm text-white placeholder-[#9CAFB2] focus:outline-none focus:border-[#74E5D9] resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={mailStatus === 'sending'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white dn-gradient-btn"
                    >
                      <Send className="w-4 h-4" />
                      {mailStatus === 'sending' ? 'Sending…' : 'Send Mail'}
                    </button>

                    {mailStatus === 'sent' && (
                      <p role="status" className="text-sm text-[#74E5D9]">Your enquiry was sent.</p>
                    )}
                    {mailStatus === 'error' && (
                      <p role="alert" className="text-sm text-white">
                        {mailError}{' '}
                        <a className="text-[#74E5D9] underline" href={`mailto:${contactEmail}`}>
                          Email {contactEmail}
                        </a>
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ===================================================================== */}
      {/* 12. FOOTER                                                            */}
      {/* ===================================================================== */}
      <footer className="bg-[#010713] border-t border-[#74E5D9]/15 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#74E5D9]/10">
            <div>
              <BrandLogo showTagline={true} />
              <p className="brand-eyebrow mt-3">{COMPANY_INFO.brandMeaning}</p>
              <p className="text-sm text-[#CBD7D8] mt-4 leading-relaxed">
                Delivering custom software engineering, QR code validation systems,
                enterprise Java applications, and cloud solutions for businesses, startups,
                NGOs, and organizations.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-[#CBD7D8]">
                <li>
                  <a
                    href="#home"
                    onClick={() => handleNavClick('#home')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={() => handleNavClick('#about')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#visiting-card"
                    onClick={() => handleNavClick('#visiting-card')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Visiting Card
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={() => handleNavClick('#services')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    onClick={() => handleNavClick('#portfolio')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={() => handleNavClick('#contact')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm text-[#CBD7D8]">
                <li>
                  <a
                    href="#services"
                    onClick={() => handleNavClick('#services')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Software Development
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={() => handleNavClick('#services')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    QR Applications
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={() => handleNavClick('#services')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Mobile Applications
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={() => handleNavClick('#services')}
                    className="hover:text-[#74E5D9] transition-colors"
                  >
                    Cloud Solutions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-[#CBD7D8]">
                {businessContacts.map(({ email }) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="break-all hover:text-[#74E5D9]">{email}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A5BBBD]">
            <span>Copyright &copy; 2026 DN TECH SOLUTION. All Rights Reserved.</span>
            <span>{COMPANY_INFO.tagline}</span>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* SERVICE DETAIL MODAL                                                  */}
      {/* ===================================================================== */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#010610]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#06162E] border border-[#74E5D9]/45 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-service-title"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F9489]/25 text-[#74E5D9] mb-2">
                  Service Category {selectedService.code}
                </span>
                <h3 id="modal-service-title" className="text-2xl font-extrabold text-white">
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close service modal"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-xl border border-[#74E5D9]/25 text-[#CBD7D8] hover:text-white hover:border-[#74E5D9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#CBD7D8] leading-relaxed mb-6">
              {selectedService.overview}
            </p>

            <div className="flex flex-wrap gap-2.5 mb-7">
              {selectedService.items.map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#2F9489]/15 border border-[#74E5D9]/25 text-xs sm:text-sm font-medium text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#74E5D9] shrink-0" />
                  {cap}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={() => {
                  setSelectedService(null);
                  handleNavClick('#contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white dn-gradient-btn"
              >
                Request Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#10181C] border border-[#74E5D9]/30 hover:border-[#74E5D9]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* BACK TO TOP BUTTON                                                    */}
      {/* ===================================================================== */}
      {showBackToTop && (
        <button
          type="button"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-6 bottom-6 z-40 w-11 h-11 rounded-xl dn-gradient-btn text-white flex items-center justify-center"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
