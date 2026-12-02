// Everything about you that appears across the site.
// Leave a link as "" to hide its button until you have it.

export const profile = {
  name: "Aaron Shasankar Bishwakarma",
  shortName: "Aaron",
  role: "Full-stack developer",
  location: "Nepal",
  timezone: "UTC+5:45",
  availableForWork: true,

  // Hero: the big two-line headline, then the short line under it.
  headline: ["Turning ideas", "into impact."],
  tagline: "Turning ideas into impactful digital experiences.",
  heroIntro:
    "Full-stack developer building scalable, user-friendly web and mobile apps that people enjoy using.",

  bio: [
    "I’m passionate about building scalable, user-friendly web and mobile applications. I enjoy turning complex problems into practical solutions using modern technologies, and I keep exploring new tools and ideas.",
    "My goal is to create impactful digital products that make a difference.",
  ],

  email: "aaronshasankar@gmail.com",
  links: {
    github: "https://github.com/AaronShashankar",
    linkedin: "", // TODO: add your LinkedIn URL
    instagram: "https://instagram.com/aaron_shasankar",
    resume: "", // TODO: put resume.pdf in /public and set this to "/resume.pdf"
  },

  photos: {
    hero: { src: "/images/aaron-cutout.png", alt: "Portrait of Aaron Shasankar Bishwakarma" },
    about: {
      src: "/images/aaron-durbar-square.webp",
      alt: "Aaron in front of the Kal Bhairav statue, Kathmandu Durbar Square",
      caption: "Kathmandu Durbar Square · Nepal",
    },
  },
} as const;
