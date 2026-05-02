// Admin content store — localStorage-backed CMS state.
// Sections, fields, lists (team, services, FAQ, clients), and media library.
// Persists JSON; media uploads are stored as data URLs (demo). Swap to
// Antigravity backend by replacing the load/save functions.

import { useEffect, useState, useCallback } from "react";

const KEY = "asaan-cms-v1";
const MEDIA_KEY = "asaan-cms-media-v1";

export type FieldType = "text" | "textarea" | "image" | "video" | "url" | "color";

export type Field = {
  id: string;
  label: string;
  type: FieldType;
  value: string;
};

export type ListItem = {
  id: string;
  fields: Record<string, string>;
};

export type Section = {
  id: string;
  name: string;
  enabled: boolean;
  fields: Field[];
  list?: {
    label: string;
    itemFields: { id: string; label: string; type: FieldType }[];
    items: ListItem[];
  };
};

export type Page = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  sections: Section[];
};

export type GlobalSettings = {
  siteName: string;
  whatsappNumber: string; // intl format, no '+'
  email: string;
  linkedin: string;
  instagram: string;
  defaultLang: "de" | "en" | "es" | "fr";
  primaryColor: string;
};

export type CmsState = {
  pages: Page[];
  settings: GlobalSettings;
};

export type MediaItem = {
  id: string;
  name: string;
  type: "image" | "video";
  size: number;
  dataUrl: string;
  createdAt: number;
};

// ───────── seeds ─────────

