// All copy lives here, one object per language. EN must match the DE shape.
const de = {
  nav: { about: 'Über mich', experience: 'Erfahrung', projects: 'Projekte', skills: 'Skills', contact: 'Kontakt' },
  status: 'Offen für ein Sommerpraktikum 2027',
  heroLead: 'Ich baue Weboberflächen, die komplexe Systeme verständlich machen – mit React, TypeScript und SQL.',
  ctaPrimary: 'Kontakt aufnehmen',
  ctaSecondary: 'Projekte ansehen',
  sheet: {
    title: 'Datenblatt',
    rows: [
      ['Fokus', 'Software Engineering, Web'],
      ['Schule', 'HTBLA Leonding, 3. Jahrgang'],
      ['Fachrichtung', 'IT & Medientechnik'],
      ['Sprachen', 'Deutsch, Englisch'],
      ['Verfügbar', 'Juli 2027'],
    ],
  },
  figure: {
    label: 'Abb. 01',
    caption: 'Systeme und Schnittstellen, inspiriert von meinem Praktikum bei voestalpine. Mit der Maus über einen Knoten fahren.',
  },
  about: {
    label: 'Über mich',
    meta: 'Linz, Österreich',
    text: [
      'Ich bin im 3. Jahrgang an der HTL Leonding.',
      'Bei voestalpine Group IT habe ich gesehen, wie Software im echten Betrieb läuft.',
      'Seitdem will ich genau das: echte Lösungen für echte Probleme bauen.',
    ],
    facts: [
      { value: '2', label: 'Praktika' },
      { value: '3.', label: 'Jahrgang an der HTL' },
      { value: '1', label: 'Note in IT-Sicherheit' },
      { value: '2', label: 'Sprachen' },
    ],
  },
  experience: {
    label: 'Erfahrung',
    meta: '3 Stationen',
    items: [
      {
        date: 'Juli 2026',
        role: 'Sommerpraktikant',
        company: 'voestalpine Group IT',
        text: 'Visualisierung von Schnittstellen als Webanwendung: eine Oberfläche, die zeigt, welche Systeme wie miteinander verbunden sind.',
        tags: ['React', 'TypeScript', 'SQL'],
      },
      {
        date: 'seit Dez. 2025',
        role: 'Servicemitarbeiter (Teilzeit)',
        company: 'Cinplexx Linz',
        text: 'Kundenservice an Einlass und Buffet. Zuverlässige Teamarbeit neben der Schule, auch wenn viel los ist.',
        tags: ['Teamarbeit', 'Kundenkontakt'],
      },
      {
        date: 'Juli 2024',
        role: 'Sommerpraktikant',
        company: 'WIFI Oberösterreich',
        text: 'Allgemeine, technische und administrative Aufgaben – mein erster Einblick in den Arbeitsalltag.',
        tags: ['IT', 'Office'],
      },
    ],
  },
  projects: {
    label: 'Projekte',
    meta: 'Auswahl',
    inProgress: 'In Entwicklung',
    tabletap: {
      kind: 'Schulprojekt · Team aus 3',
      tagline: 'Vom Tisch in die Küche – mit einem Tap.',
      text: 'Web-App für Restaurants: Gäste bestellen per QR-Code am eigenen Handy, die Bestellung landet in Sekunden am Küchendisplay, und Betreiber sehen Umsatz, Stoßzeiten und Bestseller live.',
      points: ['Live-Küchendisplay über WebSockets, ohne Neuladen', 'Rollen und Rechte für Service, Küche und Inhaber (JWT)', 'REST-API mit Express 5 und MySQL'],
      phone: 'Handy',
    },
    beatpulse: {
      kind: 'Eigenes Projekt',
      tagline: 'Gemeinsam Beats bauen – live im Browser.',
      text: 'Ein kollaboratives Musikstudio: Mehrere Personen arbeiten in einem Raum gleichzeitig am selben Pattern, mit Synth-Presets und gespeicherten Tracks.',
      try: 'Felder anklicken, dann Play drücken',
      play: 'Play',
      stop: 'Stop',
    },
    voest: {
      kind: 'Praktikum · voestalpine Group IT',
      title: 'Schnittstellen-Visualisierung',
      text: 'In einem großen Konzern hängen Hunderte Systeme zusammen. Ich habe eine Webanwendung gebaut, die diese Schnittstellen aus der Datenbank lädt und übersichtlich darstellt – mein erstes Projekt für echte Nutzer im echten Betrieb.',
      note: 'Abb. 01 oben ist davon inspiriert',
    },
  },
  skills: {
    label: 'Skills',
    meta: 'Werkzeuge',
    groups: [
      { title: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind CSS'] },
      { title: 'Programmierung & Daten', items: ['Java', 'SQL / MySQL', 'Node.js / Express', 'Git'] },
      { title: 'Design & Office', items: ['Adobe Suite', 'Microsoft Office', 'ECDL (Kernmodule)'] },
      { title: 'Sprachen & mehr', items: ['Deutsch – Muttersprache', 'Englisch – fortgeschritten', 'Führerschein B'] },
    ],
  },
  education: {
    label: 'Ausbildung',
    meta: 'Schulweg',
    htl: {
      date: 'seit Sept. 2023',
      badge: '3. Jahrgang',
      text: 'Höhere Lehranstalt für Informationstechnologie, Ausbildungsschwerpunkt Medientechnik',
      gradesLabel: 'Jahreszeugnis 2025/26',
      grades: [
        { g: '1', s: 'IT-Sicherheit' },
        { g: '1', s: 'Medientechnik' },
        { g: '2', s: 'Softwareentwicklung' },
      ],
    },
    brg: { badge: 'Unterstufe', text: 'Bundesrealgymnasium, Unterstufe', hobbies: 'In meiner Freizeit: Fußball, Fitnessstudio und Skifahren.' },
  },
  contact: {
    label: 'Kontakt',
    title: 'Lass uns reden.',
    text: 'Ich suche ein Praktikum im Bereich Software Engineering für Sommer 2027 und freue mich über jede Nachricht.',
  },
  footer: { local: 'Ortszeit Linz', built: 'Gebaut mit React, TypeScript und Motion' },
  imprint: {
    label: 'Impressum',
    rows: [
      ['Offenlegung', 'gemäß § 25 MedienG'],
      ['Medieninhaber', 'Finn Eser, Linz, Österreich'],
      ['Kontakt', 'finn.eser@icloud.com'],
      ['Blattlinie', 'Persönliche Website zur Vorstellung meiner Person, Ausbildung und Projekte.'],
      ['Links', 'Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.'],
    ],
  },
}

export type Content = typeof de

const en: Content = {
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
  status: 'Open to a summer internship in 2027',
  heroLead: 'I build web interfaces that make complex systems easy to understand – with React, TypeScript and SQL.',
  ctaPrimary: 'Get in touch',
  ctaSecondary: 'View projects',
  sheet: {
    title: 'Data sheet',
    rows: [
      ['Focus', 'Software engineering, web'],
      ['School', 'HTBLA Leonding, year 3'],
      ['Specialisation', 'IT & Media Technology'],
      ['Languages', 'German, English'],
      ['Available', 'July 2027'],
    ],
  },
  figure: {
    label: 'Fig. 01',
    caption: 'Systems and interfaces, inspired by my internship at voestalpine. Hover over a node to explore.',
  },
  about: {
    label: 'About',
    meta: 'Linz, Austria',
    text: [
      "I'm in my third year at HTL Leonding.",
      'At voestalpine Group IT, I saw how software runs in real operations.',
      "Since then, that's exactly what I want: to build real solutions to real problems.",
    ],
    facts: [
      { value: '2', label: 'Internships' },
      { value: '3rd', label: 'Year at HTL' },
      { value: 'A', label: 'Top grade in IT security' },
      { value: '2', label: 'Languages' },
    ],
  },
  experience: {
    label: 'Experience',
    meta: '3 positions',
    items: [
      {
        date: 'July 2026',
        role: 'Summer Intern',
        company: 'voestalpine Group IT',
        text: 'Visualisation of system interfaces as a web application: a UI that shows which systems connect to each other and how.',
        tags: ['React', 'TypeScript', 'SQL'],
      },
      {
        date: 'since Dec 2025',
        role: 'Cinema Staff (part-time)',
        company: 'Cinplexx Linz',
        text: 'Customer service at admissions and the concession stand. Reliable teamwork alongside school, even when it gets busy.',
        tags: ['Teamwork', 'Customer service'],
      },
      {
        date: 'July 2024',
        role: 'Summer Intern',
        company: 'WIFI Upper Austria',
        text: 'General, technical and administrative tasks – my first insight into everyday working life.',
        tags: ['IT', 'Office'],
      },
    ],
  },
  projects: {
    label: 'Projects',
    meta: 'Selection',
    inProgress: 'In progress',
    tabletap: {
      kind: 'School project · Team of 3',
      tagline: 'From the table to the kitchen – with a single tap.',
      text: 'A web app for restaurants: guests order from their own phone via QR code, the order reaches the kitchen display within seconds, and owners see revenue, peak hours and best-sellers live.',
      points: ['Live kitchen display over WebSockets, no reload', 'Roles and permissions for service, kitchen and owner (JWT)', 'REST API with Express 5 and MySQL'],
      phone: 'Phone',
    },
    beatpulse: {
      kind: 'Personal project',
      tagline: 'Make beats together – live in the browser.',
      text: 'A collaborative music studio: several people work on the same pattern in one room at the same time, with synth presets and saved tracks.',
      try: 'Click the cells, then press play',
      play: 'Play',
      stop: 'Stop',
    },
    voest: {
      kind: 'Internship · voestalpine Group IT',
      title: 'Interface Visualisation',
      text: 'In a large enterprise, hundreds of systems are connected. I built a web application that loads these interfaces from the database and presents them clearly – my first project for real users in real operations.',
      note: 'Fig. 01 above is inspired by it',
    },
  },
  skills: {
    label: 'Skills',
    meta: 'Toolbox',
    groups: [
      { title: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind CSS'] },
      { title: 'Programming & Data', items: ['Java', 'SQL / MySQL', 'Node.js / Express', 'Git'] },
      { title: 'Design & Office', items: ['Adobe Suite', 'Microsoft Office', 'ECDL (core modules)'] },
      { title: 'Languages & more', items: ['German – native', 'English – advanced', 'Driving licence B'] },
    ],
  },
  education: {
    label: 'Education',
    meta: 'School path',
    htl: {
      date: 'since Sept 2023',
      badge: 'Year 3',
      text: 'Higher Technical College for Information Technology, specialising in Media Technology',
      gradesLabel: 'Annual report 2025/26 (1 = best)',
      grades: [
        { g: '1', s: 'IT Security' },
        { g: '1', s: 'Media Technology' },
        { g: '2', s: 'Software Development' },
      ],
    },
    brg: { badge: 'Lower secondary', text: 'Federal secondary school (Bundesrealgymnasium), lower level', hobbies: 'In my free time: football, gym and skiing.' },
  },
  contact: {
    label: 'Contact',
    title: "Let's talk.",
    text: "I'm looking for a software engineering internship for summer 2027 and would be happy to hear from you.",
  },
  footer: { local: 'Local time Linz', built: 'Built with React, TypeScript and Motion' },
  imprint: {
    label: 'Imprint',
    rows: [
      ['Disclosure', 'pursuant to § 25 MedienG (Austria)'],
      ['Owner', 'Finn Eser, Linz, Austria'],
      ['Contact', 'finn.eser@icloud.com'],
      ['Purpose', 'Personal website presenting myself, my education and my projects.'],
      ['Links', 'The operators of linked external sites are solely responsible for their content.'],
    ],
  },
}

export const content = { de, en }
export type Lang = keyof typeof content
export const EMAIL = 'finn.eser@icloud.com'
export const GITHUB = 'https://github.com/FinnEser1234'
