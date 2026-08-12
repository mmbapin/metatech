import React, { useState, useEffect } from "react";
import { Play, X } from "lucide-react";
import type { HeroData } from "../types";
import heroNetworkImg from "../assets/hero-network.jpg";
import subtractImg from "../assets/Subtract-mask.png";
import metaTechVideoImg from "../assets/MetaTech-video.png";

interface HeroProps {
  data: HeroData;
}

export const Hero: React.FC<HeroProps> = ({ data }) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsVideoModalOpen(false);
      }
    };
    if (isVideoModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVideoModalOpen]);

  return (
    <section className="relative pt-35 pb-20 px-4 overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[500px] h-[500px] bg-[#00FF75]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[90rem] mx-auto relative z-10">
        {/* Top 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-23">
          {/* Left Column: 3-Line Title */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Building <span className="text-[#00FF75]">Intelligence</span>
              <br />
              <span className="text-[#00FF75]">To Power</span> Scalable
              <br />
              Innovation
            </h1>
          </div>

          {/* Right Column: Paragraph & Book for Demo Button */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-6 lg:pb-2">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
              {data.description}
            </p>
            <button className="px-7 py-3 bg-[#00FF75] hover:bg-[#00e66a] text-[#021B12] font-bold rounded-2xl text-sm sm:text-base shadow-[0_0_25px_rgba(0,255,117,0.4)] hover:shadow-[0_0_35px_rgba(0,255,117,0.7)] hover:-translate-y-0.5 transition-all cursor-pointer">
              {data.ctaText || "Book for Demo"}
            </button>
          </div>
        </div>

        {/* Media / Video Banner Container with Top Notch & Play Button */}
        <div className="relative max-w-[90rem] mx-auto pt-30">
          {/* Concentric Play Button Sitting inside Top Notch Cutout matching Figma */}
          <div className="absolute top-30 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              onClick={() => setIsVideoModalOpen(true)}
              aria-label="Play Overview Video"
              className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-[#032B1D] p-2 sm:p-3 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,117,0.6)] group cursor-pointer border border-[#00FF75]/40 hover:scale-105 transition-transform"
            >
              {/* Outer Dark Ring */}
              <div className="w-full h-full rounded-full bg-[#06422D] p-2 sm:p-2.5 flex items-center justify-center border border-[#00FF75]/30">
                {/* Middle Emerald Ring */}
                <div className="w-full h-full rounded-full bg-[#00A859] p-1.5 sm:p-2 flex items-center justify-center">
                  {/* Inner Neon Green Core */}
                  <div className="w-full h-full rounded-full bg-[#00FF75] flex items-center justify-center text-[#021B12] shadow-[0_0_30px_rgba(0,255,117,1)]">
                    <Play className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 fill-[#021B12] text-[#021B12] ml-1" />
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Main Video Banner Card - Masked with Subtract.png from Figma */}
          <div
            className="relative overflow-hidden group shadow-2xl"
            style={{
              WebkitMaskImage: `url(${subtractImg})`,
              maskImage: `url(${subtractImg})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
            }}
          >
            {/* Team Backdrop Image - Natural full colors matching Figma */}
            <div className="relative h-[340px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden">
              <img
                src={heroNetworkImg}
                alt="METATECH Innovation Team"
                className="w-full h-full object-cover block"
              />
            </div>

            {/* METATECH Bottom Watermark Graphic Overlay matching Figma */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[85%] max-w-[900px] pointer-events-none select-none z-10 px-4 flex justify-center">
              <img
                src={metaTechVideoImg}
                alt="METATECH"
                className="w-full h-auto object-contain mx-auto opacity-75 drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Interactive Video Popup Modal */}
        {isVideoModalOpen && (
          <div
            onClick={() => setIsVideoModalOpen(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 z-50 animate-in fade-in duration-250"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#041d15] border border-[#00FF75]/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,255,117,0.25)] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#021b12] border-b border-[#00FF75]/20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#00FF75] animate-ping" />
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                    METATECH Overview & Innovation Showcase
                  </h3>
                </div>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-[#00FF75] hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                  aria-label="Close Video Modal"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Video Player Container */}
              <div className="relative aspect-video w-full bg-black flex items-center justify-center">
                {/* <video
                  autoPlay
                  controls
                  className="w-full h-full object-contain"
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                >
                  Your browser does not support HTML5 video playback.
                </video> */}
                <iframe
                  className="w-full h-full border-0"
                  src="https://www.youtube.com/embed/R3GfuzLMPkA?autoplay=1&rel=0"
                  title="METATECH Video Overview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Modal Footer Bar */}
              <div className="p-4 px-6 bg-[#021b12] border-t border-[#00FF75]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gray-300">
                <p>
                  Explore how METATECH powers scalable digital transformation.
                </p>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="px-5 py-2 bg-[#00FF75] text-[#021B12] font-bold rounded-xl hover:bg-[#00e66a] transition-all cursor-pointer"
                >
                  Done Watching
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
