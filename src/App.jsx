import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Content: edit here, the page renders from these objects            */
/* ------------------------------------------------------------------ */

const ME = {
  name: "Abanoub Emad Felix",
  role: "Backend Developer",
  stack: "PHP & Laravel",
  location: "Assiut, Egypt",
  email: "empop214@gmail.com",
  phoneDisplay: "+20 127 008 8069",
  whatsapp: "https://wa.me/201270088069",
  github: "https://github.com/empeo",
  linkedin: "https://www.linkedin.com/in/abanoub-emad-felix-41a734285/",
  cv: "/Abanoub_Emad_Felix_Backend_Developer.pdf",
  photo: "/profile.jpg",
};

const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const NAV_IDS = NAV.map((n) => n.id);

const STATS = [
  { value: "2+", label: "years shipping Laravel to production" },
  { value: "2", label: "live platforms I maintain today" },
  { value: "6", label: "third-party integrations shipped" },
  { value: "1", label: "app backend live on Google Play" },
];

const INTEGRATIONS = [
  "Stripe",
  "Kashier",
  "Pusher",
  "Google Meet",
  "2Chat · WhatsApp",
  "SMS",
  "Laravel Blade",
  "REST APIs",
  "MySQL",
  "React",
];

const FEATURED = [
  {
    name: "Genesis",
    kind: "Medical appointment booking platform",
    period: "Aug 2026 – Present",
    status: "live",
    role: "Backend Developer · Part-time",
    summary:
      "Patients book and pay for online consultations with doctors, and sessions run over Google Meet. I work across the backend, the integrations and the dashboards.",
    flow: [
      { step: "Book", via: "Laravel" },
      { step: "Pay", via: "Stripe" },
      { step: "Consult", via: "Google Meet" },
      { step: "Notify", via: "Pusher" },
    ],
    built: [
      "Booking flow with Stripe payments and Google Meet consultations",
      "Real-time notifications, messaging and chat with Pusher",
      "Doctor and admin dashboards, designed and built in Laravel Blade",
      "Ongoing maintenance, new features and bug fixes",
    ],
    tags: ["Laravel", "MySQL", "Stripe", "Google Meet", "Pusher", "Blade"],
    links: [{ label: "genesisphcm.com", href: "https://genesisphcm.com/" }],
  },
  {
    name: "Reservya",
    kind: "Restaurant management system",
    period: "Apr 2026 – Present",
    status: "live",
    role: "Backend Developer · Part-time",
    summary:
      "One system that runs the whole restaurant, with a separate workspace for each role. I maintain and extend the backend, payments, notifications and the admin dashboard.",
    roles: ["Restaurant", "Kitchen", "Waiter", "Admin"],
    built: [
      "Role-based workflows for restaurant, kitchen, waiter and admin",
      "Stripe and Kashier payment gateways",
      "Real-time notifications and chat with Pusher, plus SMS and WhatsApp alerts",
      "Full admin dashboard, designed and built in Laravel Blade",
    ],
    tags: ["Laravel", "MySQL", "Stripe", "Kashier", "Pusher", "WhatsApp", "Blade"],
    links: [{ label: "reservya.com", href: "https://reservya.com/" }],
  },
];

const MORE_WORK = [
  {
    name: "Gommla Back",
    kind: "E-commerce app for a packaging factory",
    period: "Sep 2024 – Nov 2024 · Freelance",
    summary:
      "I built the full REST API behind a mobile shopping app that is published on Google Play.",
    built: [
      "Auth, user management and profiles",
      "Products, categories, cart and orders",
      "Order and activity notifications",
      "MySQL schema and server-side validation",
    ],
    tags: ["Laravel", "REST API", "MySQL"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.gomlaback.opacking&hl=en",
      },
      { label: "gomla-back.com", href: "https://gomla-back.com" },
      {
        label: "Demo video",
        href: "https://www.linkedin.com/posts/abanoub-emad-felix-41a734285_phpabrlaravel-php-mysql-activity-7273126520766767104-600U",
      },
    ],
  },
  {
    name: "Saint George Marketplace",
    kind: "Online supermarket marketplace",
    period: "Oct 2025 – Nov 2025 · Freelance",
    summary:
      "I built marketplace features end to end: a React frontend on top of a Laravel REST API.",
    built: [
      "Products, users and order APIs",
      "React screens consuming the API",
      "Clean, REST-style endpoint design",
    ],
    tags: ["React", "Laravel", "REST API", "MySQL"],
    links: [
      { label: "saintgeorgemarketplace.com", href: "https://saintgeorgemarketplace.com/" },
      { label: "Demo video", href: "https://lnkd.in/p/e7DU8PEu" },
    ],
  },
];