const seedHomeSections = (): Section[] => [
  {
    id: "hero",
    name: "Hero",
    enabled: true,
    fields: [
      { id: "chip", label: "Eyebrow chip", type: "text", value: "Pay-per-Appointment Wachstum" },
      {
        id: "title",
        label: "Headline",
        type: "textarea",
        value: "Bauen Sie einen zweiten Vertriebskanal — vorhersehbar.",
      },
      {
        id: "sub",
        label: "Subline",
        type: "textarea",
        value:
          "asaan entwickelt ein komplettes Wachstumssystem für ambitionierte B2B-Unternehmen — Google Ads, Meta Ads & KI-Lead-Nurturing — im Pay-per-Appointment-Modell.",
      },
      {
        id: "cta_primary",
        label: "Primary CTA",
        type: "text",
        value: "Kostenloses Gespräch buchen",
      },
      { id: "cta_secondary", label: "Secondary CTA", type: "text", value: "So funktioniert's" },
      { id: "video", label: "Hero video", type: "video", value: "" },
      { id: "poster", label: "Video poster", type: "image", value: "" },
    ],
  },
  {
    id: "logos",
    name: "Logo Marquee",
    enabled: true,
    fields: [{ id: "title", label: "Title", type: "text", value: "Vertraut von führenden Marken" }],
    list: {
      label: "Logos",
      itemFields: [
        { id: "name", label: "Name", type: "text" },
        { id: "image", label: "Logo image", type: "image" },
      ],
      items: [
        { id: "1", fields: { name: "Klein Logistik", image: "" } },
        { id: "2", fields: { name: "BauTech GmbH", image: "" } },
        { id: "3", fields: { name: "Studio Fenix", image: "" } },
      ],
    },
  },
  {
    id: "ppa",
    name: "Pay-per-Appointment",
    enabled: true,
    fields: [
      { id: "chip", label: "Chip", type: "text", value: "So bezahlen Sie" },
      {
        id: "title",
        label: "Title",
        type: "textarea",
        value: "Sie zahlen nur für gebuchte Termine — sonst nichts.",
      },
      {
        id: "sub",
        label: "Subtitle",
        type: "textarea",
        value: "Keine Setup-Kosten. Kein Retainer. Kein Risiko.",
      },
      { id: "cta", label: "CTA", type: "text", value: "Modell ansehen" },
    ],
    list: {
      label: "Benefits",
      itemFields: [
        { id: "t", label: "Title", type: "text" },
        { id: "d", label: "Description", type: "textarea" },
      ],
      items: [
        {
          id: "1",
          fields: { t: "Volle Transparenz", d: "Sie sehen jeden Termin, jede Quelle, jeden Euro." },
        },
        {
          id: "2",
          fields: { t: "Echte Verantwortung", d: "Wir verdienen nur, wenn Sie wachsen." },
        },
      ],
    },
  },
  {
    id: "services",
    name: "Service Grid",
    enabled: true,
    fields: [
      { id: "chip", label: "Chip", type: "text", value: "Unsere Leistungen" },
      {
        id: "title",
        label: "Title",
        type: "textarea",
        value: "Ein integriertes System — keine Einzelmaßnahmen.",
      },
    ],
    list: {
      label: "Services",
      itemFields: [
        { id: "title", label: "Title", type: "text" },
        { id: "desc", label: "Description", type: "textarea" },
        { id: "image", label: "Image", type: "image" },
        { id: "url", label: "Link", type: "url" },
      ],
      items: [
        {
          id: "1",
          fields: {
            title: "Google Ads",
            desc: "Suchanfragen mit Kaufabsicht in Termine umwandeln.",
            image: "",
            url: "/services",
          },
        },
        {
          id: "2",
          fields: {
            title: "Meta Ads",
            desc: "Skalierbare Creative-Pipeline für Reels & Stories.",
            image: "",
            url: "/services",
          },
        },
        {
          id: "3",
          fields: {
            title: "KI Lead Nurturing",
            desc: "24/7 Follow-ups die wirken wie ein 3-Personen-SDR-Team.",
            image: "",
            url: "/services",
          },
        },
      ],
    },
  },
  {
    id: "social",
    name: "Trusted by Founders",
    enabled: true,
    fields: [
      { id: "chip", label: "Chip", type: "text", value: "Vertraut von Gründern" },
      {
        id: "title",
        label: "Title",
        type: "textarea",
        value: "Unternehmen, die mit dem asaan-System wachsen.",
      },
    ],
    list: {
      label: "Clients",
      itemFields: [
        { id: "company", label: "Company name", type: "text" },
        { id: "logo", label: "Logo", type: "image" },
        { id: "video1", label: "Featured creative 1", type: "video" },
        { id: "video2", label: "Featured creative 2", type: "video" },
      ],
      items: [
        { id: "1", fields: { company: "Klein Logistik", logo: "", video1: "", video2: "" } },
        { id: "2", fields: { company: "BauTech GmbH", logo: "", video1: "", video2: "" } },
        { id: "3", fields: { company: "Studio Fenix", logo: "", video1: "", video2: "" } },
      ],
    },
  },
  {
    id: "team",
    name: "Architects",
    enabled: true,
    fields: [
      { id: "chip", label: "Chip", type: "text", value: "Die Architekten" },
      { id: "title", label: "Title", type: "textarea", value: "Drei Köpfe, ein System." },
    ],
    list: {
      label: "Architects",
      itemFields: [
        { id: "name", label: "Name", type: "text" },
        { id: "role", label: "Role", type: "text" },
        { id: "bio", label: "Bio", type: "textarea" },
        { id: "photo", label: "Photo", type: "image" },
      ],
      items: [
        {
          id: "1",
          fields: {
            name: "Edriss",
            role: "Wachstumsarchitekt",
            bio: "Aufbau profitabler Akquisitionssysteme.",
            photo: "",
          },
        },
        {
          id: "2",
          fields: {
            name: "Josef",
            role: "Performance-Architekt",
            bio: "Daten- und Conversion-Operationen.",
            photo: "",
          },
        },
        {
          id: "3",
          fields: {
            name: "Ojo",
            role: "Creative-Architekt",
            bio: "Storytelling, das in der Pipeline ankommt.",
            photo: "",
          },
        },
      ],
    },
  },
  {
    id: "faq",
    name: "FAQ",
    enabled: true,
    fields: [
      { id: "chip", label: "Chip", type: "text", value: "FAQ" },
      { id: "title", label: "Title", type: "textarea", value: "Häufige Fragen" },
    ],
    list: {
      label: "Questions",
      itemFields: [
        { id: "q", label: "Question", type: "text" },
        { id: "a", label: "Answer", type: "textarea" },
      ],
      items: [
        {
          id: "1",
          fields: {
            q: "Wie funktioniert Pay-per-Appointment?",
            a: "Sie zahlen nur für tatsächlich gebuchte Termine, die unseren Qualitätskriterien entsprechen.",
          },
        },
        {
          id: "2",
          fields: {
            q: "Wie lange dauert das Onboarding?",
            a: "Typischerweise 14 Tage von Kickoff bis erstem Termin.",
          },
        },
      ],
    },
  },
  {
    id: "career",
    name: "Career Preview",
    enabled: true,
    fields: [
      { id: "title", label: "Title", type: "textarea", value: "Werde Teil von asaan." },
      { id: "sub", label: "Subtitle", type: "textarea", value: "Wir suchen Performance-Profis." },
      { id: "cta", label: "CTA", type: "text", value: "Offene Stellen ansehen" },
    ],
  },
  {
    id: "cta",
    name: "Final CTA",
    enabled: true,
    fields: [
      {
        id: "title",
        label: "Title",
        type: "textarea",
        value: "Bereit für vorhersehbares Wachstum?",
      },
      { id: "cta", label: "Button", type: "text", value: "Lass uns reden" },
    ],
  },
];

