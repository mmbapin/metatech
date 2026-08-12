import React from "react";
import type { PartnersData } from "../types";

interface PartnersProps {
  data: PartnersData;
}

export const Partners: React.FC<PartnersProps> = () => {
  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Compact Heading (lg:col-span-4) matching Web view */}
        <div className="lg:col-span-4">
          <h2 className="text-2xl sm:text-3xl lg:text-xl xl:text-xl font-bold tracking-tight text-white leading-tight lg:leading-snug">
            <span className="text-[#00FF75]">Trusted by</span> product
            <br />
            teams and enterprise
            <br />
            <span className="text-[#00FF75]">innovators.</span>
          </h2>
        </div>

        {/* Right Column: 4x2 Connected Border Grid (lg:col-span-8) */}
        <div className="lg:col-span-8">
          <div className="border border-white/20 bg-[#021810]/40 backdrop-blur-sm overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {/* Cell 1: databricks */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-r border-b border-white/20 text-white/90 hover:text-white transition-opacity">
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-white stroke-current"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-extrabold tracking-tight text-base sm:text-lg text-white">
                    databricks
                  </span>
                </div>
              </div>

              {/* Cell 2: Google Cloud */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-b lg:border-r border-white/20 text-white/90 hover:text-white transition-opacity">
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                  </svg>
                  <span className="font-semibold tracking-tight text-sm sm:text-base text-white">
                    Google Cloud
                  </span>
                </div>
              </div>

              {/* Cell 3: UiPath */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-r border-b border-white/20 text-white/90 hover:text-white transition-opacity">
                <div className="border-2 border-white px-2 py-0.5 font-black tracking-tighter text-sm sm:text-base text-white font-mono">
                  UiPath<span className="text-xs align-top font-normal">™</span>
                </div>
              </div>

              {/* Cell 4: alteryx */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-b lg:border-r-0 border-white/20 text-white/90 hover:text-white transition-opacity">
                <span className="font-light tracking-wider text-lg sm:text-xl text-white font-sans">
                  alteryx
                </span>
              </div>

              {/* Cell 5: alteryx */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-r border-b lg:border-b-0 border-white/20 text-white/90 hover:text-white transition-opacity">
                <span className="font-light tracking-wider text-lg sm:text-xl text-white font-sans">
                  alteryx
                </span>
              </div>

              {/* Cell 6: Figma */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-b lg:border-b-0 lg:border-r border-white/20 text-white/90 hover:text-white transition-opacity">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-6" viewBox="0 0 38 57" fill="none">
                    <path
                      d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 28.5 38H19V28.5Z"
                      fill="white"
                    />
                    <path
                      d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
                      fill="white"
                    />
                    <path
                      d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
                      fill="white"
                    />
                    <path
                      d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
                      fill="white"
                    />
                    <path
                      d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
                      fill="white"
                    />
                  </svg>
                  <span className="font-semibold text-base sm:text-lg text-white">
                    Figma
                  </span>
                </div>
              </div>

              {/* Cell 7: aws */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 border-r border-white/20 text-white/90 hover:text-white transition-opacity">
                <div className="flex flex-col items-center">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-white font-sans lowercase">
                    aws
                  </span>
                  <svg
                    className="w-9 h-2.5 sm:w-10 sm:h-3 text-white fill-current -mt-0.5"
                    viewBox="0 0 80 20"
                  >
                    <path
                      d="M5 5 Q 40 20 75 5 L 70 2 Q 40 15 10 2 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </div>

              {/* Cell 8: Google Cloud */}
              <div className="p-4 sm:p-5 flex items-center justify-center h-20 sm:h-24 text-white/90 hover:text-white transition-opacity">
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                  </svg>
                  <span className="font-semibold tracking-tight text-sm sm:text-base text-white">
                    Google Cloud
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
