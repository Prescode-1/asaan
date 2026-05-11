export type Lang = "en" | "de";

export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  de: "DE",
};

export const LANG_FULL: Record<Lang, string> = {
  en: "English",
  de: "Deutsch",
};

type Dict = {
  nav: {
    home: string;
    services: string;
    about: string;
    careers: string;
    contact: string;
    cta: string;
  };
  hero: {
    chip: string;
    title_a: string;
    title_em: string;
    title_b: string;
    sub: string;
    cta_primary: string;
    cta_secondary: string;
    dashboard: {
      booked: string;
      vs: string;
      pipeline: string;
      qualified: string;
    };
  };
  stats: { ramp: string; lift: string; rate: string; risk: string };
  pay: {
    chip: string;
    title_a: string;
    title_b: string;
    sub: string;
    cta: string;
    items: { t: string; d: string }[];
  };
  services: {
    chip: string;
    title: string;
    sub: string;
    items: { t: string; d: string }[];
  };
  social: { chip: string; title: string };
  team: { chip: string; title: string; sub: string };
  career_preview: {
    chip: string;
    title: string;
    sub: string;
    cta: string;
    roles: { t: string; d: string }[];
  };
  cta_block: { chip: string; title: string; sub: string; button: string };
  faq: { chip: string; title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; company: string; legal: string; rights: string };
  about: {
    chip: string;
    title_a: string;
    title_em: string;
    title_b: string;
    sub: string;
    cta_primary: string;
    cta_secondary: string;
    story_chip: string;
    story_title: string;
    story_p1: string;
    story_p2: string;
    story_p3: string;
    values_chip: string;
    values_title: string;
    values: { t: string; d: string }[];
    cta_title: string;
    cta_sub: string;
    cta_button: string;
  };
  services_page: {
    chip: string;
    title_a: string;
    title_em: string;
    title_b: string;
    sub: string;
    cta_primary: string;
    cta_secondary: string;
    pillars: { n: string; t: string; d: string }[];
    pred_chip: string;
    pred_title: string;
    pred_sub: string;
    pred_items: { t: string; d: string }[];
  };
  contact: {
    chip: string;
    title: string;
    sub: string;
    wa_fast: string;
    ig_follow: string;
    form_success: string;
    form_success_sub: string;
    form_title: string;
    form_req: string;
    f_name: string;
    f_email: string;
    f_company: string;
    f_goal: string;
    p_name: string;
    p_email: string;
    p_company: string;
    p_goal: string;
    btn: string;
  };
  career: {
    chip: string;
    title: string;
    sub: string;
    no_roles: string;
    no_roles_sub: string;
    btn: string;
    or: string;
    contact: string;
  };
  whatsapp: {
    greeting: string;
    heading: string;
    sub: string;
    cta: string;
  };
  legal: {
    chip: string;
    imprint_title: string;
    imprint_items: { h: string; p: string }[];
    privacy_title: string;
    privacy_intro: string;
    privacy_items: { h: string; p: string }[];
    terms_title: string;
    terms_intro: string;
    terms_items: { h: string; p: string }[];
  };
  meta: {
    home_title: string;
    home_desc: string;
    about_title: string;
    about_desc: string;
    services_title: string;
    services_desc: string;
    contact_title: string;
    contact_desc: string;
    career_title: string;
    career_desc: string;
    imprint_title: string;
    imprint_desc: string;
    privacy_title: string;
    privacy_desc: string;
    terms_title: string;
    terms_desc: string;
  };
  admin: {
    sign_in: string;
    workspace: string;
    password: string;
    sign_in_btn: string;
    demo_msg: string;
    view_site: string;
    sign_out: string;
    nav: {
      dashboard: string;
      pages: string;
      media: string;
      users: string;
      blog: string;
      analytics: string;
      settings: string;
    }
  };
};

