export type Lang = "nl" | "en";

export const phases = ["work", "try", "join"] as const;
export type PhaseId = (typeof phases)[number];

export const phaseMeta: Record<
  PhaseId,
  {
    n: string;
    verb: string;
    host: string;
    path: string;
    href: "/apply" | "/resident" | "/partner";
    image: string;
    durationKey: "duration";
  }
> = {
  work: {
    n: "01",
    verb: "WORK",
    host: "volunteer.ecohostay.com",
    path: "/APPLY",
    href: "/apply",
    image: "/images/phase-work.jpg",
    durationKey: "duration",
  },
  try: {
    n: "02",
    verb: "TRY",
    host: "live.ecohostay.com",
    path: "/RESIDENT",
    href: "/resident",
    image: "/images/phase-try.jpg",
    durationKey: "duration",
  },
  join: {
    n: "03",
    verb: "JOIN",
    host: "resident.ecohostay.com",
    path: "/PARTNER",
    href: "/partner",
    image: "/images/phase-join.jpg",
    durationKey: "duration",
  },
};

export const copy = {
  nl: {
    brand: "Ecohostay",
    nav: {
      path: "Het pad",
      phases: "Fasen",
      apply: "Aanmelden",
    },
    langLabel: "Taal",
    hero: {
      eyebrow: "Het groeipad",
      title: "Van vrijwilliger tot partner.",
      lead: "Ecohostay is geen hotel en geen commune. Het is een selectief pad: je werkt, je woont mee, en als het past word je mede-eigenaar.",
      cta: "Begin bij fase 1",
      secondary: "Bekijk de drie fasen",
    },
    intro: {
      kicker: "Waarom drie paden",
      title: "Elke fase heeft een eigen deur.",
      body: "De Engelse subdomeinen maken in één oogopslag duidelijk waar je binnenkomt — en dat er een drempel is. Geen open inschrijving, wel een helder groeipad.",
    },
    overviewLabel: "Drie fasen",
    phases: {
      work: {
        label: "Work & Exchange",
        title: "Werken en uitwisselen",
        duration: "1–4 weken",
        audience: "Workaway & WWOOF",
        body: "Laagdrempelig en direct actiegericht voor de Workaway- en WWOOF-doelgroep. Je komt om te werken, te leren en te kijken of het land je past.",
        note: "Het pad /APPLY geeft meteen aan dat er een selectieprocedure is. Niet iedereen wordt uitgenodigd — dat houdt het huis klein en het werk echt.",
        facts: ["Selectie via /APPLY", "Kost en inwoning tegen werk", "Korte, intense kennismaking"],
        cta: "Solliciteer als vrijwilliger",
        imageAlt: "Vrijwilligers oogsten groenten in de moestuin van Ecohostay",
      },
      try: {
        label: "Proefwonen",
        title: "Wonen als resident",
        duration: "Een seizoen",
        audience: "Tijdelijke medebewoner",
        body: "TRY living as a resident. Hier stopt het vrijwilligerswerk en begint het samenleven: je woont mee, je deelt de tafel, en je draagt bij aan de keuken — niet alleen met handen, ook met een bijdrage.",
        note: "Het markeert precies de overgang van vrijwilliger naar tijdelijke medebewoner die meebetaalt aan de keukentafel.",
        facts: ["Van gast naar huisgenoot", "Meebetalen aan de tafel", "Samen het ritme van het huis"],
        cta: "Meld je aan om te proefwonen",
        imageAlt: "Samen eten aan de lange keukentafel in het woonhuis",
      },
      join: {
        label: "Langdurig & winstdeling",
        title: "Toetreden als partner",
        duration: "Langdurig",
        audience: "Mede-eigenaar",
        body: "JOIN is de deur naar mede-eigenaarschap. Partner betekent in één oogopslag: een langdurige verbintenis, met winstdeling en huurcompensatie.",
        note: "Deze fase straalt autoriteit uit. Je bouwt mee, deelt risico én opbrengst, en het huis wordt ook het jouwe.",
        facts: ["Winstdeling", "Huurcompensatie", "Langdurige verbintenis"],
        cta: "Vraag een partnerschap aan",
        imageAlt: "Twee mensen kijken bij schemer over de boomgaard en het erf",
      },
    },
    table: {
      kicker: "In één blik",
      title: "Wat verandert per fase",
      headers: ["", "Work", "Try", "Join"],
      rows: [
        ["Rol", "Vrijwilliger", "Medebewoner", "Partner"],
        ["Duur", "1–4 weken", "Seizoen", "Langdurig"],
        ["Bijdrage", "Werk", "Keukentafel", "Kapitaal & inzet"],
        ["Toegang", "/APPLY", "/RESIDENT", "/PARTNER"],
      ],
    },
    footer: {
      line: "Ecohostay — werken, wonen, delen.",
      note: "Selectie in elke fase. Geen open inschrijving.",
    },
    apply: {
      back: "Terug naar het pad",
      received: "Aanvraag ontvangen",
      receivedBody:
        "We lezen elke aanvraag persoonlijk. Als er plek is en het past, nemen we contact op.",
      another: "Stuur nog een aanvraag",
      submit: "Verstuur aanvraag",
      sending: "Versturen…",
      fields: {
        name: "Naam",
        email: "E-mail",
        arrival: "Gewenste aankomst",
        source: "Hoe ken je ons?",
        sourceWorkaway: "Workaway",
        sourceWwoof: "WWOOF",
        sourceOther: "Anders",
        duration: "Gewenste duur",
        durationHint: "1 tot 4 weken",
        message: "Waarom dit pad",
        messageHint: "Kort, concreet, persoonlijk.",
      },
      work: {
        kicker: "Fase 1 · Work & Exchange",
        title: "Solliciteer voor 1 tot 4 weken.",
        lead: "Voor mensen die via Workaway of WWOOF willen werken, leren en kijken. Selectie is deel van het pad.",
      },
      try: {
        kicker: "Fase 2 · Proefwonen",
        title: "Probeer te leven als resident.",
        lead: "Je bent geen vrijwilliger meer. Je woont mee en betaalt mee aan de keukentafel.",
      },
      join: {
        kicker: "Fase 3 · Partner",
        title: "Word mede-eigenaar.",
        lead: "Een langdurige verbintenis met winstdeling en huurcompensatie. Alleen op uitnodiging van het huis — en van jezelf.",
      },
    },
  },
  en: {
    brand: "Ecohostay",
    nav: {
      path: "The path",
      phases: "Phases",
      apply: "Apply",
    },
    langLabel: "Language",
    hero: {
      eyebrow: "The growth path",
      title: "From volunteer to partner.",
      lead: "Ecohostay is not a hotel and not a commune. It is a selective path: you work, you live in, and if it fits you become a co-owner.",
      cta: "Start at phase 1",
      secondary: "See the three phases",
    },
    intro: {
      kicker: "Why three doors",
      title: "Each phase has its own entrance.",
      body: "The English subdomains make it obvious where you are walking in — and that there is a threshold. No open intake. A clear path of growth.",
    },
    overviewLabel: "Three phases",
    phases: {
      work: {
        label: "Work & Exchange",
        title: "Work and exchange",
        duration: "1–4 weeks",
        audience: "Workaway & WWOOF",
        body: "Low-threshold and action-first for the Workaway and WWOOF audience. You come to work, to learn, and to see if the land fits.",
        note: "The path /APPLY signals a selection process. Not everyone is invited — that keeps the house small and the work real.",
        facts: ["Selection via /APPLY", "Board in exchange for work", "A short, intense introduction"],
        cta: "Apply as a volunteer",
        imageAlt: "Volunteers harvesting vegetables in the Ecohostay kitchen garden",
      },
      try: {
        label: "Trial stay",
        title: "Live as a resident",
        duration: "A season",
        audience: "Temporary co-resident",
        body: "TRY living as a resident. Volunteering ends here and living together begins: you share the house, the table, and you contribute to the kitchen — with work and with a contribution.",
        note: "This is the exact turn from volunteer to temporary co-resident who helps pay for the kitchen table.",
        facts: ["From guest to housemate", "Contribute at the table", "Share the rhythm of the house"],
        cta: "Apply to try living here",
        imageAlt: "A shared dinner at the long kitchen table",
      },
      join: {
        label: "Long-term & profit share",
        title: "Join as a partner",
        duration: "Long-term",
        audience: "Co-owner",
        body: "JOIN is the door to co-ownership. Partner, at a glance: a long commitment, with profit sharing and rent compensation.",
        note: "This phase carries authority. You build, you share risk and yield, and the house becomes yours too.",
        facts: ["Profit sharing", "Rent compensation", "A long commitment"],
        cta: "Request a partnership",
        imageAlt: "Two people looking over the orchard and homestead at dusk",
      },
    },
    table: {
      kicker: "At a glance",
      title: "What changes in each phase",
      headers: ["", "Work", "Try", "Join"],
      rows: [
        ["Role", "Volunteer", "Co-resident", "Partner"],
        ["Length", "1–4 weeks", "A season", "Long-term"],
        ["Contribution", "Work", "Kitchen table", "Capital & labour"],
        ["Door", "/APPLY", "/RESIDENT", "/PARTNER"],
      ],
    },
    footer: {
      line: "Ecohostay — work, live, share.",
      note: "Selection at every phase. No open intake.",
    },
    apply: {
      back: "Back to the path",
      received: "Application received",
      receivedBody:
        "Every application is read in person. If there is room and it fits, we will write back.",
      another: "Send another application",
      submit: "Send application",
      sending: "Sending…",
      fields: {
        name: "Name",
        email: "Email",
        arrival: "Preferred arrival",
        source: "How did you find us?",
        sourceWorkaway: "Workaway",
        sourceWwoof: "WWOOF",
        sourceOther: "Other",
        duration: "Preferred length",
        durationHint: "1 to 4 weeks",
        message: "Why this path",
        messageHint: "Short, concrete, personal.",
      },
      work: {
        kicker: "Phase 1 · Work & Exchange",
        title: "Apply for 1 to 4 weeks.",
        lead: "For people who want to work, learn and look through Workaway or WWOOF. Selection is part of the path.",
      },
      try: {
        kicker: "Phase 2 · Trial stay",
        title: "Try living as a resident.",
        lead: "You are no longer a volunteer. You live in, and you help pay for the kitchen table.",
      },
      join: {
        kicker: "Phase 3 · Partner",
        title: "Become a co-owner.",
        lead: "A long commitment with profit sharing and rent compensation. By invitation of the house — and of yourself.",
      },
    },
  },
} as const;

export type Copy = (typeof copy)[Lang];
