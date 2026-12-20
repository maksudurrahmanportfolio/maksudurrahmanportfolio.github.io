/**
 * All portfolio content as typed data. Components render from here; no fact is written anywhere else.
 *
 * Every fact comes from Maksudur Rahman's own CVs and profiles, checked against Crossref for the
 * publication. Add nothing here that he has not confirmed.
 */

/** No-break space, e.g. before an em dash so the dash never starts a line. */
const NB = "\u00a0";

/** Binds a short phrase with no-break spaces so it never wraps across lines. */
const keep = (phrase: string): string => phrase.replaceAll(" ", NB);

/** Keeps a hyphenated word whole (a word joiner after each hyphen), e.g. "co-authored". For prose only. */
const whole = (word: string): string => word.replaceAll("-", "-\u2060");

/* ------------------------------------------------------------------------------------------------
 * Shared types
 * --------------------------------------------------------------------------------------------- */

export interface Link {
  label: string;
  href: string;
}

export interface ExternalProfile extends Link {
  /** Short form of the address, shown under the label in Contact. */
  display: string;
}

/** Text with optional in-page links, e.g. ["See ", { label: "the paper", href: "#publication" }, "."]. */
export type RichText = ReadonlyArray<string | Link>;

/* ------------------------------------------------------------------------------------------------
 * Identity, profiles and search metadata
 * --------------------------------------------------------------------------------------------- */

export interface Person {
  name: string;
  /** Formal and citation form of the name. */
  formalName: string;
  jobTitle: string;
  employer: string;
  city: string;
  country: string;
  /** ISO 3166-1 alpha-2. */
  countryCode: string;
  university: string;
  email: string;
}

export const person: Person = {
  name: "Maksudur Rahman",
  formalName: "Md Maksudur Rahman",
  // jobTitle and employer are not shown on the page: only search engines read them. Change them with
  // Work experience and the hero's facts when the job changes.
  jobTitle: "Software Engineer",
  employer: "Qubit",
  city: "Dhaka",
  country: "Bangladesh",
  countryCode: "BD",
  university: "University of Information Technology & Sciences (UITS)",
  email: "md.maksudurrahman.cse@gmail.com",
};

export const profiles = {
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maksudur-rahman-bd/",
    display: "linkedin.com/in/maksudur-rahman-bd",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/maksudurrahman088",
    display: "github.com/maksudurrahman088",
  },
  scholar: {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=UgtQqoIAAAAJ&hl=en",
    display: "scholar.google.com",
  },
} satisfies Record<string, ExternalProfile>;

export interface SiteMeta {
  title: string;
  /** At most 160 characters. */
  description: string;
  siteName: string;
  shortName: string;
}

/**
 * What search results and link previews (WhatsApp, LinkedIn and others) show. General on purpose (his
 * request, 20 Dec 2026): no job title and no employer, so a new job changes nothing here.
 */
export const site: SiteMeta = {
  title: "Maksudur Rahman — Portfolio",
  description:
    "Data science, AI and machine learning enthusiast based in Dhaka, Bangladesh. Published at IEEE QPAIN 2025.",
  siteName: "Maksudur Rahman",
  shortName: "M. Rahman",
};