const SIDE_PROJECTS = [
  {
    name: "Learning Management System API",
    desc: "REST API for courses, users and roles, with authentication and role-based access.",
    tags: ["Laravel", "MySQL", "Auth"],
    links: [
      { label: "Code", href: "https://github.com/empeo/Learning_Managment_System_API" },
      {
        label: "Post",
        href: "https://www.linkedin.com/posts/abanoub-emad-felix-41a734285_github-empeolearningmanagmentsystemapi-activity-7252776334307852291-yS0p",
      },
    ],
  },
  {
    name: "Restaurant System (Native PHP)",
    desc: "My first full backend: menus and restaurant services with complete CRUD, no framework.",
    tags: ["PHP", "MySQL", "CRUD"],
    links: [
      { label: "Code", href: "https://github.com/empeo/Resturant" },
      {
        label: "Post",
        href: "https://www.linkedin.com/posts/abanoub-emad-felix-41a734285_simple-restaurant-with-php-native-and-mysql-activity-7223497687269015552-BRLe",
      },
    ],
  },
  {
    name: "Saint Hermina Products",
    desc: "Responsive landing page for monastery products, hosted on GitHub Pages.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Live", href: "https://empeo.github.io/Saint_Hermina/" }],
  },
];

const EXPERIENCE = [
  {
    title: "Backend Developer",
    org: "Genesis",
    meta: "Part-time · Remote",
    period: "Aug 2026 – Present",
    current: true,
    points: [
      "Medical booking platform with Stripe payments and Google Meet consultations.",
      "Real-time notifications, messaging and chat with Pusher.",
      "Designed and built the doctor and admin dashboards in Laravel Blade.",
    ],
  },
  {
    title: "Backend Developer",
    org: "Reservya",
    meta: "Part-time · Remote",
    period: "Apr 2026 – Present",
    current: true,
    points: [
      "Restaurant management system with restaurant, kitchen, waiter and admin roles.",
      "Integrated Stripe and Kashier, plus SMS and WhatsApp notifications.",
      "Real-time features with Pusher and a full admin dashboard in Blade.",
    ],
  },
  {
    title: "Freelance Full-Stack Developer",
    org: "Self-employed",
    meta: "Laravel & React · Remote",
    period: "Sep 2024 – Present",
    points: [
      "Gommla Back: complete REST API for an e-commerce app on Google Play.",
      "Saint George Marketplace: React frontend on a Laravel API.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    org: "Dragons Company",
    meta: "Remote",
    period: "Oct 2023 – Mar 2024",
    points: [
      "Built responsive, cross-browser interfaces from UI designs with HTML, CSS, JavaScript and Tailwind CSS.",
    ],
  },
];

const STACK = [
  {
    group: "Backend",
    core: true,
    items: ["PHP", "OOP", "Laravel", "RESTful APIs", "MVC", "Eloquent ORM", "Authentication & Authorization", "Laravel Blade"],
  },
  {
    group: "Integrations",
    core: true,
    items: ["Stripe", "Kashier", "Pusher (real-time)", "Google Meet", "2Chat (WhatsApp)", "SMS notifications"],
  },
  { group: "Database", core: true, items: ["MySQL", "Relational schema design", "Laravel migrations", "Eloquent relationships"] },
  {
    group: "Frontend",
    items: ["React", "JavaScript (ES6)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  { group: "Tools", items: ["Git", "GitHub", "Postman"] },
  {
    group: "AI-assisted development",
    items: ["Claude Code", "Claude Opus", "ChatGPT", "Google Antigravity"],
  },
];

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const Icon = {
  arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  download: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  github: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.81c0 .27.18.6.69.49A10.1 10.1 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41Z" />
    </svg>
  ),
  menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
};

function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-panel-2 px-2 py-0.5 font-mono text-[11.5px] text-mute">
      {children}
    </span>
  );
}

function ExtLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-1 text-sm text-amber-soft underline-offset-4 transition hover:text-amber hover:underline ${className}`}
    >
      {children}
      <Icon.arrow className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function SectionHead({ index, eyebrow, title, intro }) {
  return (
    <div className="reveal mb-12 max-w-3xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-amber">
        <span className="text-dim">{index} /</span> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-sand sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-mute">{intro}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero API card                                                      */
/* ------------------------------------------------------------------ */

function J({ k, children, last }) {
  return (
    <div className="pl-5">
      <span className="text-amber-soft">"{k}"</span>
      <span className="text-dim">: </span>
      {children}
      {!last && <span className="text-dim">,</span>}
    </div>
  );
}
const S = ({ children }) => <span className="text-mint">"{children}"</span>;
const Arr = ({ items }) => (
  <>
    <span className="text-dim">[</span>
    {items.map((it, i) => (
      <span key={it}>
        <S>{it}</S>
        {i < items.length - 1 && <span className="text-dim">, </span>}
      </span>
    ))}
    <span className="text-dim">]</span>
  </>
);

function ApiCard() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-panel/90 shadow-2xl shadow-black/50 backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[12px]">
          <span className="rounded bg-mint/15 px-1.5 py-0.5 font-semibold text-mint">GET</span>
          <span className="text-mute">/api/v1/developers/abanoub</span>
        </div>
        <span className="font-mono text-[11px] text-mint">200 OK</span>
      </div>
      <div className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        <div className="text-dim">{"{"}</div>
        <J k="name"><S>Abanoub Emad Felix</S></J>
        <J k="role"><S>Backend Developer</S></J>
        <J k="stack"><Arr items={["PHP", "Laravel", "MySQL"]} /></J>
        <J k="shipping_now"><Arr items={["Genesis", "Reservya"]} /></J>
        <J k="integrations"><Arr items={["Stripe", "Kashier", "Pusher"]} /></J>
        <J k="open_to_work" last>
          <span className="text-sky">true</span>
          <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-amber/80" />
        </J>
        <div className="text-dim">{"}"}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-amber/40 font-display text-sm font-extrabold text-amber">
            AE
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-sand sm:block">
            Abanoub Emad
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-lg px-3 py-2 text-sm transition ${
                active === n.id ? "text-amber" : "text-mute hover:text-sand"
              }`}
            >
              {n.label}
            </a>
          ))}
          <a
            href={ME.cv}
            target="_blank"
            rel="noreferrer"
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-amber px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-amber-soft"
          >
            <Icon.download className="h-4 w-4" /> CV
          </a>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-sand md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <Icon.close className="h-5 w-5" /> : <Icon.menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-5 pb-5 pt-2 md:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="block border-b border-line/60 py-3.5 font-display text-lg text-sand"
            >
              {n.label}
            </a>
          ))}
          <a
            href={ME.cv}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-amber py-3 font-semibold text-ink"
          >
            <Icon.download className="h-4 w-4" /> Download CV
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-amber/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28">
        <div>
          <div className="reveal mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 px-3.5 py-1.5 text-[13px] text-mute">
            <span className="live-dot h-2 w-2 rounded-full bg-mint" />
            Open to backend roles · Remote or Egypt
          </div>

          <h1 className="reveal font-display text-[44px] font-extrabold leading-[0.98] tracking-tight text-sand sm:text-6xl lg:text-[64px] xl:text-[70px]">
            I build the backend <br className="hidden sm:block" />
            that keeps real <br className="hidden sm:block" />
            products <span className="text-amber">running.</span>
          </h1>

          <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-mute">
            I'm <span className="text-sand">{ME.name}</span>, a {ME.role} working in {ME.stack}. Right now I build and
            maintain a medical booking platform and a restaurant management system, wiring in payments, real-time chat and
            the dashboards teams use every day.
          </p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-amber px-5 py-3 font-semibold text-ink transition hover:bg-amber-soft"
            >
              See my work <Icon.arrow className="h-4 w-4 rotate-90" />
            </a>
            <a
              href={ME.cv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-5 py-3 font-semibold text-sand transition hover:border-amber/50"
            >
              <Icon.download className="h-4 w-4" /> Download CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={ME.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-xl text-mute transition hover:bg-panel hover:text-sand">
                <Icon.github className="h-5 w-5" />
              </a>
              <a href={ME.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-xl text-mute transition hover:bg-panel hover:text-sand">
                <Icon.linkedin className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-3xl border border-line">
            <img src={ME.photo} alt={ME.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 font-mono text-[11px] text-sand/80">{ME.location}</div>
          </div>
          <div className="relative -mt-36 mr-auto w-[92%] sm:-mt-40">
            <ApiCard />
          </div>
        </div>
      </div>

      <Stats />
      <Marquee />
    </section>
  );
}

function Stats() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 pb-16">
      <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-ink px-5 py-6 sm:px-7">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-4xl font-bold text-sand sm:text-5xl">
              {s.value}
            </dd>
            <dd className="mt-2 text-sm leading-snug text-mute">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Marquee() {
  const row = [...INTEGRATIONS, ...INTEGRATIONS];
  return (
    <div className="relative border-y border-line bg-panel/60 py-4" aria-label="Technologies I've shipped with">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="overflow-hidden">
        <div className="marquee flex w-max items-center gap-10">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-mute" aria-hidden={i >= INTEGRATIONS.length}>
              {t}
              <span className="h-1 w-1 rounded-full bg-amber/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Flow({ flow }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-2 font-mono text-[12px]">
      {flow.map((f, i) => (
        <li key={f.step} className="flex items-center">
          <span className="rounded-lg border border-line bg-ink px-2.5 py-1.5">
            <span className="text-sand">{f.step}</span>
            <span className="text-dim"> · </span>
            <span className="text-amber-soft">{f.via}</span>
          </span>
          {i < flow.length - 1 && <span className="px-1.5 text-dim">→</span>}
        </li>
      ))}
    </ol>
  );
}

function FeaturedCard({ p, i }) {
  return (
    <article className="reveal group relative overflow-hidden rounded-3xl border border-line bg-panel p-6 transition hover:border-amber/40 sm:p-9">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber/0 blur-3xl transition duration-500 group-hover:bg-amber/10" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[12px]">
            <span className="text-dim">0{i + 1}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Live · {p.period}
            </span>
          </div>
          <h3 className="font-display text-4xl font-bold tracking-tight text-sand sm:text-5xl">{p.name}</h3>
          <p className="mt-2 font-display text-lg text-amber-soft">{p.kind}</p>
          <p className="mt-5 leading-relaxed text-mute">{p.summary}</p>

          <div className="mt-7">
            {p.flow && (
              <>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">How it flows</p>
                <Flow flow={p.flow} />
              </>
            )}
            {p.roles && (
              <>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">One system, four roles</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {p.roles.map((r) => (
                    <div key={r} className="rounded-lg border border-line bg-ink px-3 py-2.5 text-center font-mono text-[12px] text-sand">
                      {r}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">What I built · {p.role}</p>
          <ul className="space-y-3.5">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed text-sand/90">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-7">
            {p.links.map((l) => (
              <ExtLink key={l.href} href={l.href}>
                {l.label}
              </ExtLink>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHead
        index="01"
        eyebrow="Selected work"
        title={
          <>
            Production systems,
            <br className="hidden sm:block" /> not tutorials.
          </>
        }
        intro="Platforms people use every day. For each one, here is exactly what I was responsible for."
      />

      <div className="space-y-6">
        {FEATURED.map((p, i) => (
          <FeaturedCard key={p.name} p={p} i={i} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {MORE_WORK.map((p) => (
          <article key={p.name} className="reveal flex flex-col rounded-3xl border border-line bg-panel p-6 transition hover:border-amber/40 sm:p-8">
            <p className="font-mono text-[12px] text-dim">{p.period}</p>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-sand">{p.name}</h3>
            <p className="mt-1 font-display text-amber-soft">{p.kind}</p>
            <p className="mt-4 leading-relaxed text-mute">{p.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] text-sand/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
              {p.links.map((l) => (
                <ExtLink key={l.href} href={l.href}>
                  {l.label}
                </ExtLink>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20">
        <h3 className="reveal mb-6 font-mono text-xs uppercase tracking-[0.22em] text-mute">Side projects & learning builds</h3>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {SIDE_PROJECTS.map((p) => (
            <article key={p.name} className="reveal flex flex-col bg-ink p-6">
              <h4 className="font-display text-xl font-semibold text-sand">{p.name}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-auto flex gap-5 pt-5">
                {p.links.map((l) => (
                  <ExtLink key={l.href} href={l.href}>
                    {l.label}
                  </ExtLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHead index="02" eyebrow="Experience" title="Where I've worked." />
        <ol className="relative">
          {EXPERIENCE.map((e) => (
            <li key={e.org + e.period} className="reveal grid gap-3 border-t border-line py-9 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-[13px] text-mute">{e.period}</p>
                {e.current && (
                  <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-mint">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Current
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-sand">
                  {e.title} <span className="font-mono text-xl text-dim">/</span> <span className="text-amber">{e.org}</span>
                </h3>
                <p className="mt-1 text-sm text-dim">{e.meta}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-mute">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-amber" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHead
        index="03"
        eyebrow="Stack"
        title="What I actually use."
        intro="Only tools I've used on shipped work. Backend is my focus; the frontend skills let me build the dashboards and screens around it."
      />
      <div className="grid gap-4 lg:grid-cols-6">
        {STACK.map((g) => (
          <div
            key={g.group}
            className={`reveal rounded-2xl border p-6 ${g.core ? "border-amber/30 bg-panel lg:col-span-2" : "border-line bg-ink lg:col-span-2"}`}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-sand">{g.group}</h3>
              <span className={`font-mono text-[11px] ${g.core ? "text-amber" : "text-dim"}`}>
                {g.core ? "core" : "supporting"}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="rounded-lg border border-line bg-ink px-3 py-1.5 text-[14px] text-sand/90">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-y border-line bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:py-32 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHead index="04" eyebrow="About" title="Backend first, product minded." />
          <div className="reveal space-y-5 text-lg leading-relaxed text-mute">
            <p>
              I started on the frontend, which is why I care about how an API feels to the people consuming it. Then I moved
              to where I enjoy working most: data models, business logic, and the integrations that make a product actually
              work.
            </p>
            <p>
              Today I work part-time on two live products at once. That means I spend a lot of time on maintenance, fixing
              bugs in code I didn't write, and shipping features without breaking what already works.
            </p>
            <p>
              I use AI tools like Claude Code, ChatGPT and Google Antigravity every day to move faster on debugging,
              refactoring and code review. They speed me up; I still read, test and own every line that ships.
            </p>
          </div>
        </div>

        <div className="reveal space-y-4 self-end">
          <div className="rounded-2xl border border-line bg-ink p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Education</p>
            <h3 className="mt-3 font-display text-xl font-semibold text-sand">Bachelor of Computers and Information Technology</h3>
            <p className="mt-1 text-mute">Egyptian E-Learning University (EELU) · 2020 – 2024</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md bg-amber/15 px-2.5 py-1 font-mono text-[12px] text-amber-soft">Very Good with Honors</span>
              <span className="rounded-md bg-panel-2 px-2.5 py-1 font-mono text-[12px] text-mute">Graduation project: A+</span>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-ink p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Training</p>
            <ul className="mt-3 space-y-2 text-sand/90">
              <li className="flex justify-between gap-4">
                <span>Backend Development (PHP & Laravel), MEC Academy</span>
                <span className="shrink-0 font-mono text-[12px] text-dim">2023–24</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Frontend Development, MEC Academy</span>
                <span className="shrink-0 font-mono text-[12px] text-dim">2023</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-ink p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Languages</p>
            <p className="mt-3 text-sand/90">
              Arabic <span className="text-dim">· native</span> &nbsp; English <span className="text-dim">· intermediate</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${ME.email}`;
    }
  };

  const channels = [
    { label: "WhatsApp", value: ME.phoneDisplay, href: ME.whatsapp, icon: Icon.whatsapp },
    { label: "LinkedIn", value: "abanoub-emad-felix", href: ME.linkedin, icon: Icon.linkedin },
    { label: "GitHub", value: "github.com/empeo", href: ME.github, icon: Icon.github },
  ];

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-amber/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <p className="reveal mb-4 font-mono text-xs uppercase tracking-[0.22em] text-amber">
          <span className="text-dim">05 /</span> Contact
        </p>
        <h2 className="reveal max-w-4xl font-display text-5xl font-extrabold leading-[1] tracking-tight text-sand sm:text-7xl">
          Need a Laravel backend you can rely on? <span className="text-amber">Let's talk.</span>
        </h2>

        <div className="reveal mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${ME.email}`}
            className="inline-flex items-center gap-2.5 rounded-xl bg-amber px-6 py-4 text-lg font-semibold text-ink transition hover:bg-amber-soft"
          >
            <Icon.mail className="h-5 w-5" /> {ME.email}
          </a>
          <button
            onClick={copy}
            className="rounded-xl border border-line bg-panel px-5 py-4 font-mono text-sm text-mute transition hover:border-amber/50 hover:text-sand"
          >
            {copied ? "Copied ✓" : "Copy email"}
          </button>
        </div>

        <div className="reveal mt-12 grid gap-4 sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-panel p-5 transition hover:border-amber/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-amber">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-dim">{c.label}</span>
                <span className="block truncate text-sand">{c.value}</span>
              </span>
              <Icon.arrow className="ml-auto h-4 w-4 shrink-0 text-dim transition group-hover:text-amber" />
            </a>
          ))}
        </div>
      </div>

      <footer className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-dim sm:flex-row">
          <p>© {new Date().getFullYear()} {ME.name}</p>
          <p className="font-mono text-[12px]">Backend Developer · PHP & Laravel · {ME.location}</p>
        </div>
      </footer>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-ink text-sand">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
    </div>
  );
}