const en: Dict = {
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    cta: "Get Started",
  },
  hero: {
    chip: "We can help you",
    title_a: "Build a ",
    title_em: "second sales channel",
    title_b: " that books meetings — predictably.",
    sub: "asaan engineers a complete growth system for ambitious B2B companies — Google Ads, Meta Ads & AI lead nurturing — delivered on a pay-per-appointment model. You only pay for booked meetings.",
    cta_primary: "Book a free call",
    cta_secondary: "Learn more →",
    dashboard: {
      booked: "Booked",
      vs: "vs last 30d",
      pipeline: "Today's pipeline",
      qualified: "qualified"
    }
  },
  stats: {
    ramp: "Avg. ramp-up",
    lift: "Avg. lift in qualified meetings",
    rate: "Lead-to-meeting rate",
    risk: "Until you get results",
  },
  pay: {
    chip: "Our model",
    title_a: "Pay-per-Appointment.",
    title_b: "You only pay for results.",
    sub: "No fluffy retainers. No hidden agency fees per click. We take on the risk — you only pay when a qualified prospect actually books a meeting on your calendar.",
    cta: "Book a free strategy call",
    items: [
      {
        t: "One small setup fee",
        d: "We build & launch your full system — ads, landing pages, AI agents, automations.",
      },
      {
        t: "Then: pay only per booked meeting",
        d: "Qualified, calendar-confirmed appointments. No appointments → no invoice.",
      },
      {
        t: "4-month minimum to optimise",
        d: "First months are tested & optimised. After that, results scale predictably.",
      },
    ],
  },
  services: {
    chip: "Your second sales channel",
    title: "A predictable system that books meetings — not a tactic that hopes for clicks.",
    sub: "Two areas. One outcome: qualified appointments delivered into your calendar — week after week, predictably.",
    items: [
      {
        t: "Google Ads",
        d: "High-intent search & performance campaigns engineered for booked appointments — not vanity clicks.",
      },
      {
        t: "Meta Ads",
        d: "Facebook & Instagram funnels that capture demand where your ideal client actually scrolls.",
      },
      {
        t: "AI Lead Nurturing",
        d: "AI agents that inform, qualify and follow up with every lead — 24/7, in your tone of voice.",
      },
      {
        t: "Sales Automation",
        d: "Structured workflows that turn raw inquiries into confirmed meetings on your calendar.",
      },
    ],
  },
  social: { chip: "Trusted by founders", title: "Companies already growing with the asaan system." },
  team: {
    chip: "The Team",
    title: "Two Heads. One Goal: your calendar full of qualified appointments.",
    sub: "Edriss and Josef stand for a system that is not based on chance — but on strategy, implementation and consistent optimization.",
  },
  career_preview: { 
    chip: "Careers", 
    title: "Build the future of growth — with us.", 
    sub: "Small team. Big ambition. We're always interested in exceptional people in performance marketing, sales automation and AI engineering.", 
    cta: "See open roles",
    roles: [
      { t: "Performance Marketer", d: "Google & Meta Ads" },
      { t: "Sales Engineer", d: "Workflow automation" },
      { t: "AI Lead Agent Designer", d: "LLMs & nurturing" },
      { t: "Client Architect", d: "Strategy & accounts" }
    ]
  },
  cta_block: {
    chip: "Let's talk",
    title: "Book a free strategy call.",
    sub: "We will show you specifically whether the asaan system fits your company.",
    button: "Book a free call",
  },
  faq: {
    chip: "FAQ",
    title: "Honest answers, before you ask.",
    items: [
      {
        q: "Which companies is your system suitable for?",
        a: "Our system isn't suitable for every company. In a free initial consultation we honestly assess together whether Google Ads and our approach actually make sense for your business — and if not, we'll tell you straight.",
      },
      {
        q: "How much advertising budget should be planned?",
        a: "It depends on your industry, region and objective. We'll discuss the exact amount transparently in the first call so there are no surprises.",
      },
      {
        q: "What does working with you cost?",
        a: "We work with a one-time setup fee plus a pay-per-appointment model. You only pay when results — booked, qualified meetings — are actually delivered.",
      },
      {
        q: "Is there a minimum contract term?",
        a: "Yes, the minimum term is 4 months. The first months are used to properly set up, test and optimise your system. After that we can realistically assess what long-term results are possible.",
      },
      {
        q: "Is there a guarantee that results are achieved?",
        a: "Yes — through our pay-per-appointment model you only pay for appointments that are actually booked. Risk stays low for you, and our focus stays sharp on measurable results.",
      },
      {
        q: "What distinguishes you from a classic agency?",
        a: "Unlike classic agencies, we don't just deliver ads or leads. We build a complete sales channel: from the Google Ads campaign to the landing page to automated lead nurturing. Our focus is therefore not just on generating inquiries, but on following up and looking after these inquiries in such a way that they turn into real appointments.",
      },
      {
        q: "How do you ensure that the inquiries are qualified?",
        a: "This is different for every company, which is why we don't work with a standard solution. We create a tailor-made plan for every company. This includes suitable keywords, clear target group appeal, targeted exclusions, meaningful form questions, a well-structured landing page and ongoing optimization. Lead nurturing plays a major role here.",
      },
    ],
  },
  footer: {
    tagline:
      "We build a second sales channel for ambitious companies — Google Ads, Meta Ads & AI-powered lead nurturing on a pay-per-appointment model.",
    company: "Company",
    legal: "Legal",
    rights: "All rights reserved.",
  },
  about: {
    chip: "About asaan",
    title_a: "We founded asaan, ",
    title_em: "so that marketing",
    title_b: " doesn't stop at clicks.",
    sub: "Many companies invest in marketing, only to end up with clicks, reach, and unclear results. We wanted to change that. That's why we founded asaan: a system that combines Google Ads, landing pages, tracking, and automation — so that qualified appointments arise from attention.",
    cta_primary: "Book an appointment",
    cta_secondary: "See how it works →",
    story_chip: "Our story",
    story_title: "From burning ad spend to engineered growth.",
    story_p1: "We founded asaan because we kept seeing the same problem: companies invest in marketing, get clicks, reach and nice reports — but too few real conversations with the right customers.",
    story_p2: "So we flipped the approach: No more 'more traffic at any price', but a system that connects Google Ads, landing pages, tracking and automation. The goal: qualified inquiries, clear processes and appointments that land predictably in your calendar.",
    story_p3: "asaan is intentionally small and focused. You work directly with the founders and specialists who plan, build and continuously optimize your system — without unnecessary layers, without empty promises. Just a clear focus: measurable customer acquisition that gets better week by week.",
    values_chip: "What we believe",
    values_title: "Six principles that shape every project.",
    values: [
      {
        t: "Outcomes over output",
        d: "We don't bill you for slides, screenshots or hours. We bill you for booked, qualified meetings — full stop.",
      },
      {
        t: "Skin in the game",
        d: "Pay-per-appointment means our incentive is yours. If we don't deliver results, we don't get paid.",
      },
      {
        t: "Speed of execution",
        d: "Most clients are live within two weeks. We move fast because every week without a system is leads lost.",
      },
      {
        t: "Honesty over hype",
        d: "If we don't think we can move the needle for you, we'll say so on the first call. No pitch theater.",
      },
      {
        t: "Built for global scale",
        d: "EN, DE — our team and our system are built for ambitious companies wherever growth happens.",
      },
      {
        t: "Architects, not agency reps",
        d: "You don't talk to account managers. You talk to the architects who build and run your growth system.",
      },
    ],
    cta_title: "Want to meet the architects?",
    cta_sub: "Book a 30-minute call. No pitch deck — just an honest conversation about whether asaan can build a second sales channel for your business.",
    cta_button: "Book a free call"
  },
  services_page: {
    chip: "Services",
    title_a: "Your ",
    title_em: "second sales channel",
    title_b: " — engineered for predictable, qualified appointments.",
    sub: "We don't generate \"leads\" and call it a day. We build a complete second sales channel that brings inquiries and meetings into your business — regularly and predictably — so growth stops being a hope and starts being a system.",
    cta_primary: "Book a strategy call",
    cta_secondary: "Meet the team →",
    pillars: [
      {
        n: "01",
        t: "Performance Marketing",
        d: "Mainly Google Ads — search intent at its highest point of demand. We layer Meta Ads where your audience benefits from social discovery. Every campaign is engineered toward one outcome: qualified prospects who book.",
      },
      {
        n: "02",
        t: "AI Lead Nurturing — 24/7",
        d: "Real AI agents that inform, qualify and guide every prospect — around the clock, in your tone of voice. Automated workflows and structured follow-up sequences mean leads never go cold; they get conversations until they're calendar-ready.",
      },
    ],
    pred_chip: "Predictability",
    pred_title: "Inquiries and appointments — regularly. Not occasionally.",
    pred_sub: "The point of a second sales channel is that you can rely on it. Our system is engineered to deliver a predictable cadence of qualified meetings into your calendar — not feast-and-famine spikes.",
    pred_items: [
      {
        t: "Predictable, week after week",
        d: "Once the system is dialled in (months 1–3), inquiries and appointments arrive on a regular, forecastable cadence — not in random spikes.",
      },
      {
        t: "Calendar-confirmed meetings",
        d: "We don't deliver leads, names or downloads. We deliver real meetings on your calendar, with qualified decision-makers.",
      },
      {
        t: "Forecast revenue, not clicks",
        d: "Cost-per-meeting × close rate × deal size = a number you can actually plan against. That's the unit economics behind every account.",
      },
    ]
  },
  contact: {
    chip: "Contact",
    title: "Let's see if we're a fit.",
    sub: "Book a free 30-minute strategy call. We'll honestly assess together whether asaan can move the needle for your business — and tell you straight if we can't.",
    wa_fast: "Fastest reply — usually within 1 hour",
    ig_follow: "Follow for growth insights",
    form_success: "Thanks — we'll be in touch.",
    form_success_sub: "We typically reply within one business day.",
    form_title: "Send us a message",
    form_req: "All fields required.",
    f_name: "Your name",
    f_email: "Email",
    f_company: "Company",
    f_goal: "What's your goal?",
    p_name: "Jane Doe",
    p_email: "jane@company.com",
    p_company: "Acme GmbH",
    p_goal: "Tell us about your project...",
    btn: "Send message"
  },
  career: {
    chip: "Careers",
    title: "Build the future of growth — with us.",
    sub: "We're a small, ambitious team. When we open new roles, you'll find them here first. No corporate hoops, no recruiters — just direct conversations with the founders.",
    no_roles: "Spontaneous Application:",
    no_roles_sub: "Are you talented, motivated and ready for your next career adventure? At asaan we celebrate people who think ahead, get things done and bring fresh ideas to the team.\n\nMaybe we don't have the perfect position open for you right now, but your skills, experience and personality could be a great fit for us in the future.",
    btn: "Send an introduction",
    or: "Or get in touch via the ",
    contact: "contact page"
  },
  whatsapp: {
    greeting: "Hi asaan! I'd like to book a free strategy call.",
    heading: "Chat with us",
    sub: "Usually replies within 1 hour · Mon–Fri 9am–6pm.",
    cta: "Open WhatsApp"
  },
  legal: {
    chip: "Legal",
    imprint_title: "Imprint",
    imprint_items: [
      { h: "Information according to § 5 TMG", p: "asaan<br/>Edriss · Josef · Ojo<br/>Berlin, Germany" },
      { h: "Contact", p: "Email: kontakt@a-saan.com<br/>LinkedIn: linkedin.com/company/a-saan" },
      { h: "Responsible for content", p: "The founding team of asaan, address as above." },
      { h: "Disclaimer", p: "Despite careful content control, we assume no liability for the content of external links. The operators of the linked pages are solely responsible for their content." }
    ],
    privacy_title: "Privacy Policy",
    privacy_intro: "We take the protection of your personal data seriously. This policy explains what data we collect, how we use it, and what rights you have under the GDPR.",
    privacy_items: [
      { h: "1. Data we collect", p: "Contact form submissions (name, email, company, message), basic analytics (anonymised page views, referrer, device type)." },
      { h: "2. How we use your data", p: "Solely to respond to your inquiry, deliver our services, and improve the website experience. We never sell or share your data with third parties for marketing purposes." },
      { h: "3. Legal basis", p: "Art. 6 (1) lit. a, b and f GDPR — your consent, contractual necessity, and our legitimate interest in operating a secure, high-performance website." },
      { h: "4. Your rights", p: "Access, rectification, deletion, restriction, portability, objection. Contact kontakt@a-saan.com to exercise any of these rights." },
      { h: "5. Retention", p: "Inquiry data is kept for as long as necessary to handle your request and comply with legal obligations, then deleted." },
      { h: "6. Contact", p: "Questions about privacy? Email kontakt@a-saan.com." }
    ],
    terms_title: "Terms & Conditions",
    terms_intro: "",
    terms_items: [
      { h: "1. Scope", p: "These terms govern all engagements between asaan and its clients. Deviating client terms apply only with written agreement." },
      { h: "2. Services", p: "asaan provides performance marketing (Google Ads, Meta Ads) and lead nurturing services on a pay-per-appointment basis as detailed in the individual service agreement." },
      { h: "3. Fees", p: "A one-time setup fee plus a per-appointment fee for each qualified, calendar-confirmed appointment delivered. Specific amounts are agreed individually." },
      { h: "4. Minimum term", p: "Engagements run for a minimum of 4 months to allow proper setup, testing and optimisation of the system." },
      { h: "5. Liability", p: "Liability is limited to direct damages caused by intent or gross negligence, to the extent permitted by law." },
      { h: "6. Jurisdiction", p: "Place of jurisdiction is Berlin, Germany. German law applies." }
    ]
  },
  meta: {
    home_title: "asaan — Pay-per-Appointment Growth Agency",
    home_desc: "We build a second sales channel for ambitious B2B companies. Google Ads, Meta Ads & AI lead nurturing on a pay-per-appointment model — you only pay for booked meetings.",
    about_title: "About the Architects — asaan",
    about_desc: "Meet Edriss, Josef and Ojo. We build predictable sales channels for B2B companies by combining human strategy with AI-powered lead nurturing.",
    services_title: "Services — Build a Second Sales Channel | asaan",
    services_desc: "We build a second sales channel for ambitious B2B companies — Google Ads, Meta Ads, and 24/7 AI agents that inform, qualify and guide prospects to booked meetings.",
    contact_title: "Contact — Book a free strategy call | asaan",
    contact_desc: "Book a free strategy call with asaan. Tell us about your business and we'll show you whether our pay-per-appointment system fits.",
    career_title: "Careers — Join asaan",
    career_desc: "Join the asaan team. We're building the most respected pay-per-appointment growth agency in the DACH region.",
    imprint_title: "Imprint | asaan",
    imprint_desc: "Legal information and imprint for asaan.",
    privacy_title: "Privacy Policy | asaan",
    privacy_desc: "How asaan collects, uses and protects your personal data.",
    terms_title: "Terms & Conditions | asaan",
    terms_desc: "Terms and conditions governing the use of asaan services."
  },
  admin: {
    sign_in: "Admin sign-in",
    workspace: "asaan content workspace",
    password: "Password",
    sign_in_btn: "Sign in",
    demo_msg: "Demo gate — final auth, roles & audit log will be wired through your Antigravity backend.",
    view_site: "View site →",
    sign_out: "Sign out",
    nav: {
      dashboard: "Dashboard",
      pages: "Pages & Sections",
      media: "Media Library",
      users: "Users & Roles",
      blog: "Blog",
      analytics: "Analytics",
      settings: "Global Settings"
    }
  }
};

