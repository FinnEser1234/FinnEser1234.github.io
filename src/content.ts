// All copy lives here, one object per language. EN must match the DE shape.
const de = {
  nav: { about: 'Über mich', experience: 'Erfahrung', projects: 'Projekte', skills: 'Skills', contact: 'Kontakt' },
  status: 'Offen für ein Sommerpraktikum 2027',
  role: 'Software Engineering · Web',
  heroLead:
    'Schüler für IT & Medientechnik an der HTBLA Leonding. Ich baue Weboberflächen, die komplexe Systeme verständlich machen.',
  ctaPrimary: 'Kontakt aufnehmen',
  ctaSecondary: 'Projekte ansehen',
  networkHint: 'Live: Systeme & Schnittstellen. Fahr mit der Maus drüber.',
  scroll: 'Scrollen',
  about: {
    label: 'Über mich',
    text: [
      'Ich bin im 3. Jahrgang an der HTL Leonding.',
      'Bei voestalpine Group IT habe ich gesehen, wie Software im echten Betrieb läuft.',
      'Seitdem will ich genau das: echte Lösungen für echte Probleme bauen.',
    ],
    facts: [
      { value: '2', label: 'Praktika' },
      { value: '3.', label: 'Jahrgang HTL' },
      { value: '1', label: 'IT-Sicherheit' },
      { value: '2', label: 'Sprachen' },
    ],
  },
  experience: {
    label: 'Erfahrung',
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
        role: 'Teilzeit, Kino-Service',
        company: 'Cinplexx Linz',
        text: "Kundenservice an Einlass und Buffet. Zuverlässige Teamarbeit neben der Schule, auch wenn's voll wird.",
        tags: ['Teamwork', 'Kundenkontakt'],
      },
      {
        date: 'Juli 2024',
        role: 'Sommerpraktikant',
        company: 'WIFI Oberösterreich',
        text: 'Allgemeine, technische und administrative Aufgaben: erster Einblick in den Arbeitsalltag.',
        tags: ['IT', 'Office'],
      },
    ],
  },
  projects: {
    label: 'Ausgewählte Projekte',
    inProgress: 'In Entwicklung',
    tabletap: {
      kind: 'Schulprojekt · Team aus 3',
      tagline: 'Vom Tisch in die Küche, mit einem Tap.',
      text: 'Web-App für Restaurants: Gäste bestellen per QR-Code am eigenen Handy, die Bestellung landet in Sekunden am Küchendisplay, und Betreiber sehen Umsatz, Stoßzeiten und Bestseller live.',
      points: ['Live-Küchendisplay über WebSockets, ohne Neuladen', 'Rollen & Rechte für Service, Küche und Inhaber (JWT)', 'REST-API mit Express 5 und MySQL'],
      phone: 'Handy',
    },
    beatpulse: {
      kind: 'Eigenes Projekt',
      tagline: 'Gemeinsam Beats bauen, live im Browser.',
      text: 'Ein kollaboratives Musik-Studio: mehrere Leute arbeiten in einem Raum gleichzeitig am selben Pattern, mit Synth-Presets und gespeicherten Tracks.',
      try: 'Probier’s aus: Felder anklicken und Play drücken.',
      play: 'Play',
      stop: 'Stop',
    },
    voest: {
      kind: 'Praktikum · voestalpine Group IT',
      title: 'Schnittstellen-Visualisierung',
      text: 'In einem großen Konzern hängen hunderte Systeme zusammen. Ich habe eine Webanwendung gebaut, die diese Schnittstellen aus der Datenbank lädt und übersichtlich darstellt. Mein erstes Projekt für echte Nutzer im echten Betrieb.',
      note: 'Die Animation ganz oben ist davon inspiriert.',
    },
  },
  skills: {
    label: 'Skills',
    groups: [
      { title: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind'] },
      { title: 'Programmierung & Daten', items: ['Java', 'SQL / MySQL', 'Node.js / Express', 'Git'] },
      { title: 'Design & Office', items: ['Adobe Suite', 'Microsoft Office', 'ECDL Kernmodule'] },
      { title: 'Sprachen & mehr', items: ['Deutsch: Muttersprache', 'Englisch: fortgeschritten', 'Führerschein B'] },
    ],
  },
  education: {
    label: 'Ausbildung',
    htl: {
      date: 'seit Sep. 2023',
      badge: '3. Jahrgang',
      text: 'Höhere Lehranstalt für Informationstechnologie, Schwerpunkt Medientechnik',
      grades: [
        { g: '1', s: 'IT-Sicherheit' },
        { g: '1', s: 'Medientechnik' },
        { g: '2', s: 'Softwareentwicklung' },
      ],
    },
    brg: { text: 'Unterstufe', hobbies: 'Außerhalb der Schule: Fußball, Gym und Skifahren.' },
  },
  contact: {
    label: 'Kontakt',
    title: 'Lass uns reden.',
    text: 'Ich suche ein Praktikum im Bereich Software Engineering für Sommer 2027 und freue mich über jede Nachricht.',
  },
  footer: { local: 'Ortszeit Linz', built: 'Gebaut mit React, TypeScript & Motion' },
}