/** Primary navigation: the same labels at every size. */
export const navigation: readonly Link[] = [
  { label: "Work experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------------------------------------
 * Hero and About
 * --------------------------------------------------------------------------------------------- */

export interface HeroContent {
  statement: string;
  /** The quiet facts: one line per affiliation; items within a line are joined with a dot. */
  facts: readonly (readonly string[])[];
  researchLink: Link;
  portraitAlt: string;
}

export const hero: HeroContent = {
  /*
   * No "Software engineer." here: the facts beside the photo already say it (he found it repetitive).
   * "&" (not "and") keeps the statement to three even lines at every width; screen readers say "and".
   */
  statement: `${keep("Data science,")} ${keep("AI &")} ${keep("machine learning")} enthusiast.`,
  facts: [
    ["Software Engineer, Qubit", "Dhaka, Bangladesh"],
    ["Research Assistant, Department of Civil Engineering, University of Information Technology & Sciences"],
  ],
  researchLink: { label: "Read the research", href: "#research" },
  portraitAlt: "Maksudur Rahman in graduation cap and gown, against a soft sage backdrop",
};

export interface AboutContent {
  lead: string;
  body: readonly string[];
}

export const about: AboutContent = {
  lead: "I studied Computer Science & Engineering at the University of Information Technology & Sciences (UITS) in Dhaka, with a major in machine learning.",
  body: [
    "My thesis applied deep learning to the early detection of melanoma, and I’ve published a paper at IEEE QPAIN 2025 on personalised food recommendations for diabetic patients.",
    `I now bring that background to my work at Qubit. I’m especially interested in data science, NLP and ${whole("production-ready")} machine learning.`,
  ],
};

/* ------------------------------------------------------------------------------------------------
 * Experience
 * --------------------------------------------------------------------------------------------- */

export type EngagementType = "Employment" | "Internship" | "Research";

export interface Role {
  /** Display period with an en dash, e.g. "Jan 2026 – Present". */
  period: string;
  title: string;
  organisation: string;
  location: string;
  type: EngagementType;
  details?: readonly string[];
  /** Shown as a single compact line: role and organisation inline. */
  compact?: boolean;
}

export interface RoleGroup {
  title: string;
  roles: readonly Role[];
}

export const experience: readonly RoleGroup[] = [
  {
    title: "Industry",
    roles: [
      {
        period: "Jan 2026 – Present",
        title: "Software Engineer",
        organisation: "Qubit",
        location: "Dhaka, Bangladesh",
        type: "Employment",
        details: ["Working across software development, quality assurance and AI automation."],
      },
      {
        period: "Jun 2026 – Sep 2026",
        title: "Machine Learning Intern",
        organisation: "FlyRank AI",
        location: "Chicago, IL, USA",
        type: "Internship",
        details: ["A remote internship focused on machine learning."],
      },
      {
        period: "Jul 2025 – Sep 2025",
        title: "Data Analyst Intern",
        organisation: "Softtech Solution",
        location: "Dhaka, Bangladesh",
        type: "Internship",
        details: [
          "Analysed data to generate insights for business decisions, and prepared and visualised data for predictive modelling.",
        ],
      },
    ],
  },
  {
    title: "Research",
    roles: [
      {
        period: "Nov 2026 – Present",
        title: "Research Assistant (contract)",
        organisation: "Department of Civil Engineering, UITS",
        location: "Dhaka, Bangladesh",
        type: "Research",
        compact: true,
      },
      {
        period: "2024 – 2025",
        title: "Research Assistant",
        organisation: "Department of CSE, UITS",
        location: "Dhaka, Bangladesh",
        type: "Research",
        details: [
          `Worked across the end-to-end AI/ML research process using SDLC practices${NB}— data gathering, cleaning and pre-processing, feature extraction, model training, hyperparameter optimisation, and documentation of experimental results.`,
          "Supervisor: Md. Moradul Siddique, Lecturer, Department of CSE, UITS.",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------------------------------------
 * Research
 * --------------------------------------------------------------------------------------------- */

export interface ResearchContent {
  interests: readonly string[];
}

export const research: ResearchContent = {
  interests: ["Machine Learning", "Deep Learning", "AI", "Data Science"],
};

/* ------------------------------------------------------------------------------------------------
 * Publication (verified via Crossref)
 * --------------------------------------------------------------------------------------------- */

export interface Author {
  name: string;
  /** Marks the client in the author list. */
  isSelf?: boolean;
}

export interface Publication {
  kind: string;
  venueShort: string;
  /** As he states it (his CV and his own confirmation, 14 Dec 2026). */
  authorship: string;
  /** Exact published title. */
  title: string;
  /** Opening words of the title kept on one line from 700px up (a typographic hint only). */
  titleLead: string;
  /** In published order. */
  authors: readonly Author[];
  conference: string;
  location: string;
  dates: string;
  year: number;
  publisher: string;
  pages: string;
  doi: string;
  /** IEEE style, copied by "Copy citation". */
  citation: string;
  account: {
    project: string;
    contribution: string;
    stack: string;
    result: string;
    resultSource: string;
  };
}

export const publication: Publication = {
  kind: "Conference paper",
  venueShort: "IEEE QPAIN 2025",
  authorship: "First author",
  title: "Machine Learning-Powered Personalized Food Recommendation System for Diabetic Patients",
  titleLead: "Machine Learning-Powered",
  authors: [
    { name: "Md Sadman Sayed Ratul" },
    { name: "Md Maksudur Rahman", isSelf: true },
    { name: "Md. Moradul Siddique" },
    { name: "Nusrat Jahan Anney" },
    { name: "Md Nasim Adnan" },
    { name: "Syed Md. Galib" },
  ],
  conference: "2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
  location: keep("Rangpur, Bangladesh"),
  dates: `${keep("31 Jul")} – ${keep("2 Aug 2025")}`,
  year: 2025,
  publisher: "IEEE",
  pages: "1–6",
  doi: "10.1109/QPAIN66474.2025.11171792",
  citation:
    "M. S. S. Ratul, M. M. Rahman, M. M. Siddique, N. J. Anney, M. N. Adnan, and S. M. Galib, \"Machine Learning-Powered Personalized Food Recommendation System for Diabetic Patients,\" in Proc. 2025 Int. Conf. Quantum Photonics, Artificial Intelligence, and Networking (QPAIN), Rangpur, Bangladesh, 2025, pp. 1–6, doi: 10.1109/QPAIN66474.2025.11171792.",
  account: {
    project:
      `Personalised food recommendation for diabetic patients: a similarity-based recommendation system built with Python and ${whole("scikit-learn")} that matches patients’ food preferences with their nutritional needs. Similarity is measured with FuzzyWuzzy and cosine similarity; decision tree, ${whole("k-NN")}, SVM, logistic regression, naive Bayes and ensemble classifiers were compared.`,
    contribution:
      "Designed the recommender; data pre-processing, feature engineering, model training and evaluation with standard classification metrics.",
    stack: "Python, scikit-learn, FuzzyWuzzy, cosine similarity",
    result: `Best model: Decision Tree (Bagging)${NB}— 82.5% accuracy, ${whole("F1-score")} 0.826, on 1,000 valid samples retained from 16,832 food samples.`,
    resultSource: "As reported in the paper’s abstract.",
  },
};

export const doiUrl = (doi: string): string => `https://doi.org/${doi}`;

/* ------------------------------------------------------------------------------------------------
 * Projects (problem-led; no repository or demo links until verified)
 * --------------------------------------------------------------------------------------------- */

export interface Project {
  /** Short name, shown in the metadata column. */
  name: string;
  tags: readonly string[];
  /** The problem, set as the headline. */
  problem: string;
  summary: RichText;
  /** The client's own part, in the deck's wording. */
  contribution?: string;
  stack?: string;
  /** Secondary entry with a smaller headline. */
  secondary?: boolean;
}

export const projects: readonly Project[] = [
  {
    name: "Food recommendation for diabetic patients",
    tags: ["Machine learning", "Healthcare", "2025"],
    problem: "Matching food preferences with nutritional needs",
    summary: [
      `A similarity-based recommendation system, published at IEEE QPAIN 2025${NB}— the full account is with `,
      { label: "the paper, above", href: "#publication" },
      ".",
    ],
  },
  {
    name: "Capstone project",
    tags: ["Deep learning", "Medical imaging", "Mobile", "2025/26"],
    /** The title exactly as in his CV. */
    problem: `An Early Detection of Melanoma Segmentation via ${whole("Pseudo-Annotations")} using Deep Learning`,
    summary: [
      "Developed CNN-based deep-learning models on dermatological image datasets for skin-lesion detection, and integrated the model into a mobile app for real-time screening. Recognised with the Best Capstone Project Poster Presentation award.",
    ],
    contribution:
      "Image pre-processing, architecture optimisation, performance analysis and the ethics of AI in medicine.",
    stack: "CNNs",
  },
  {
    name: "KNIHAA",
    tags: ["Web", "Association"],
    problem: "One website for a BUET hall’s events, members and reunions",
    /**
     * From his own message and his screenshot of the site (20 Dec 2026): "buet er ei hall er jonno website
     * ami banay disi". The pages named are the site's own menu. KNIHAA is not spelled out: the site doesn't.
     */
    summary: [
      `Developed the website of KNIHAA, the association of Kazi Nazrul Islam Hall, Bangladesh University of Engineering and Technology${NB}(BUET). It also has pages for donations, a photo gallery and publications, with registration and login.`,
    ],
    secondary: true,
  },
  {
    name: "Roads and Highways Department",
    tags: ["3D design", "Government"],
    /** The centre's full name, as the department gives it (he asked for "Training" to be in it, 20 Dec 2026). */
    problem: `3D design of laboratory equipment for the${NB}Road Research and Training Centre`,
    /** From his own message (19 Dec 2026). */
    summary: [`Created for the centre${NB}(RRTC) of Bangladesh’s Roads and Highways Department${NB}(RHD).`],
    secondary: true,
  },
  {
    name: "Laboratory Management System",
    tags: ["Software", "Higher education"],
    problem: "Managing a university department’s laboratory",
    /** From his own message (19 Dec 2026): built for UITS Civil Engineering; "full lab manage kora jay". */
    summary: [
      `Developed a laboratory management system for the Department of ${keep("Civil Engineering")}, University of Information Technology & Sciences, for managing the whole laboratory.`,
    ],
    secondary: true,
  },
  {
    name: `UITS Civil Engineering ${whole("e-library")}`,
    tags: ["Web", "Higher education"],
    problem: "A digital library for a university department",
    summary: [
      `Developed the full ${whole("e-library")} website for the Department of ${keep("Civil Engineering")}, University of Information Technology & Sciences.`,
    ],
    secondary: true,
  },
  {
    name: "Albana Engineering",
    tags: ["Web", "Real estate"],
    problem: "A complete website for a real-estate company",
    summary: ["Developed the full website for Albana Engineering, a real-estate company."],
    secondary: true,
  },
  {
    name: "ResQBD",
    tags: ["Web", "University project"],
    problem: "Transparent donation management for disaster relief in Bangladesh",
    summary: [
      "Developed as a university project: a web platform for raising funds for affected communities, with a visible record of what was collected and spent, and coordination between volunteers, affected people and law-enforcement agencies.",
    ],
    secondary: true,
  },
];

/* ------------------------------------------------------------------------------------------------
 * Skills, education, leadership, awards
 * --------------------------------------------------------------------------------------------- */

export interface SkillArea {
  area: string;
  items: readonly string[];
}

/** The client's seven categories. No percentages, no bars. */
export const skills: readonly SkillArea[] = [
  { area: "Programming", items: ["Python", "JavaScript", "SQL"] },
  {
    area: "Machine learning",
    items: [
      "Supervised learning",
      "feature engineering",
      "model training",
      "model evaluation",
      "hyperparameter optimisation",
      "similarity-based recommendation",
    ],
  },
  { area: "Deep learning", items: ["CNNs", "image pre-processing", "architecture optimisation"] },
  { area: "NLP", items: ["Text pre-processing", "sentiment analysis", "feature representation"] },
  { area: "Data analysis", items: ["pandas", "NumPy", "data cleaning", "visualisation", "Tableau"] },
  { area: "Frameworks & libraries", items: ["scikit-learn", "TensorFlow", "PyTorch", "Matplotlib", "FuzzyWuzzy"] },
  { area: "Development tools", items: ["Git", "GitHub", "Jira", "Jupyter Notebook", "Google Colab", "MySQL"] },
];

export interface Qualification {
  institution: string;
  qualification: string;
  /** Years of study for the degree; the passing year alone for the school certificates. */
  period: string;
  grade: { label: string; value: string };
  note?: string;
}

export const education: readonly Qualification[] = [
  {
    institution: "University of Information Technology & Sciences (UITS), Dhaka",
    qualification: "BSc in Computer Science & Engineering",
    period: "2022 – 2025",
    grade: { label: "CGPA", value: "3.28 / 4.00" },
    note: `Capstone: “An Early Detection of Melanoma Segmentation via ${whole("Pseudo-Annotations")} using Deep Learning”`,
  },
  {
    institution: "Dhaka City College",
    qualification: "Higher Secondary Certificate, Science",
    period: "2019",
    grade: { label: "GPA", value: "4.25 / 5.00" },
  },
  {
    institution: "Sarishabari RDM Model Pilot High School, Jamalpur",
    qualification: "Secondary School Certificate, Science",
    period: "2017",
    grade: { label: "GPA", value: "5.00 / 5.00" },
  },
];

export interface LeadershipRole {
  role: string;
  period: string;
  description: string;
}

export const leadership: readonly LeadershipRole[] = [
  {
    role: "General Secretary, IEEE UITS Student Branch",
    period: "2025 – 2026",
    description:
      "Mentored junior students in research methodology, paper reading and AI/ML experimentation; led workshops and grew membership.",
  },
  {
    role: "Senior Executive, Research Club, UITS",
    period: "2025 – 2026",
    description:
      `Guided juniors in research methods, academic papers and AI/ML projects; coordinated ${whole("skill-building")} events.`,
  },
  {
    role: "Volunteer, UITS Computer Club",
    period: "2022 – 2026",
    description: "Helped organise technical workshops and student technology events.",
  },
];

export interface Distinction {
  /** Date or context, shown as the row label. */
  term: string;
  detail: string;
}

export const awards: readonly Distinction[] = [
  {
    term: "Dec 2025",
    detail: `University Innovation Hub Program (UIHP)${NB}— selected and awarded pre-seed funding, ICT Ministry, Bangladesh`,
  },
  { term: "UITS", detail: "Best Capstone Project Poster Presentation" },
  {
    term: "Certifications",
    detail: `Associate Data Scientist in Python (DataCamp)${NB}· Python${NB}· ${keep("IEEE QPAIN 2025")}`,
  },
  { term: "Languages", detail: "Bengali (native), English (professional working proficiency)" },
];

/* ------------------------------------------------------------------------------------------------
 * My moments: his photos as one collage. The files in public/img/moments are made from the originals
 * by .tools/moments/make_moments.py, which also records their sizes in moments.json. In the collage a
 * frame may crop a photo; the larger view always shows it whole.
 * --------------------------------------------------------------------------------------------- */

export interface Moment {
  /** What the photo shows, read out by screen readers. */
  alt: string;
  /** A short line, shown over the photo on hover and below it in the larger view. */
  caption: string;
  /**
   * The point a frame keeps in view when it crops the photo, as CSS object-position ("50% 30%": the
   * middle, 30% of the way down). Set it when the middle would cut off faces or text.
   */
  focus?: string;
}

/** The photos, by their name in public/img/moments (the slug given to each in make_moments.py). */
export const moments: Readonly<Record<string, Moment>> = {
  "convocation-1": {
    alt: "Maksudur Rahman in his graduation gown and cap, in a hall full of graduates",
    caption: "At my convocation",
    focus: "50% 30%",
  },
  "convocation-2": {
    alt: "Maksudur Rahman and a fellow graduate in their gowns and caps in the convocation hall",
    caption: "With a fellow graduate at convocation",
    focus: "50% 30%",
  },
  "convocation-4": {
    alt: "Maksudur Rahman with three fellow graduates in their gowns and caps",
    caption: "With fellow graduates at convocation",
    focus: "50% 15%",
  },
  "qubit-welcome": {
    alt: "Qubit's welcome card, “Welcome to our Qubit Family”, with his photo, his name and the title Software Engineer",
    caption: "Welcomed to Qubit as a Software Engineer",
  },
  "ieee-general-secretary": {
    alt: "IEEE UITS Student Branch card introducing the 2025–2026 executive committee: Md Maksudur Rahman, General Secretary",
    caption: "General Secretary, IEEE UITS Student Branch",
  },
  "research-club-senior-executive": {
    alt: "UITS Computer Club card: Md Maksudur Rahman Sagor, Senior Executive, Research and Development",
    caption: "Senior Executive, Research and Development",
  },
  "thesis-poster": {
    alt: "Maksudur Rahman and two teammates in front of their poster, “An Early Detection of Melanoma Segmentation via Pseudo-Annotations using Deep Learning”",
    caption: "Presenting our thesis poster",
    focus: "50% 30%",
  },
  "prize-money": {
    alt: "Maksudur Rahman and his teammates in an office as the Dean hands over the prize money",
    caption: "Receiving our prize from the honourable Dean",
    focus: "50% 35%",
  },
  "winner-award": {
    alt: "Maksudur Rahman and his teammates receiving the winner's placard from senior teachers in front of the SISE banner",
    caption: "Receiving the winner’s award from our respected teachers",
    focus: "50% 30%",
  },
  "accelerating-bangladesh": {
    alt: "Maksudur Rahman with members of Team Amar Ukil and the project director, in front of a banner about an equal-opportunity job market in Bangladesh",
    caption: "Presenting Team Amar Ukil at Accelerating Bangladesh",
    focus: "15% 50%",
  },
  "iot-radar-project": {
    alt: "Maksudur Rahman and three teammates holding their radar device outside the Department of Computer Science and Engineering",
    caption: "Our IoT-based radar project",
  },
  "uihp-team-amar-ukil": {
    alt: "University Innovation Hub Program card for Team Amar Ukil, with the photos, names and roles of its five members; he is listed as Full Stack Web Developer",
    caption: "Selected for the University Innovation Hub Program",
  },
  "software-engineering-project": {
    alt: "Maksudur Rahman and three teammates beside the projected title slide, “Part Time Job Management”",
    caption: "Presenting our software engineering project",
    focus: "50% 40%",
  },
  "simulation-presentation": {
    alt: "Presenting the key objectives of a traffic-light simulation on a projected slide",
    caption: "Presenting a traffic-light simulation project",
    focus: "40% 50%",
  },
};

/** A photo in the collage, cropped to its frame around its focus point. */
export interface CollagePhoto {
  photo: string;
  /** Its width, in columns of the twelve across the collage, on a computer or tablet. */
  columns: number;
  /** On phones: its width in columns of six, and its frame's width ÷ height. */
  phone: { columns: number; ratio: number };
}

/**
 * Photos side by side that are never cropped, such as cards with text to their edges. They share
 * `columns`, each as wide as its own shape asks, and give their row its height. On phones they take a
 * line of their own.
 */
export interface CollageSet {
  photos: readonly string[];
  columns: number;
}

/**
 * A row of the collage. Its height gives a photo `columns` wide a frame `ratio` times as wide as it is
 * tall; every photo in the row has that height, so wider photos have wider frames. A row with a set
 * leaves out `height`: the set gives it.
 */
export interface CollageRow {
  height?: { columns: number; ratio: number };
  tiles: readonly (CollagePhoto | CollageSet)[];
}

/**
 * The collage, row by row, read left to right and top to bottom (the larger view steps through the
 * photos in this order). A row's columns add up to twelve. On phones its photos fill lines of six
 * columns; photos side by side there share their columns and frame, so they line up. The build stops
 * if a row does not add up.
 */
export const collage: readonly CollageRow[] = [
  {
    // Convocation first. The two portraits are shown whole; the four graduates are cropped around their faces.
    height: { columns: 3, ratio: 0.75 },
    tiles: [
      { photo: "convocation-1", columns: 3, phone: { columns: 3, ratio: 0.75 } },
      { photo: "convocation-2", columns: 3, phone: { columns: 3, ratio: 0.75 } },
      { photo: "convocation-4", columns: 6, phone: { columns: 6, ratio: 1.2 } },
    ],
  },
  {
    // The simulation presentation opens the second row, shown whole: the row takes its shape.
    height: { columns: 6, ratio: 2.41 },
    tiles: [
      { photo: "simulation-presentation", columns: 6, phone: { columns: 6, ratio: 2.41 } },
      { photo: "winner-award", columns: 6, phone: { columns: 6, ratio: 1.96 } },
    ],
  },
  {
    // The cards have text to their edges: shown whole.
    tiles: [
      { photos: ["qubit-welcome", "ieee-general-secretary", "research-club-senior-executive"], columns: 6 },
      { photo: "accelerating-bangladesh", columns: 3, phone: { columns: 3, ratio: 1.33 } },
      { photo: "iot-radar-project", columns: 3, phone: { columns: 3, ratio: 1.33 } },
    ],
  },
  {
    height: { columns: 3, ratio: 1.43 },
    tiles: [
      { photo: "thesis-poster", columns: 3, phone: { columns: 3, ratio: 1.43 } },
      { photo: "uihp-team-amar-ukil", columns: 3, phone: { columns: 3, ratio: 1.43 } },
      { photo: "prize-money", columns: 3, phone: { columns: 3, ratio: 1.33 } },
      { photo: "software-engineering-project", columns: 3, phone: { columns: 3, ratio: 1.33 } },
    ],
  },
];

/* ------------------------------------------------------------------------------------------------
 * Contact
 * --------------------------------------------------------------------------------------------- */

export const contact = {
  /** The research-collaboration note he asked for (19 Dec 2026), in the line under the title. */
  lede: "Open to research collaboration. Download my CV, or write to me directly.",
};
