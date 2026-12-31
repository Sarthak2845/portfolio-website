import bakeopsIcon from "../images/bakeops-icon.webp";
import bakeopsHome from "../images/bakeops-home-dark.webp";
import bakeopsMoney from "../images/bakeops-money-dark.webp";
import roamio from "../images/roamio.webp";
import atlasify from "../images/atlasify.webp";
import atmosMonitor from "../images/atmos-monitor.webp";
import mindMetrics from "../images/mind-metrics.webp";
import stargazex from "../images/stargazex.webp";
import bloombuddy from "../images/bloombuddy.webp";

// Shown on its own above the grid.
export const featured = {
  name: "BakeOps",
  kind: "The order book, billing desk and delivery planner for home bakers",
  description:
    "Home bakers run their business from WhatsApp chats and a notebook. BakeOps puts orders, deliveries and payments in one Android app, and gives every customer a live tracking link. It started with one real user, a home baker.",
  features: [
    { title: "Today dashboard", detail: "Deliveries in time order, a combined prep list, and late orders." },
    { title: "Live order tracking", detail: "A link customers open in any browser, with no app or login." },
    { title: "Invoices and payments", detail: "Auto-numbered invoices, PDF receipts, and who still owes what." },
    { title: "Automated releases", detail: "Tested in CI, then shipped to phones over the air." },
  ],
  skills: ["React Native", "Expo", "TypeScript", "Express 5", "PostgreSQL", "Prisma", "Next.js"],
  icon: bakeopsIcon,
  screens: { front: bakeopsHome, back: bakeopsMoney },
  liveLink: "https://bakeops.sarthak-rana.me",
  demoLink: "https://bakeops.sarthak-rana.me/track/?demo=1",
  githubLink: "https://github.com/Sarthak2845/BakeOps",
};

const projects = [
  {
    name: "Roam IO",
    kind: "AI travel planner",
    description:
      "An AI agent that turns a destination and dates into a day-by-day trip plan. Built with LangChain and four custom tools that fetch real flights, hotels, attractions and weather, with saved travel preferences for each user.",
    skills: ["Next.js", "TypeScript", "LangChain", "Node.js", "Express 5", "MongoDB"],
    image: roamio,
    githubLink: "https://github.com/Sarthak2845/RoamIO",
  },
  {
    name: "StargazeX",
    kind: "Community-driven astronomy platform",
    description:
      "Full-stack platform for astronomy enthusiasts featuring telescope-sharing, solar flare forecasts, and events. Includes secure authentication, AI-powered solar flare prediction, and real-time alerts.",
    skills: ["React", "Tailwind CSS", "Node.js", "Express.js", "Firebase", "Framer Motion"],
    image: stargazex,
    githubLink: "https://github.com/Sarthak2845/StargazeX",
    liveLink: "https://stargazex.netlify.app/",
    liveLabel: "Visit site",
  },
  {
    name: "BloomBuddy",
    kind: "AI-powered plant care app",
    description:
      "A cross-platform mobile app for AI-driven plant identification, personalized care, and sustainable gardening, built with React Native (Expo Router), Firebase, and PlantNet API.",
    skills: ["React Native", "Expo", "TypeScript", "Firebase"],
    image: bloombuddy,
    githubLink: "https://github.com/Sarthak2845/BloomBuddy",
    liveLink:
      "https://expo.dev/accounts/avinash_shetty1/projects/BloomFrontend/builds/50f4da4c-4111-404e-8305-88dc98417d76",
    liveLabel: "View build",
  },
  {
    name: "Mind Metrics",
    kind: "Smart stress detection app",
    description:
      "Interactive web app that detects stress levels using questionnaire responses and HRV data from Google Fit API. Built with React and Tailwind, with planned smartwatch integration for real-time stress analysis.",
    skills: ["React", "Tailwind CSS", "Node.js", "Express.js", "OAuth"],
    image: mindMetrics,
    githubLink: "https://github.com/Sarthak2845/MindMetrics",
    liveLink: "https://mindmetricss.netlify.app/",
    liveLabel: "Visit site",
  },
  {
    name: "Atmos Monitor",
    kind: "Real-time weather tracker",
    description:
      "React-based weather app displaying live temperature, humidity, and conditions using OpenWeather API. Supports modular components, error handling, and responsive design with real-time updates.",
    skills: ["React", "JavaScript", "Tailwind CSS"],
    image: atmosMonitor,
    githubLink: "https://github.com/Sarthak2845/WeatherApp",
    liveLink: "https://atmosmonitor.netlify.app/",
    liveLabel: "Visit site",
  },
  {
    name: "Atlasify",
    kind: "Interactive country data app",
    description:
      "A dynamic web app that fetches and displays live country data using the REST Countries API. Features API integration, optimized state management, and smooth UI for exploring nations.",
    skills: ["React", "JavaScript", "Tailwind CSS", "Node.js"],
    image: atlasify,
    githubLink: "https://github.com/Sarthak2845/Atlasify-Country-API-App",
    liveLink: "https://atlasify.netlify.app/",
    liveLabel: "Visit site",
  },
];

export default projects;
