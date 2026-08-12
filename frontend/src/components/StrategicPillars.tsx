import React, { useState } from "react";
import type { StrategicPillarsData } from "../types";

interface StrategicPillarsProps {
  data: StrategicPillarsData;
}

export const StrategicPillars: React.FC<StrategicPillarsProps> = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  const pillars = [
    {
      id: "01",
      number: "01",
      tabLabel: "Data + AI",
      title: "Data + AI Settings Innovation",
      description:
        "Our Data and AI services combine engineering, analytics, and applied AI to help organizations understand data, predict outcomes, and automate decisions. From trusted analytics to production grade AI systems, we deliver intelligence that works in the real world.",
      ctaText: "Book a consultation",
      cards: [
        {
          title: "Data Integrity First",
          hoverDescription:
            "AI outputs are only as reliable as the data feeding them. We design, validate, and strengthen your data foundation from the ground up. Garbage in, garbage out is not a risk we take with your business.",
        },
        {
          title: "Workflows Before Automation",
          hoverDescription:
            "Before we build anything, we map your business workflows end to end by surveying the ambiguity. We understand the decisions being made, the people making them, and the systems involved. That clarity determines how and where automation creates real leverage, not just activity.",
        },
        {
          title: "Governance With Same Standard",
          hoverDescription:
            "We implement data governance frameworks that carry the same accountability as human oversight. Your agents operate within defined boundaries. Auditability, control, and compliance are built in, not added on.",
        },
      ],
    },
    {
      id: "02",
      number: "02",
      tabLabel: "Custom Software",
      title: "Custom Software Engineering & Architecture",
      description:
        "End-to-end custom software solutions built for enterprise scale, high availability, modern cloud-native architectures, resilient infrastructure, and robust application security.",
      ctaText: "Book a consultation",
      cards: [
        {
          title: "Modern Cloud Architecture",
          hoverDescription:
            "We architect resilient, cloud-native applications designed to scale effortlessly, optimize infrastructure costs, and deliver peak reliability for enterprise workloads.",
        },
        {
          title: "Scalable Microservices",
          hoverDescription:
            "Decoupled, modular microservice systems built with robust API contracts, automated CI/CD pipelines, and high performance throughput.",
        },
        {
          title: "Production-Grade Security",
          hoverDescription:
            "Bank-grade encryption, zero-trust architecture, and continuous compliance protocols integrated into every layer of your application ecosystem.",
        },
      ],
    },
    {
      id: "03",
      number: "03",
      tabLabel: "Tech Staffing",
      title: "Elite Tech Staff Augmentation & Dedicated Teams",
      description:
        "Scale your engineering capabilities rapidly with vetted senior developers, cloud architects, data engineers, and AI specialists seamlessly integrated into your team.",
      ctaText: "Book a consultation",
      cards: [
        {
          title: "Vetted Senior Talent",
          hoverDescription:
            "Access top 1% software engineers, cloud architects, and data scientists pre-vetted for technical mastery, code quality, and communication.",
        },
        {
          title: "Seamless Team Integration",
          hoverDescription:
            "Our senior engineers integrate directly into your existing agile workflows, sprint cycles, and toolchains within days.",
        },
        {
          title: "Accelerated Time to Market",
          hoverDescription:
            "Eliminate hiring bottlenecks and accelerate feature releases with dedicated high-velocity engineering pods ready to deliver.",
        },
      ],
    },
  ];

  const currentPillar = pillars[activeTab];

  return (
    <section className="bg-white text-slate-900 font-sans">
      {/* Top Header Section (White Background) */}
      <div className="py-12 sm:py-16 px-4 max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Tag */}
          <div className="lg:col-span-3">
            <span className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-900 uppercase">
              We Are / &gt;
            </span>
          </div>

          {/* Right Fluid Heading */}
          <div className="lg:col-span-9">
            <h2 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
              Engineering business solutions through three strategic pillars{" "}
              <span className="font-normal text-slate-600">
                AI powered delivery combining intelligent software engineering,
                data driven insight, and elite talent to accelerate scale,
                quality, and competitive advantage.
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Main Pillars Container (Light Gray Background) */}
      <div className="bg-[#EBF0F3] py-12 sm:py-16 px-4 border-b border-slate-200/50">
        <div className="max-w-[90rem] mx-auto space-y-8 lg:space-y-12">
          {/* 2-Column Grid Layout: Left Number 01 | Right Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Giant Number 01 / 02 / 03 Left-Aligned (Sticky till Card Section) */}
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <span className="text-8xl sm:text-9xl font-black tracking-tighter text-black block leading-none select-none">
                  {currentPillar.number}
                </span>
              </div>
            </div>

            {/* Right Column: Tab Switcher Bar at Top + Content */}
            <div className="lg:col-span-9 space-y-8">
              {/* Tab Switcher Bar (Sticky Navigation) */}
              <div className="sticky top-20 sm:top-28 z-40 py-2 -mx-2 px-2 bg-[#EBF0F3]/95 backdrop-blur-md rounded-2xl transition-all">
                <div className="inline-flex items-center bg-white p-1 rounded-2xl shadow-sm border border-slate-200/80 gap-1 sm:gap-2">
                  {pillars.map((pillar, idx) => {
                    const isActive = activeTab === idx;
                    return (
                      <button
                        key={pillar.id}
                        onClick={() => {
                          setActiveTab(idx);
                          setHoveredCardIndex(null);
                        }}
                        className={`px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#121915] text-[#00FF75] shadow-sm"
                            : "bg-transparent text-slate-900 hover:text-black hover:bg-slate-100"
                        }`}
                      >
                        {pillar.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title, Paragraph, and Book Button */}
              <div className="space-y-4 pt-2">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {currentPillar.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl font-normal">
                  {currentPillar.description}
                </p>
                <div className="pt-2">
                  <button className="px-6 py-3 bg-[#121915] hover:bg-black text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm cursor-pointer">
                    {currentPillar.ctaText}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Interactive Feature Cards (Spans Full Container Width) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-4">
            {currentPillar.cards.map((card, index) => {
              const isHovered = hoveredCardIndex === index;
              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredCardIndex(index)}
                  onMouseLeave={() => setHoveredCardIndex(null)}
                  style={{
                    backgroundColor: isHovered ? "#021B12" : "#ffffff",
                  }}
                  className={`rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between cursor-pointer min-h-[300px] sm:min-h-[360px] ${
                    isHovered
                      ? "text-left border-2 border-[#00FF75] shadow-[0_0_30px_rgba(0,255,117,0.3)] scale-[1.02]"
                      : "text-center border border-slate-200/60 shadow-sm items-center justify-center"
                  }`}
                >
                  {isHovered ? (
                    <div className="flex flex-col h-full justify-between animate-in fade-in duration-200">
                      <h4 className="text-xl sm:text-2xl font-extrabold text-[#00FF75] leading-snug mb-4">
                        {card.title}
                      </h4>
                      <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-normal mt-auto">
                        {card.hoverDescription}
                      </p>
                    </div>
                  ) : (
                    <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                      {card.title}
                    </h4>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
