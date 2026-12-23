import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  BarChart3,
  Check,
  ChevronDown,
  Clapperboard,
  Code2,
  Compass,
  Lightbulb,
  Menu,
  Megaphone,
  Palette,
  PenTool,
  Send,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";

import studioImage from "@/assets/theos-digital-agency-studio.jpg";
import { Button } from "@/components/ui/button";
import { HeroScene, Marquee, MotionLayer } from "@/components/motion-layer";
import { StudioScrollStory } from "@/components/studio-scroll-story";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Our work", href: "#work" },
];

const approach = [
  {
    title: "Understand",
    text: "Research your users, identify their challenges, and uncover opportunities.",
    icon: Users,
  },
  {
    title: "Strategize",
    text: "Develop meaningful content strategies based on user insights and business objectives.",
    icon: Compass,
  },
  {
    title: "Create",
    text: "Transform strategic content into engaging designs, videos, and digital experiences.",
    icon: PenTool,
  },
  {
    title: "Connect",
    text: "Deliver your brand message through your website and social media platforms.",
    icon: Megaphone,
  },
  {
    title: "Grow",
    text: "Amplify your reach through social media marketing and Google Ads campaigns.",
    icon: BarChart3,
  },
];

const services = [
  {
    title: "Content strategy",
    detail: "Turn customer needs and business goals into clear, purposeful messaging.",
    value: "Stronger positioning, trust, and audience engagement.",
    icon: Lightbulb,
    number: "01",
  },
  {
    title: "Graphic design",
    detail: "Make your brand stand out and communicate its message with clarity.",
    value: "Better brand recognition and visual communication.",
    icon: Palette,
    number: "02",
  },
  {
    title: "Professional video editing",
    detail: "Shape raw footage into stories that showcase your offer and hold attention.",
    value: "More engaging storytelling and audience connection.",
    icon: Clapperboard,
    number: "03",
  },
  {
    title: "Website design & development",
    detail: "Build a credible, easy-to-use website that turns visitors into potential customers.",
    value: "A stronger digital presence and more lead opportunities.",
    icon: Code2,
    number: "04",
  },
  {
    title: "AI-powered video creation",
    detail: "Bring concepts to life with new, AI-assisted ways to tell your brand story.",
    value: "Creative flexibility and faster production possibilities.",
    icon: Sparkles,
    number: "05",
  },
  {
    title: "Social media marketing",
    detail: "Grow visibility, meaningful interactions, and a connected audience.",
    value: "Greater brand awareness and stronger customer relationships.",
    icon: Megaphone,
    number: "06",
  },
  {
    title: "Performance marketing (Google Ads & Meta Ads)",
    detail: "Reach relevant prospects with targeted campaigns designed to generate leads.",
    value: "Measurable performance and opportunities for business growth.",
    icon: Target,
    number: "07",
  },
];

const team = [
  {
    name: "Raja",
    title: "UI/UX designer · Creative strategist · Business & sales",
    initial: "R",
    tone: "team-tone-sage",
    bio: "With over 15 years of experience, Raja grew from graphic design into user experience and business development. He brings customer expectations and business goals together, making design purposeful, intuitive, and effective.",
    tags: ["UI/UX", "Creative strategy", "Business development"],
  },
  {
    name: "Girish Gilbert Raj",
    title: "Digital marketing · Content & performance",
    initial: "G",
    tone: "team-tone-rose",
    bio: "Girish began in media as a scriptwriter and program producer at Vijay TV, then worked in graphic design and video editing at Amazon. From SEO, he grew into performance marketing across Google Ads and Meta Ads, bringing content and campaigns together.",
    tags: ["Google & Meta Ads", "SEO", "Content strategy"],
  },
  {
    name: "Johnson",
    title: "Full-stack developer · AI video specialist",
    initial: "J",
    tone: "team-tone-blue",
    bio: "After starting out as a teacher, Johnson followed his interest in web design into full-stack development. He has contributed to the Money Pechu and Aionion Capital websites and creates AI-powered video content.",
    tags: ["Full-stack development", "Web design", "AI video"],
  },
];