const DEFAULT_STATE: CmsState = {
  pages: [
    {
      slug: "/",
      title: "Home",
      seoTitle: "asaan — Pay-per-Appointment Agentur",
      seoDescription: "Vorhersehbare Termine für ambitionierte B2B-Unternehmen.",
      sections: seedHomeSections(),
    },
    {
      slug: "/about",
      title: "Über uns",
      seoTitle: "Über asaan",
      seoDescription: "Drei Architekten, ein Wachstumssystem.",
      sections: [
        {
          id: "intro",
          name: "Intro",
          enabled: true,
          fields: [
            { id: "title", label: "Title", type: "textarea", value: "Wir sind asaan." },
            {
              id: "body",
              label: "Body",
              type: "textarea",
              value: "Eine Wachstumsagentur ohne Retainer-Spiele.",
            },
            { id: "image", label: "Hero image", type: "image", value: "" },
          ],
        },
        {
          id: "values",
          name: "Werte",
          enabled: true,
          fields: [{ id: "title", label: "Title", type: "text", value: "Was uns leitet" }],
        },
      ],
    },
    {
      slug: "/services",
      title: "Leistungen",
      seoTitle: "Leistungen — asaan",
      seoDescription: "Google Ads, Meta Ads & KI-Lead-Nurturing.",
      sections: [
        {
          id: "hero",
          name: "Hero",
          enabled: true,
          fields: [
            {
              id: "title",
              label: "Title",
              type: "textarea",
              value: "Ein System für vorhersehbares Wachstum.",
            },
            {
              id: "sub",
              label: "Subtitle",
              type: "textarea",
              value: "Drei Säulen, ein Ergebnis: gebuchte Termine.",
            },
          ],
        },
      ],
    },
    {
      slug: "/contact",
      title: "Kontakt",
      seoTitle: "Kontakt — asaan",
      seoDescription: "Buchen Sie ein kostenloses Strategiegespräch.",
      sections: [
        {
          id: "form",
          name: "Formular",
          enabled: true,
          fields: [{ id: "title", label: "Title", type: "text", value: "Lass uns reden." }],
        },
      ],
    },
    {
      slug: "/career",
      title: "Karriere",
      seoTitle: "Karriere — asaan",
      seoDescription: "Werde Teil des asaan-Teams.",
      sections: [
        {
          id: "openings",
          name: "Offene Stellen",
          enabled: true,
          fields: [{ id: "title", label: "Title", type: "text", value: "Aktuelle Stellen" }],
        },
      ],
    },
  ],
  settings: {
    siteName: "asaan",
    whatsappNumber: "4915123456789",
    email: "hello@asaan.agency",
    linkedin: "https://www.linkedin.com/company/a-saan/",
    instagram: "",
    defaultLang: "de",
    primaryColor: "#FFD700",
  },
};

// ───────── persistence ─────────

function load(): CmsState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    return JSON.parse(raw) as CmsState;
  } catch {
    return DEFAULT_STATE;
  }
}

function save(state: CmsState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* quota */
  }
}

function loadMedia(): MediaItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MEDIA_KEY);
    return raw ? (JSON.parse(raw) as MediaItem[]) : [];
  } catch {
    return [];
  }
}

function saveMedia(items: MediaItem[]) {
  try {
    window.localStorage.setItem(MEDIA_KEY, JSON.stringify(items));
  } catch {
    /* quota */
  }
}

// ───────── hooks ─────────

export function useCms() {
  const [state, setState] = useState<CmsState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(load());
    setHydrated(true);
  }, []);

  const persist = useCallback((updater: (s: CmsState) => CmsState) => {
    setState((cur) => {
      const next = updater(cur);
      save(next);
      // Mirror WhatsApp number to its dedicated key for the floating button.
      try {
        window.localStorage.setItem("asaan-whatsapp", next.settings.whatsappNumber);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    save(DEFAULT_STATE);
    setState(DEFAULT_STATE);
  }, []);

  return { state, hydrated, persist, reset };
}

export function useMedia() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadMedia());
    setHydrated(true);
  }, []);

  const add = useCallback(async (file: File) => {
    const dataUrl = await fileToDataUrl(file);
    const item: MediaItem = {
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type.startsWith("video") ? "video" : "image",
      size: file.size,
      dataUrl,
      createdAt: Date.now(),
    };
    setItems((cur) => {
      const next = [item, ...cur];
      saveMedia(next);
      return next;
    });
    return item;
  }, []);

  const remove = useCallback((id: string) => {
    setItems((cur) => {
      const next = cur.filter((i) => i.id !== id);
      saveMedia(next);
      return next;
    });
  }, []);

  return { items, hydrated, add, remove };
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = () => rej(r.error);
    r.readAsDataURL(file);
  });
}