const de: Dict = {
  nav: {
    home: "Start",
    services: "Leistungen",
    about: "Über uns",
    careers: "Karriere",
    contact: "Kontakt",
    cta: "Loslegen",
  },
  hero: {
    chip: "Wir können dir helfen",
    title_a: "Baue einen ",
    title_em: "zweiten Vertriebskanal",
    title_b: " auf, der planbar Termine bringt.",
    sub: "asaan baut ambitionierten B2B-Unternehmen ein komplettes Wachstumssystem — Google Ads, Meta Ads & KI-Lead-Nurturing — auf Basis eines Pay-per-Appointment-Modells. Du zahlst nur für gebuchte Termine.",
    cta_primary: "Kostenloses Gespräch buchen",
    cta_secondary: "Mehr erfahren →",
    dashboard: {
      booked: "Gebucht",
      vs: "vs. letzte 30 Tage",
      pipeline: "Heutige Pipeline",
      qualified: "qualifiziert"
    }
  },
  stats: {
    ramp: "Ø Anlaufzeit",
    lift: "Ø mehr qualifizierte Termine",
    rate: "Lead-zu-Termin-Quote",
    risk: "Bis Ergebnisse stehen",
  },
  pay: {
    chip: "Unser Modell",
    title_a: "Pay-per-Appointment.",
    title_b: "Du zahlst nur für Ergebnisse.",
    sub: "Keine schwammigen Retainer. Keine versteckten Agentur-Klick-Kosten. Wir tragen das Risiko — du zahlst erst, wenn ein qualifizierter Interessent tatsächlich einen Termin in deinem Kalender bucht.",
    cta: "Kostenloses Strategiegespräch buchen",
    items: [
      {
        t: "Einmalige geringe Setup-Gebühr",
        d: "Wir bauen und launchen dein komplettes System — Anzeigen, Landingpages, KI-Agenten, Automatisierungen.",
      },
      {
        t: "Dann: nur Zahlung pro gebuchtem Termin",
        d: "Qualifizierte, kalender-bestätigte Termine. Keine Termine → keine Rechnung.",
      },
      {
        t: "4 Monate Mindestlaufzeit zur Optimierung",
        d: "Die ersten Monate werden getestet und optimiert. Danach skalieren Ergebnisse planbar.",
      },
    ],
  },
  services: {
    chip: "Dein zweiter Vertriebskanal",
    title: "Ein planbares System, das Termine bringt — keine Taktik, die auf Klicks hofft.",
    sub: "Zwei Bereiche. Ein Ergebnis: qualifizierte Termine direkt in deinem Kalender — Woche für Woche, planbar.",
    items: [
      {
        t: "Google Ads",
        d: "High-Intent Such- und Performance-Kampagnen, ausgelegt auf gebuchte Termine — nicht auf Vanity-Klicks.",
      },
      {
        t: "Meta Ads",
        d: "Facebook- und Instagram-Funnels, die Nachfrage genau dort abholen, wo dein Wunschkunde scrollt.",
      },
      {
        t: "KI-Lead-Nurturing",
        d: "KI-Agenten, die jeden Lead informieren, qualifizieren und nachfassen — 24/7, in deinem Tonfall.",
      },
      {
        t: "Sales-Automatisierung",
        d: "Strukturierte Workflows, die Anfragen in bestätigte Termine in deinem Kalender verwandeln.",
      },
    ],
  },
  social: { chip: "Vertrauen von Gründern", title: "Unternehmen, die bereits mit dem asaan-System wachsen." },
  team: {
    chip: "Das Team",
    title: "Zwei Köpfe. Ein Ziel: dein Kalender voller qualifizierter Termine.",
    sub: "Edriss und Josef stehen für ein System, das nicht auf Zufall basiert - sondern auf Strategie, Umsetzung und konsequenter Optimierung.",
  },
  career_preview: { 
    chip: "Karriere", 
    title: "Gestalte die Zukunft des Wachstums — mit uns.", 
    sub: "Kleines Team. Großer Anspruch. Wir suchen immer außergewöhnliche Talente in Performance-Marketing, Sales-Automation und KI-Engineering.", 
    cta: "Offene Stellen ansehen",
    roles: [
      { t: "Performance Marketer", d: "Google & Meta Ads" },
      { t: "Sales Engineer", d: "Workflow-Automatisierung" },
      { t: "AI Lead Agent Designer", d: "LLMs & Nurturing" },
      { t: "Client Architect", d: "Strategie & Accounts" }
    ]
  },
  cta_block: {
    chip: "Sprich mit uns",
    title: "Buche ein kostenloses Strategiegespräch.",
    sub: "Wir zeigen dir konkret, ob das asaan-System zu deinem Unternehmen passt.",
    button: "Kostenloses Gespräch buchen",
  },
  faq: {
    chip: "FAQ",
    title: "Ehrliche Antworten — bevor du fragst.",
    items: [
      {
        q: "Für welche Unternehmen ist euer System geeignet?",
        a: "Unser System passt nicht zu jedem Unternehmen. In einem kostenlosen Erstgespräch prüfen wir gemeinsam, ob Google Ads und unser Ansatz für dich Sinn ergeben — und wenn nicht, sagen wir es direkt.",
      },
      {
        q: "Wie viel Werbebudget sollte eingeplant werden?",
        a: "Das hängt von Branche, Region und Ziel ab. Den genauen Betrag besprechen wir transparent im ersten Gespräch — ohne Überraschungen.",
      },
      {
        q: "Was kostet die Zusammenarbeit?",
        a: "Wir arbeiten mit einer einmaligen Setup-Gebühr plus einem Pay-per-Appointment-Modell. Du zahlst erst, wenn Ergebnisse — gebuchte, qualifizierte Termine — geliefert werden.",
      },
      {
        q: "Gibt es eine Mindestlaufzeit?",
        a: "Ja, die Mindestlaufzeit beträgt 4 Monate. Die ersten Monate dienen dem Aufbau, Test und der Optimierung. Danach lässt sich realistisch beurteilen, was langfristig möglich ist.",
      },
      {
        q: "Gibt es eine Garantie auf Ergebnisse?",
        a: "Ja — durch unser Pay-per-Appointment-Modell zahlst du nur für tatsächlich gebuchte Termine. Dein Risiko bleibt gering, unser Fokus auf messbare Ergebnisse hoch.",
      },
      {
        q: "Was unterscheidet euch von einer klassischen Agentur?",
        a: "Anders als klassische Agenturen liefern wir nicht nur Werbung oder Leads. Wir bauen einen vollständigen Vertriebskanal auf: von der Google-Ads-Kampagne über die Landingpage bis hin zur automatisierten Leadpflege. Unser Fokus liegt also nicht nur darauf, Anfragen zu generieren, sondern diese Anfragen so nachzufassen und zu betreuen, dass daraus echte Termine entstehen.",
      },
      {
        q: "Wie stellt ihr sicher, dass die Anfragen qualifiziert sind?",
        a: "Das ist bei jedem Unternehmen unterschiedlich, deshalb arbeiten wir nicht mit einer Standardlösung. Wir erstellen für jedes Unternehmen einen maßgeschneiderten Plan. Dazu gehören passende Keywords, eine klare Zielgruppenansprache, gezielte Ausschlüsse, sinnvolle Formularfragen, eine gut aufgebaute Landingpage und laufende Optimierung. Dabei spielt die Leadpflege eine große Rolle.",
      },
    ],
  },
  footer: {
    tagline:
      "Wir bauen ambitionierten Unternehmen einen zweiten Vertriebskanal — Google Ads, Meta Ads und KI-gestütztes Lead-Nurturing auf Pay-per-Appointment-Basis.",
    company: "Unternehmen",
    legal: "Rechtliches",
    rights: "Alle Rechte vorbehalten.",
  },
  about: {
    chip: "Über asaan",
    title_a: "Wir haben asaan gegründet, ",
    title_em: "damit Marketing",
    title_b: " nicht bei Klicks aufhört.",
    sub: "Viele Unternehmen investieren in Marketing, bekommen aber am Ende nur Klicks, Reichweite und unklare Ergebnisse. Wir wollten das ändern. Deshalb haben wir asaan gegründet: ein System, das Google Ads, Landingpages, Tracking und Automatisierungen verbindet - damit aus Aufmerksamkeit qualifizierte Termine entstehen.",
    cta_primary: "Buche dir ein Termin",
    cta_secondary: "So funktioniert es →",
    story_chip: "Unsere Geschichte",
    story_title: "Von verbranntem Werbebudget zu planbarem Wachstum.",
    story_p1: "Wir haben asaan gegründet, weil wir immer wieder dasselbe Problem gesehen haben: Unternehmen investieren in Marketing, bekommen Klicks, Reichweite und schöne Reports - aber zu wenig echte Gespräche mit passenden Kunden.",
    story_p2: "Also haben wir den Ansatz umgedreht: Nicht mehr 'mehr Traffic um jeden Preis', sondern ein System, das Google Ads, Landingpages, Tracking und Automatisierungen miteinander verbindet. Das Ziel: qualifizierte Anfragen, klare Prozesse und Termine, die planbar in deinem Kalender landen.",
    story_p3: "asaan ist bewusst klein und fokussiert. Du arbeitest direkt mit den Foundern und Spezialisten, die dein System planen, bauen und laufend optimieren - ohne unnötige Zwischenebenen, ohne leere Versprechen. Nur ein klarer Fokus: messbare Kundengewinnung, die Woche für Woche besser wird.",
    values_chip: "Woran wir glauben",
    values_title: "Sechs Prinzipien, die jedes Projekt prägen.",
    values: [
      {
        t: "Ergebnisse statt Output",
        d: "Wir berechnen dir keine Slides, Screenshots oder Stunden. Wir berechnen dir gebuchte, qualifizierte Termine — Punkt.",
      },
      {
        t: "Skin in the Game",
        d: "Pay-per-Appointment bedeutet, unser Anreiz ist auch deiner. Wenn wir keine Ergebnisse liefern, werden wir nicht bezahlt.",
      },
      {
        t: "Ausführungsgeschwindigkeit",
        d: "Die meisten Kunden sind innerhalb von zwei Wochen live. Wir bewegen uns schnell, denn jede Woche ohne System bedeutet verlorene Leads.",
      },
      {
        t: "Ehrlichkeit statt Hype",
        d: "Wenn wir nicht glauben, dass wir dir helfen können, sagen wir das im ersten Gespräch. Keine Pitch-Show.",
      },
      {
        t: "Gebaut für globale Skalierung",
        d: "EN, DE — unser Team und unser System sind für ambitionierte Unternehmen gebaut, wo immer Wachstum stattfindet.",
      },
      {
        t: "Architekten, keine Agentur-Reps",
        d: "Du sprichst nicht mit Account-Managern. Du sprichst mit den Architekten, die dein Wachstumssystem bauen und betreiben.",
      },
    ],
    cta_title: "Möchtest du die Architekten kennenlernen?",
    cta_sub: "Buche ein 30-minütiges Gespräch. Kein Pitch Deck — nur ein ehrliches Gespräch darüber, ob asaan einen zweiten Vertriebskanal für dein Unternehmen bauen kann.",
    cta_button: "Kostenloses Gespräch buchen"
  },
  services_page: {
    chip: "Leistungen",
    title_a: "Dein ",
    title_em: "zweiter Vertriebskanal",
    title_b: " — gebaut für planbare, qualifizierte Termine.",
    sub: "Wir generieren keine \"Leads\" und machen dann Feierabend. Wir bauen einen kompletten zweiten Vertriebskanal, der Anfragen und Termine in dein Unternehmen bringt — regelmäßig und planbar — damit Wachstum keine Hoffnung mehr ist, sondern ein System.",
    cta_primary: "Strategiegespräch buchen",
    cta_secondary: "Das Team kennenlernen →",
    pillars: [
      {
        n: "01",
        t: "Performance Marketing",
        d: "Hauptsächlich Google Ads — Suchintention an ihrem höchsten Punkt der Nachfrage. Wir schichten Meta Ads darüber, wo deine Zielgruppe von sozialer Entdeckung profitiert. Jede Kampagne ist auf ein Ergebnis ausgerichtet: qualifizierte Interessenten, die buchen.",
      },
      {
        n: "02",
        t: "KI Lead Nurturing — 24/7",
        d: "Echte KI-Agenten, die jeden Interessenten informieren, qualifizieren und anleiten — rund um die Uhr, in deinem Tonfall. Automatisierte Workflows und strukturierte Follow-up-Sequenzen bedeuten, dass Leads nie kalt werden; sie führen Gespräche, bis sie kalenderbereit sind.",
      },
    ],
    pred_chip: "Planbarkeit",
    pred_title: "Anfragen und Termine — regelmäßig. Nicht ab und zu.",
    pred_sub: "Der Sinn eines zweiten Vertriebskanals ist, dass du dich darauf verlassen kannst. Unser System ist darauf ausgelegt, eine planbare Kadenz an qualifizierten Terminen in deinen Kalender zu liefern — keine unregelmäßigen Spitzen.",
    pred_items: [
      {
        t: "Planbar, Woche für Woche",
        d: "Sobald das System eingestellt ist (Monate 1–3), kommen Anfragen und Termine in einem regelmäßigen, prognostizierbaren Rhythmus an — nicht in zufälligen Spikes.",
      },
      {
        t: "Kalenderbestätigte Termine",
        d: "Wir liefern keine Leads, Namen oder Downloads. Wir liefern echte Termine in deinem Kalender, mit qualifizierten Entscheidern.",
      },
      {
        t: "Umsatz prognostizieren, nicht Klicks",
        d: "Kosten pro Termin × Abschlussquote × Deal-Größe = eine Zahl, gegen die du tatsächlich planen kannst. Das sind die Unit Economics hinter jedem Account.",
      },
    ]
  },
  contact: {
    chip: "Kontakt",
    title: "Lass uns sehen, ob es passt.",
    sub: "Buche ein kostenloses 30-minütiges Strategiegespräch. Wir bewerten ehrlich gemeinsam, ob asaan für dein Unternehmen einen Unterschied machen kann — und sagen es dir direkt, wenn nicht.",
    wa_fast: "Schnellste Antwort — meist innerhalb 1 Stunde",
    ig_follow: "Folge uns für Wachstums-Insights",
    form_success: "Danke — wir melden uns.",
    form_success_sub: "Wir antworten in der Regel innerhalb eines Werktages.",
    form_title: "Schreib uns eine Nachricht",
    form_req: "Alle Felder erforderlich.",
    f_name: "Dein Name",
    f_email: "E-Mail",
    f_company: "Unternehmen",
    f_goal: "Was ist dein Ziel?",
    p_name: "Max Mustermann",
    p_email: "max@unternehmen.de",
    p_company: "Muster GmbH",
    p_goal: "Erzähl uns von deinem Projekt...",
    btn: "Nachricht senden"
  },
  career: {
    chip: "Karriere",
    title: "Gestalte die Zukunft des Wachstums — mit uns.",
    sub: "Wir sind ein kleines, ambitioniertes Team. Wenn wir neue Positionen öffnen, findest du sie hier zuerst. Keine Bewerbungsportale, keine Recruiter — nur direkte Gespräche mit den Gründern.",
    no_roles: "Initiativbewerbung:",
    no_roles_sub: "Bist du talentiert, motiviert und bereit für dein nächstes Karriere-Abenteuer? Bei der asaan feiern wir Menschen, die mitdenken, anpacken und frische Ideen ins Team bringen.\n\nVielleicht haben wir gerade nicht die perfekte Stelle für dich offen aber deine Skills, Erfahrungen und Persönlichkeit könnten in Zukunft richtig gut zu uns passen.",
    btn: "Initiativbewerbung senden",
    or: "Oder melde dich über die ",
    contact: "Kontaktseite"
  },
  whatsapp: {
    greeting: "Hallo asaan! Ich habe Interesse an einem Beratungsgespräch.",
    heading: "Chatten Sie mit uns",
    sub: "Antwort meist innerhalb 1 Stunde — Mo–Fr, 9–18 Uhr.",
    cta: "WhatsApp öffnen"
  },
  legal: {
    chip: "Rechtliches",
    imprint_title: "Impressum",
    imprint_items: [
      { h: "Angaben gemäß § 5 TMG", p: "asaan<br/>Edriss · Josef · Ojo<br/>Berlin, Deutschland" },
      { h: "Kontakt", p: "E-Mail: kontakt@a-saan.com<br/>LinkedIn: linkedin.com/company/a-saan" },
      { h: "Verantwortlich für den Inhalt", p: "Das Gründerteam von asaan, Anschrift wie oben." },
      {
        h: "Haftungsausschluss",
        p: "Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.",
      },
    ],
    privacy_title: "Datenschutzerklärung",
    privacy_intro: "Wir nehmen den Schutz deiner persönlichen Daten ernst. Diese Erklärung erläutert, welche Daten wir erheben, wie wir sie verwenden und welche Rechte du gemäß der DSGVO hast.",
    privacy_items: [
      {
        h: "1. Daten, die wir erheben",
        p: "Einsendungen über das Kontaktformular (Name, E-Mail, Unternehmen, Nachricht), grundlegende Analysen (anonymisierte Seitenaufrufe, Referrer, Gerätetyp Bertram).",
      },
      {
        h: "2. Wie wir deine Daten verwenden",
        p: "Ausschließlich zur Beantwortung deiner Anfrage, zur Erbringung unserer Dienstleistungen und zur Verbesserung der Website. Wir verkaufen oder teilen deine Daten niemals mit Dritten zu Marketingzwecken.",
      },
      {
        h: "3. Rechtsgrundlage",
        p: "Art. 6 Abs. 1 lit. a, b und f DSGVO — deine Einwilligung, vertragliche Notwendigkeit und unser berechtigtes Interesse am Betrieb einer sicheren, leistungsfähigen Website.",
      },
      {
        h: "4. Deine Rechte",
        p: "Auskunft, Berichtigung, Löschung, Einschränkung, Übertragbarkeit, Widerspruch. Kontaktiere kontakt@a-saan.com, um diese Rechte auszuüben.",
      },
      {
        h: "5. Aufbewahrung",
        p: "Anfragedaten werden so lange aufbewahrt, wie es zur Bearbeitung deiner Anfrage und zur Erfüllung gesetzlicher Pflichten erforderlich ist, und danach gelöscht.",
      },
      { h: "6. Kontakt", p: "Fragen zum Datenschutz? Sende eine E-Mail an kontakt@a-saan.com." }
    ],
    terms_title: "AGB",
    terms_intro: "",
    terms_items: [
      {
        h: "1. Geltungsbereich",
        p: "Diese Bedingungen regeln alle Geschäftsbeziehungen zwischen asaan und seinen Kunden. Abweichende Bedingungen des Kunden gelten nur bei schriftlicher Zustimmung.",
      },
      {
        h: "2. Leistungen",
        p: "asaan erbringt Performance Marketing (Google Ads, Meta Ads) und Lead Nurturing Dienstleistungen auf Pay-per-Appointment-Basis, wie in der individuellen Dienstleistungsvereinbarung beschrieben.",
      },
      {
        h: "3. Vergütung",
        p: "Eine einmalige Einrichtungsgebühr zuzüglich einer Gebühr pro Termin für jeden gelieferten qualifizierten, kalenderbestätigten Termin. Konkrete Beträge werden individuell vereinbart.",
      },
      {
        h: "4. Mindestlaufzeit",
        p: "Die Zusammenarbeit läuft für mindestens 4 Monate, um eine ordnungsgemäße Einrichtung, Prüfung und Optimierung des Systems zu ermöglichen.",
      },
      {
        h: "5. Haftung",
        p: "Die Haftung ist auf direkte Schäden beschränkt, die auf Vorsatz oder grober Fahrlässigkeit beruhen, soweit gesetzlich zulässig.",
      },
      { h: "6. Gerichtsstand", p: "Gerichtsstand ist Berlin, Deutschland. Es gilt deutsches Recht." },
    ]
  },
  meta: {
    home_title: "asaan — Pay-per-Appointment Wachstumsagentur",
    home_desc:
      "Wir bauen einen zweiten Vertriebskanal für ambitionierte B2B-Unternehmen. Google Ads, Meta Ads & KI-Lead-Nurturing auf Pay-per-Appointment-Basis.",
    about_title: "Über die Architekten — asaan",
    about_desc:
      "Lerne Edriss, Josef und Ojo kennen. Wir bauen planbare Vertriebskanäle für B2B-Unternehmen durch die Kombination von menschlicher Strategie und KI-gestütztem Lead-Nurturing.",
    services_title: "Leistungen — Zweiten Vertriebskanal aufbauen | asaan",
    services_desc:
      "Wir bauen einen zweiten Vertriebskanal für ambitionierte B2B-Unternehmen — Google Ads, Meta Ads und 24/7 KI-Agenten, die Interessenten zu gebuchten Terminen führen.",
    contact_title: "Kontakt — Kostenloses Strategiegespräch buchen | asaan",
    contact_desc:
      "Buche ein kostenloses Strategiegespräch mit asaan. Erzähle uns von deinem Unternehmen und wir zeigen dir, ob unser Pay-per-Appointment-System passt.",
    career_title: "Karriere — Werde Teil von asaan",
    career_desc:
      "Komm ins asaan-Team. Wir bauen die angesehenste Pay-per-Appointment-Wachstumsagentur in der DACH-Region auf.",
    imprint_title: "Impressum | asaan",
    imprint_desc: "Rechtliche Informationen und Impressum für asaan.",
    privacy_title: "Datenschutzerklärung | asaan",
    privacy_desc: "Wie asaan deine personenbezogenen Daten erhebt, verwendet und schützt.",
    terms_title: "AGB | asaan",
    terms_desc: "Allgemeine Geschäftsbedingungen für die Nutzung der asaan-Dienste.",
  },
  admin: {
    sign_in: "Admin-Anmeldung",
    workspace: "asaan Content-Arbeitsbereich",
    password: "Passwort",
    sign_in_btn: "Anmelden",
    demo_msg:
      "Demo-Zugang — finale Authentifizierung, Rollen & Audit-Log werden über dein Antigravity-Backend verbunden.",
    view_site: "Seite ansehen →",
    sign_out: "Abmelden",
    nav: {
      dashboard: "Dashboard",
      pages: "Seiten & Sektionen",
      media: "Mediathek",
      users: "Benutzer & Rollen",
      blog: "Blog",
      analytics: "Analyse",
      settings: "Globale Einstellungen"
    }
  }
};

export const TRANSLATIONS: Record<Lang, Dict> = { en, de };