export type Content = typeof de

const en: Content = {
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
  status: 'Open to a summer internship 2027',
  role: 'Software Engineering · Web',
  heroLead:
    'IT & Media Technology student at HTBLA Leonding. I build web interfaces that make complex systems easy to understand.',
  ctaPrimary: 'Get in touch',
  ctaSecondary: 'View projects',
  networkHint: 'Live: systems & interfaces. Hover to explore.',
  scroll: 'Scroll',
  about: {
    label: 'About',
    text: [
      "I'm in my third year at HTL Leonding.",
      'At voestalpine Group IT I saw how software runs in real operations.',
      "Since then that's exactly what I want: to build real solutions to real problems.",
    ],
    facts: [
      { value: '2', label: 'Internships' },
      { value: '3rd', label: 'Year at HTL' },
      { value: '1', label: 'IT Security (top grade)' },
      { value: '2', label: 'Languages' },
    ],
  },
  experience: {
    label: 'Experience',
    items: [
      {
        date: 'July 2026',
        role: 'Summer Intern',
        company: 'voestalpine Group IT',
        text: 'Visualization of system interfaces as a web application: a UI that shows which systems connect to each other and how.',
        tags: ['React', 'TypeScript', 'SQL'],
      },
      {
        date: 'since Dec 2025',
        role: 'Part-time, Cinema Staff',
        company: 'Cinplexx Linz',
        text: 'Customer service at admissions and the concession stand. Reliable teamwork alongside school, even when it gets busy.',
        tags: ['Teamwork', 'Customer service'],
      },
      {
        date: 'July 2024',
        role: 'Summer Intern',
        company: 'WIFI Upper Austria',
        text: 'General, technical and administrative tasks: my first look at everyday working life.',
        tags: ['IT', 'Office'],
      },
    ],
  },
  projects: {
    label: 'Selected Projects',
    inProgress: 'In progress',
    tabletap: {
      kind: 'School project · Team of 3',
      tagline: 'From the table to the kitchen, with a single tap.',
      text: 'A web app for restaurants: guests order from their own phone via QR code, the order reaches the kitchen display within seconds, and owners see revenue, peak hours and best-sellers live.',
      points: ['Live kitchen display over WebSockets, no reload', 'Roles & permissions for service, kitchen and owner (JWT)', 'REST API with Express 5 and MySQL'],
      phone: 'Phone',
    },
    beatpulse: {
      kind: 'Personal project',
      tagline: 'Make beats together, live in the browser.',
      text: 'A collaborative music studio: several people work on the same pattern in one room at the same time, with synth presets and saved tracks.',
      try: 'Try it: click the cells and hit play.',
      play: 'Play',
      stop: 'Stop',
    },
    voest: {
      kind: 'Internship · voestalpine Group IT',
      title: 'Interface Visualization',
      text: 'In a large enterprise, hundreds of systems are connected. I built a web application that loads these interfaces from the database and presents them clearly. My first project for real users in real operations.',
      note: 'The animation at the top of this page is inspired by it.',
    },
  },
  skills: {
    label: 'Skills',
    groups: [
      { title: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind'] },
      { title: 'Programming & Data', items: ['Java', 'SQL / MySQL', 'Node.js / Express', 'Git'] },
      { title: 'Design & Office', items: ['Adobe Suite', 'Microsoft Office', 'ECDL core modules'] },
      { title: 'Languages & more', items: ['German: native', 'English: advanced', 'Driving licence B'] },
    ],
  },
  education: {
    label: 'Education',
    htl: {
      date: 'since Sep 2023',
      badge: 'Year 3',
      text: 'College of Information Technology, specialising in Media Technology',
      grades: [
        { g: '1', s: 'IT Security' },
        { g: '1', s: 'Media Technology' },
        { g: '2', s: 'Software Development' },
      ],
    },
    brg: { text: 'Lower secondary school', hobbies: 'Outside school: football, gym and skiing.' },
  },
  contact: {
    label: 'Contact',
    title: "Let's talk.",
    text: "I'm looking for a software engineering internship for summer 2027. I'd be happy to hear from you.",
  },
  footer: { local: 'Local time Linz', built: 'Built with React, TypeScript & Motion' },
}

export const content = { de, en }
export type Lang = keyof typeof content
export const EMAIL = 'finn.eser@icloud.com'
export const GITHUB = 'https://github.com/FinnEser1234'