const projects = [
  {
    name: "Eumaxindia",
    type: "Advertising agency · Digital growth",
    theme: "project-eumax",
    mark: "E.",
    description: "We developed the website and applied SEO to strengthen search visibility, alongside targeted Google and Meta Ads campaigns.",
    deliverables: "Website · SEO · Google Ads · Meta Ads",
  },
  {
    name: "Meritus AI",
    type: "Education · AI & robotics",
    theme: "project-meritus",
    mark: "m",
    description: "Website development, SEO, and targeted campaigns helped this AI and robotics education provider reach students and teachers.",
    deliverables: "Website · SEO · Digital advertising",
  },
  {
    name: "Money Pechu",
    type: "Digital presence · Audience growth",
    theme: "project-money",
    mark: "₹",
    description: "We supported its digital presence and audience growth with lead campaigns and consistent social content and design.",
    deliverables: "Website · Meta, Google & LinkedIn Ads · Social",
  },
  {
    name: "Aionion Capital",
    type: "Digital ecosystem · Lead generation",
    theme: "project-aionion",
    mark: "A",
    description: "We developed the website, ran multi-platform lead generation, and created social content and designs for consistent brand communication.",
    deliverables: "Website · Meta, Google & LinkedIn Ads · Social design",
  },
];

const serviceOptions = services.map((service) => service.title);

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email address.")
    .max(255, "Email must be 255 characters or fewer."),
  service: z.enum(serviceOptions as [string, ...string[]], {
    message: "Please choose a service.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little more about your project.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

type ContactValues = z.infer<typeof contactSchema>;

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Theos Digital — Brands built around people" },
      {
        name: "description",
        content:
          "Research-led branding, design, digital experiences and performance marketing for businesses ready to grow with purpose.",
      },
      { property: "og:title", content: "Theos Digital — Brands built around people" },
      {
        property: "og:description",
        content: "Research-led creative and digital experiences built to move brands forward.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});

  useEffect(() => {
    document.documentElement.dataset["hydrated"] = "true";
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()));
    if (!result.success) {
      const nextErrors: Partial<Record<keyof ContactValues, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in contactSchema.shape) {
          nextErrors[field as keyof ContactValues] ??= issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }
    setFieldErrors({});
    setSubmittedName(result.data.name);
    event.currentTarget.reset();
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <MotionLayer />
      <header className="site-header sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <nav className="page-container flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <a href="#home" className="brand-lockup" aria-label="Theos Digital home" onClick={closeMenu}>
            <span className="brand-symbol" aria-hidden="true"><Asterisk size={24} strokeWidth={2.5} /></span>
            <span className="brand-type">Theos Digital<small>CREATIVE STUDIO</small></span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>{link.label}</a>
            ))}
          </div>
          <Button asChild className="hidden rounded-sm bg-brand px-5 text-sm font-semibold text-primary-foreground hover:bg-brand-dark sm:inline-flex">
            <a href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-10 md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </nav>
        {menuOpen && (
          <div className="border-t border-border bg-background px-6 py-5 md:hidden">
            <div className="page-container flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.href} className="nav-link py-1" href={link.href} onClick={closeMenu}>{link.label}</a>
              ))}
              <Button asChild className="mt-1 w-full rounded-sm bg-brand text-primary-foreground hover:bg-brand-dark">
                <a href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <section id="home" className="hero-section relative scroll-mt-20">
        <div className="page-container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> RESEARCH · CREATIVITY · DIGITAL GROWTH</p>
            <h1>We build brands<br />around <em>people.</em></h1>
            <p className="hero-deck">With over 15 years of combined experience in design, video, user experience, and strategic digital marketing, we help businesses build meaningful brands and impactful digital experiences.</p>
            <div className="hero-actions">
              <Button asChild className="h-12 rounded-sm bg-brand px-6 font-semibold text-primary-foreground hover:bg-brand-dark">
                <a href="#work">Explore our work <ArrowRight size={16} /></a>
              </Button>
              <a href="#approach" className="text-action">How we think <ArrowDownRight size={17} /></a>
            </div>
            <div className="hero-proof">
              <div className="proof-mark" aria-hidden="true"><Check size={17} /></div>
              <p><strong>15+ years of combined experience</strong><span>People-first research. Creativity with purpose. Built for growth.</span></p>
            </div>
          </div>
          <div className="hero-image-wrap">
            <img src={studioImage} alt="A quiet creative studio with brand references, a laptop and a video camera" width={1600} height={1056} fetchPriority="high" />
            <div className="hero-image-label"><span className="label-dot" /> GOOD THINKING, MADE VISIBLE <ArrowUpRight size={14} /></div>
            <div className="hero-image-index">01 <span>/</span> 04</div>
            <HeroScene />
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
        </div>
      </section>

      <StudioScrollStory />
      <Marquee />

      <section id="about" className="section-pad about-section scroll-mt-20">
        <div className="page-container">
          <div className="section-heading about-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</p>
            <h2>Our process begins<br />with <em>people,</em> not pixels.</h2>
          </div>
          <div className="about-body">
            <blockquote>“Great design begins with understanding, not aesthetics. Our process begins with people, not pixels.”</blockquote>
            <div className="about-description">
              <p>We start by understanding your audience, their expectations, and the challenges they face. These insights help us find the right solutions and shape a clear strategy.</p>
              <p>Then we turn that strategy into purposeful content, creative design, professional video, intuitive digital experiences, and marketing that connects your brand with the right people.</p>
              <a href="#approach" className="text-action">A closer look at our approach <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="purpose-grid">
            <article className="purpose-card purpose-mission">
              <span className="purpose-icon"><Target size={20} /></span><p className="eyebrow">OUR MISSION</p>
              <h3>Build brands that understand people.</h3>
              <p>Our mission is to help brands communicate with purpose and grow through meaningful digital experiences.</p>
            </article>
            <article className="purpose-card purpose-vision">
              <span className="purpose-icon"><Sparkles size={20} /></span><p className="eyebrow">OUR VISION</p>
              <h3>Turn emerging technology into human-centred solutions.</h3>
              <p>Our vision is to embrace change, solve real-world challenges, and keep branding and digital marketing at the heart of what we do.</p>
            </article>
            <div className="purpose-stat"><span className="stat-number">15<span>+</span></span><p>years of shared<br />creative experience</p><span className="stat-rule" /></div>
          </div>
        </div>
      </section>

      <section id="approach" className="section-pad approach-section scroll-mt-20">
        <div className="page-container">
          <div className="section-heading approach-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> OUR APPROACH</p><h2>Understand. Strategize.<br /><em>Create. Connect. Grow.</em></h2></div>
            <p className="section-intro">Every project starts with the business, its audience, and its challenges. We combine research, strategy, creative work, and marketing to build digital solutions with purpose.</p>
          </div>
          <div className="process-tabs" role="tablist" aria-label="Our five-step process">
            {approach.map((step, index) => (
              <button
                key={step.title}
                role="tab"
                id={`process-tab-${index}`}
                aria-selected={activeStep === index}
                aria-controls="process-panel"
                className={`process-tab${activeStep === index ? " is-active" : ""}`}
                onClick={() => setActiveStep(index)}
              ><span className="process-number">0{index + 1}</span><span>{step.title}</span><ArrowUpRight size={15} /></button>
            ))}
          </div>
          <article id="process-panel" role="tabpanel" aria-labelledby={`process-tab-${activeStep}`} className="process-panel">
            {(() => {
              const current = approach[activeStep];
              if (!current) return null;
              const StepIcon = current.icon;
              return <>
                <div className="process-panel-index">0{activeStep + 1}<span> / 05</span></div>
                <div className="process-panel-icon"><StepIcon size={25} strokeWidth={1.6} /></div>
                <div className="process-panel-copy"><p className="eyebrow">STEP 0{activeStep + 1}</p><h3>{current.title}<span>.</span></h3><p>{current.text}</p></div>
                <div className="process-panel-note"><span>ONE GOOD THING LEADS TO ANOTHER</span><ArrowDownRight size={20} /></div>
              </>;
            })()}
          </article>
        </div>
      </section>

      <section className="cta-band"><div className="page-container"><h2>From audience insight to meaningful growth.</h2><a href="#contact" className="cta-pill">Talk about your project <ArrowRight size={16} /></a></div></section>

      <section id="services" className="section-pad services-section scroll-mt-20">
        <div className="page-container">
          <div className="section-heading services-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> OUR EXPERTISE</p><h2>Turning business challenges<br />into <em>digital opportunities.</em></h2></div>
            <div className="services-aside"><p>Content. Creativity.<br />Technology. Marketing.<br />All working toward growth.</p><ArrowDownRight size={24} /></div>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const ServiceIcon = service.icon;
              return <article key={service.number} className="service-item"><span className="service-number">{service.number}</span><span className="service-icon"><ServiceIcon size={22} strokeWidth={1.7} /></span><div><h3>{service.title}</h3><p>{service.detail}</p><p className="service-value">Business value · {service.value}</p></div><ArrowUpRight className="service-arrow" size={18} /></article>;
            })}
          </div>
        </div>
      </section>

      <section id="team" className="section-pad team-section scroll-mt-20">
        <div className="page-container">
          <div className="section-heading team-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> OUR TEAM</p><h2>Different expertise.<br /><em>One creative vision.</em></h2></div><p className="section-intro">Designers, strategists, marketers, and technology enthusiasts united by a shared passion for building brands and meaningful digital experiences.</p></div>
          <div className="team-grid">
            {team.map((person, index) => <article key={person.name} className="team-card">
              <div className={`team-art ${person.tone}`}><span className="team-art-index">0{index + 1} / THE STUDIO</span><span className="team-monogram">{person.initial}</span><span className="team-art-stamp">N<span>®</span></span></div>
              <div className="team-card-content"><p className="team-title">{person.title}</p><h3>{person.name}<ArrowUpRight size={16} /></h3><p className="team-bio">{person.bio}</p><div className="tag-list">{person.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="work" className="section-pad work-section scroll-mt-20">
        <div className="page-container">
          <div className="section-heading work-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> A FEW GOOD PARTNERSHIPS</p><h2>Turning business challenges<br />into <em>digital success stories.</em></h2></div><a href="#contact" className="text-action">Have a challenge for us? <ArrowUpRight size={16} /></a></div>
          <div className="project-grid">
            {projects.map((project, index) => <article className="project-card" key={project.name}>
              <div className={`project-art ${project.theme}`}><span className="project-index">0{index + 1} / CASE STUDY</span><span className="project-mark">{project.mark}</span><span className="project-art-type">{project.type}</span><ArrowUpRight className="project-open" size={19} /></div>
              <div className="project-info"><div><p className="project-category">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p></div><p className="project-deliverables">{project.deliverables}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="cta-band"><div className="page-container"><h2>We turn insights into ideas, experiences, and growth.</h2><a href="#work" className="cta-pill">Explore our work <ArrowRight size={16} /></a></div></section>

      <section id="contact" className="contact-section scroll-mt-20">
        <div className="page-container contact-layout">
          <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" /> LET’S MAKE SOMETHING MATTER</p><h2>We don’t just build digital experiences.<br /><em>We build opportunities for brands to grow.</em></h2><p>Tell us about your audience, your business goals, and the challenges you want to solve.</p><div className="contact-side-note"><span className="contact-note-icon"><Send size={17} /></span><span>GOOD THINGS START WITH A CONVERSATION.</span></div></div>
          <div className="contact-form-wrap">
            <form onSubmit={onSubmit} noValidate>
              <div className="form-row"><label className="form-field"><span>Your name</span><input name="name" autoComplete="name" placeholder="Jane Smith" maxLength={100} aria-invalid={!!fieldErrors.name} />{fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}</label><label className="form-field"><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="jane@company.com" maxLength={255} aria-invalid={!!fieldErrors.email} />{fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}</label></div>
              <label className="form-field"><span>How can we help?</span><span className="select-wrap"><select name="service" defaultValue="" aria-invalid={!!fieldErrors.service}><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}</select><ChevronDown size={16} /></span>{fieldErrors.service && <span className="field-error">{fieldErrors.service}</span>}</label>
              <label className="form-field"><span>A little about your project</span><textarea name="message" placeholder="What are you hoping to make possible?" rows={3} maxLength={2000} aria-invalid={!!fieldErrors.message} />{fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}</label>
              <div className="form-submit-row"><Button type="submit" className="h-12 rounded-sm bg-brand px-6 font-semibold text-primary-foreground hover:bg-brand-dark">Send an enquiry <ArrowRight size={16} /></Button><span>We’ll take it from here.</span></div>
              {submittedName && <p className="form-success" role="status"><Check size={17} /> Thank you, {submittedName}. Your enquiry is ready; this preview doesn’t yet send messages to an inbox.</p>}
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer"><div className="page-container"><div className="footer-main"><a href="#home" className="brand-lockup"><span className="brand-symbol" aria-hidden="true"><Asterisk size={24} strokeWidth={2.5} /></span><span className="brand-type">Theos Digital<small>CREATIVE STUDIO</small></span></a><p>Insights into ideas.<br />Experiences into growth.</p><a href="#home" className="back-to-top" aria-label="Back to top"><ArrowUpRight size={20} /></a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Theos Digital. All rights reserved.</p><div>{navLinks.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}</div><span>BRANDING · DIGITAL · GROWTH</span></div></div></footer>
    </main>
  );
}