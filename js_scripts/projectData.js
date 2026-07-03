// ============================================================
//  projectData.js — Your site content lives here.
//  This is the ONLY file you need to edit to update the site.
//
//  Uses ES Module export so script.js can import it cleanly.
//  The HTML <script> tag must have type="module" for this to work.
// ============================================================


// ── ABOUT SECTION ────────────────────────────────────────────
export const aboutData = {
  heading: "The \"Cicip → Paham\" Method",
  paragraphs: [
    "I specialize in creative technologies. My approach lets students taste the concept first, then develop genuine understanding through guided discovery.",
    "Currently a fresh graduate from Electrical Engineering, I bridge the gap between complex circuits and creative learning environments."
  ],
  skills: [
    "Basic Microcontroller programming (Arduino, ESP32)",
    "Storytelling",
    "Python",
    "Curriculum design & lesson planning"
  ],
  photo: {
  main: "./image_assets/pp.png",
  overlay: "",
  alt: "My photo"
}
};


// ── ABOUT TEXT SECTION (below gallery) ───────────────────────
export const aboutTextData = {
  heading: "A Bit More About Me",
  paragraphs: [
    "I curate learning experiences for youths. Open for online tutoring in maths and english. ",
    "Outside the lab, I explore free yummy knowledge. I believe the best way to understand something totaly new is to find a good mentor ( or some realy good self learning resources :> ).",
    "I'm also currently open to opportunities in physical computing facilitation, kids programming facilitation, and papercraft creation."
  ],
  stats: [
    { value: "3+",  label: "Projects Built"  },
    { value: "almost 2",    label: "Years Teaching"   },
    { value: "50+", label: "Students Reached" }
  ]
};


// ── PROJECTS ──────────────────────────────────────────────────
// To add a project: copy one object and paste it below the last one.
// To remove a project: delete its object.
// Order here = order shown on the page.
//
// Fields:
//   id          unique number, just increment it
//   title       project name shown on the card
//   description one or two sentences
//   images      nested object — webp (fast) and png (fallback)
//   techStack   array of tag strings
//   link        GitHub/demo URL — set to "" to hide the button

const projectData = [
  {
    id: 1,
    title:       "SCRATCH Video Effect",
    description: "A Python 3.8 GUI dashboard for monitoring microcontroller telemetry and real-time sensor feedback.",
    images: {
      webp: "../image_assets/sc1.webp",
      png:  "../image_assets/sc1.png"
    },
    techStack: ["Python", "Arduino", "Tkinter"],
    link: "https://github.com/user/project-one"
  },
  {
    id: 2,
    title:       "Python Tkinter Calculator",
    description: "Interactive learning guide for Arduino and ESP32 modules, built for classroom use.",
    images: {
      webp: "../image_assets/clc2.webp",
      png:  "../image_assets/clc2.png"
    },
    techStack: ["Node.js", "C++", "ESP32"],
    link: "://github.com/axiomjo/KN_python_calc"
  },
  {
    id: 3,
    title:       "Simple Vision-Based Robot GUI",
    description: "Desktop GUI app built with Python & Tkinter — a classroom demo for teaching programming basics.",
    images: {
      webp: "../image_assets/ta3.webp",
      png:  "../image_assets/ta3.png"
    },
    techStack: ["Python", "Tkinter"],
    link: ""
  },
  // ── ADD MORE PROJECTS BELOW ──
  // {
  //   id: 4,https
  //   title:       "Your Next Project",
  //   description: "What it does.",
  //   images: {
  //     webp: "./assets/projects/project4.webp",
  //     png:  "./assets/projects/project4.png"
  //   },
  //   techStack: ["Tag1", "Tag2"],
  //   link: "https://github.com/yourrepo"
  // },
];

export default projectData;