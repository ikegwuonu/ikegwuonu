export const portfolioData = [
  {
    name: "Kreatoors",
    link: "https://kreatoors.ai/",
    library: "Next.js",
    framework: "Next.js",
    img: "/kreatoorsai.png",
    text: "Corporate website for Kreatoors ",
  },
  {
    name: "Kreatoors Console",
    link: "https://dev-console.kreatoors.com/auth/login",
    library: "Node.js",
    framework: "Node.js",
    img: "/kreatoors.png",
    text: "An AI-powered content creation platform.",
  },
  {
    name: "SomaUI",
    link: "https://somaui.vercel.app",
    library: "Tools",
    framework: "Tools",
    img: "/Screenshot 2026-02-08 180955.png",
    text: "A npm package for UI components",
  },
  {
    name: "DeepDive",
    link: "https://deep-dive-chi.vercel.app/",
    library: "Tools",
    framework: "Tools",
    img: "/Screenshot 2026-02-08 181046.png",
    text: "Repository tree Visualizer",
  },
  {
    name: "Azany B2B Seller",
    link: "https://shopazany-b2b-fe.vercel.app/seller",
    library: "Next.js",
    framework: "Next.js",
    img: "/b2b-seller.png",
    text: "B2B for Azany Sellers",
  },
  {
    name: "Azany B2B Buyer",
    link: "https://shopazany-b2b-fe.vercel.app/buyer",
    library: "Next.js",
    framework: "Next.js",
    img: "/b2b-buyer.png",
    text: "B2B for Azany Buyers",
  },
  {
    name: "Velvety",
    link: "https://ikegwuonu.github.io/Velvety/",
    library: "scss",
    framework: "scss",
    img: "/Hero.png",
    text: "A landing page for a skincare brand",
  },
  {
    name: "GlowGenics",
    link: "https://ikegwuonu.github.io/GlowGenics/",
    library: "scss",
    framework: "scss",
    img: "/Hero (1).png",
    text: "A landing page for a cosmetics brand",
  },
  {
    name: "Daccord app",
    link: "https://ikegwuonu.github.io/daccord/",
    library: "css",
    framework: "react",
    img: "/Daccord.png",
    text: "Gamified dashboard for a music streaming app",
  },
  {
    name: "Portfolio website",
    link: "https://ikegwuonu.github.io/myportfolio/",
    library: "css",
    framework: "react",
    img: "/Landing Page.png",
    text: "My personal portfolio website",
  },
  {
    name: "Formax",
    link: "https://ikegwuonu.github.io/formax.html",
    library: "bootstrap",
    framework: "html",
    img: "/pin1.png",
    text: "A landing page for a SaaS product",
  },
  {
    name: "Digital Agency website",
    link: "https://ikegwuonu.github.io/rigamax.html",
    library: "bootstrap",
    framework: "html",
    img: "/pin2.png",
    text: "A landing page for a digital agency",
  },
  {
    name: "Impact",
    link: "https://ikegwuonu.github.io/impact.html",
    library: "bootstrap",
    framework: "html",
    img: "/pin3.png",
    text: "A landing page for a non-profit organization",
  },
];
export type DesignPortfolioMenuType =
  | "All"
  | "label"
  | "poster"
  | "journal"
  | "business card"
  | "ads"
  | "flyer"
  | "thumbnail"
  | "carousel"
  | "brand kit";
export interface DesignPortfolioDataI {
  name: string;
  link: string;
  app: "canva" | "photoshop" | "figma";
  type:
    | "label"
    | "poster"
    | "journal"
    | "business card"
    | "ads"
    | "flyer"
    | "thumbnail"
    | "carousel"
    | "brand kit";
  img: string;
  text: string;
}
export const designPortfolioData: DesignPortfolioDataI[] = [
  {
    name: "Face Serum",
    link: "https://canva.link/gwm2c84q0i8n9jz",
    app: "canva",
    type: "ads",
    img: "/Face Serum.png",
    text: "A flyer for a face serum brand",
  },
  {
    name: "Ebere Cham",
    link: "https://canva.link/cw79brjtb77o7fm",
    app: "canva",
    type: "poster",
    img: "/EBERE CHAM.png",
    text: "A poster for a skincare brand",
  },
  {
    name: "Wedding Invitation",
    link: "https://canva.link/tvu61q4pgwcvbzy",
    app: "canva",
    type: "poster",
    img: "/Wedding Invitation.png",
    text: "A wedding invitation for a couple",
  },
  {
    name: "Daily Grace",
    link: "https://canva.link/9wod7uh31ww54ba",
    app: "canva",
    type: "journal",
    img: "/My Journal.png",
    text: "A Journal for Christians",
  },
  {
    name: "Artistic Edge",
    link: "https://canva.link/qmyx7hqyqtihbnt",
    app: "canva",
    type: "business card",
    img: "/Artistic edge.png",
    text: "A business card for a creative agency",
  },
  {
    name: "Sterling Wealth Advisory",
    link: "https://canva.link/gwm2c84q0i8n9jz",
    app: "canva",
    type: "business card",
    img: "/STERLING.png",
    text: "A flyer for a wealth advisory brand",
  },

  {
    name: "Fresh Beet Juice",
    link: "https://canva.link/9iohohof4r1qpqg",
    app: "canva",
    type: "flyer",
    img: "/JUICE.png",
    text: "A label for a fresh juice brand",
  },
  {
    name: "Tea Tree Oil",
    link: "https://canva.link/8ur92tfcw2pvswy",
    app: "canva",
    type: "flyer",
    img: "/Tea Tree Oil.png",
    text: "A flyer for a tea tree oil brand",
  },
  {
    name: "SEO Youtube Thumbnail",
    link: "https://canva.link/x4gy1i1q09s99uk",
    app: "canva",
    type: "thumbnail",
    img: "/Youtube Thumbnail.png",
    text: "A thumbnail for a Youtube video on SEO",
  },
  {
    name: "Youtube Thumbnail",
    link: "https://canva.link/feo6bqriub18ox9",
    app: "canva",
    type: "thumbnail",
    img: "/1OK_Month Design Guide.png",
    text: "Thumbnail for a Youtube video on Leveling up in 1 month",
  },
  {
    name: "Brand Post",
    link: "https://canva.link/5emosht59969q9d",
    app: "canva",
    type: "carousel",
    img: "/Carousel Post.png",
    text: "A Carousel post for a brand",
  },
  {
    name: "HeadPhone",
    link: "https://canva.link/lej8jku4kkm8s8b",
    app: "canva",
    type: "ads",
    img: "/Headphone.png",
    text: "A flyer for a headphone brand",
  },
  {
    name: "Brand Kit",
    link: "https://canva.link/5emosht59969q9d",
    app: "canva",
    type: "brand kit",
    img: "/Elementor Kit.png",
    text: "A brand kit for a digital agency",
  },
  {
    name: "Ebere Cham Label",
    link: "https://canva.link/l4h4fnrocribfz4",
    app: "canva",
    type: "label",
    img: "/EBERE CHAM Label.png",
    text: "A label for a skincare brand",
  },
];
