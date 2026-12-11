import type { Metadata } from "next";
import "./layout.css";
import DesignHeader from "@/components/Header/DesignHeader";
import DesignSidebar from "@/components/Sidebar/DesignSidebar";
import Image from "next/image";

export const metadata: Metadata = {
  title: {
    default: "Juliet Ikegwuonu | Graphics Developer",
    template: "%s | Juliet Ikegwuonu",
  },
  description: "Graphics Designer with experience using Canva, Figma etc",
  keywords: [
    "Graphics Designer",
    "Designer",
    "Graphics",
    "Design Portfolio",
    "Juliet Ikegwuonu",
  ],
  authors: [{ name: "Juliet Ikegwuonu" }],
  creator: "Juliet Ikegwuonu",
  metadataBase: new URL("https://ikegwuonu.vercel.app/design"),

  openGraph: {
    title: "Juliet Ikegwuonu | Graphics Design",
    description:
      "Explore projects, experience, and skills of a Graphics Designer specializing in Canva and Figma.",
    url: "https://ikegwuonu.vercel.app/design",
    siteName: "Juliet Ikegwuonu Portfolio",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Juliet Ikegwuonu Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Juliet Ikegwuonu | Graphics Designer",
    description: "Graphics Designer building brand kits and identity.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};
const svgs = [
  { src: "icons8-canva-64.png", top: "10%", left: "5%" },
  { src: "icons8-adobe-photoshop-64.png", top: "3%", left: "80%" },
  { src: "icons8-adobe-photoshop-64.png", top: "65%", left: "80%" },
  { src: "icons8-sass.svg", top: "55%", left: "50%" },
  { src: "icons8-canva-64.png", top: "50%", left: "10%" },
  { src: "icons8-tailwind-css.svg", top: "75%", left: "30%" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={` pb-32! relative antialiased App max-xl:px-12! max-lg:px-10! max-sm:px-3!`}
    >
      {svgs.map((svg, index) => (
        <div
          key={index}
          className="absolute animate-float svg-img"
          style={{
            top: svg.top,
            left: svg.left,
            animationDelay: `${index * 0.4}s`,
          }}
        >
          <Image
            width={30}
            height={30}
            src={`/${svg.src}`}
            alt=""
            className="h-10 w-10!"
          />
        </div>
      ))}
      {/* <div className="animate-[float_3s_ease-in-out_infinite] svg-img"> */}

      {/* <motion.div
          className="svg-img"
          initial={{ y: -10 }}
          animate={{ y: 10 }}
          transition={{ ...transition, type: "tween" }}
        >
          <img src="./icons8-bootstrap.svg" alt="" />
        </motion.div> */}
      <DesignHeader />
      <div className="Body">
        <DesignSidebar />
        <div className="right-side max-sm:p-3!">{children}</div>
      </div>
    </div>
  );
}
