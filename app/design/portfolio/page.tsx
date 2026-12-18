"use client";
import React, { useState } from "react";
import "./Portfolio.css";
import {
  designPortfolioData,
  DesignPortfolioMenuType,
} from "@/data/portfolioData";
import Image from "next/image";
import Link from "next/link";

// Create an array of filter buttons
const filterOptions: { label: string; value: DesignPortfolioMenuType }[] = [
  { label: "All", value: "All" },
  { label: "Ads", value: "ads" },
  { label: "Business Card", value: "business card" },
  { label: "Brand Kit", value: "brand kit" },
  { label: "Carousel", value: "carousel" },
  { label: "Flyer", value: "flyer" },
  { label: "Journal", value: "journal" },
  { label: "Label", value: "label" },
  { label: "Poster", value: "poster" },
  { label: "Thumbnail", value: "thumbnail" },
];

const Portfolio = () => {
  const [menuProducts, setMenuProducts] = useState(designPortfolioData);
  const [active, setActive] = useState("All");

  const filter = (framework: DesignPortfolioMenuType) => {
    setActive(framework);
    if (framework === "All") {
      setMenuProducts(designPortfolioData);
    } else {
      setMenuProducts(
        designPortfolioData.filter((portfolio) => portfolio.type === framework),
      );
    }
  };

  return (
    <div className="Portfolio-container ">
      <div className="contact-one flex gap-2 pb-2.5!">
        <p className="font-bold text-xl">Portfolio</p>
        <Image
          width={400}
          height={4}
          src="/Line 5.png"
          alt="Line"
          className=""
        />
      </div>

      <div className="portfolio-menu">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => filter(option.value)}
            className={` cursor-pointer ${active === option.value ? "active-menu" : ""}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="portfolio-list">
        {menuProducts.map((portfolio, index) => (
          <Link href={portfolio.link} className="portfolio" key={index}>
            <Image
              src={portfolio.img}
              alt={portfolio.name}
              height={200}
              width={400}
              className="w-full object-contain portfolio-img"
            />
            <div className="sm:p-3">
              <p>{portfolio.name}</p>
              <p>{portfolio.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
