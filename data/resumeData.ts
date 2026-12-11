export const experience = [
  {
    company: "Kreatoors",
    role: "Software Developer",
    points: [
      "Delivered end-to-end features across frontend and backend",
      "Enabled localisation and multilingual support",
      "Improved UI performance and load time using static rendering and optimized API fetching",
      "Integrated LinkedIn API to automate post creation, management, and analytics",
      "Built reusable UI components and utilities to improve development speed and maintainability",
      "Developed responsive web applications using Next.js, React, and JavaScript",
      "Collaborated with cross-functional teams, increasing user engagement by 20%",
    ],
  },
  {
    company: "Azany",
    role: "Frontend Developer",
    points: [
      "Translated complex Figma designs into responsive, pixel-perfect pages using React and Next.js",
      "Integrated REST APIs using Postman, React Query, and Zustand for efficient data fetching and state management",
      {
        title: "Developed core features for a B2B e-commerce platform:",
        subPoints: [
          "Buyer flow: bulk ordering, bargaining system, and seamless checkout",
          "Seller flow: product listings, subscriptions, withdrawals, bank verification, shipping info, and shareable links",
          "Implemented secure payment systems and integrated Rizz UI and Headless UI",
          "Built dashboards using Recharts and integrated react-phone-input and PDF tools",
        ],
      },
      "Collaborated on DevOps tasks including GitHub version control and CI/CD workflows",
      "Focused on performance, UX, and mobile responsiveness",
    ],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    points: [
      "Developed and deployed user-friendly React applications",
      "Integrated third-party APIs to enhance functionality",
      "Optimized website performance, reducing page load times and improving UX",
    ],
  },
];
type ExperienceT = {
  company: string;
  role: string;
  points: (
    | string
    | {
        title: string;
        subPoints: string[];
      }
  )[];
}[];

export const designExperience: ExperienceT = [
  {
    company: "Freelance",
    role: "Graphics Designer",
    points: [
      "Created visually appealing designs for web and print media",
      "Developed branding materials including logos, business cards, and social media graphics",
      "Collaborated with clients to understand their design needs and deliver high-quality solutions",
      "Utilized Adobe Creative Suite and other design tools to produce professional designs",
      "Implemented design best practices to ensure consistency and brand alignment across all projects",
    ],
  },
];
