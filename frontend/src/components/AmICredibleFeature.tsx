import React, { useState, useEffect } from 'react';
import type { SpotlightFeatureData } from '../types';
import amicredibleDeviceImg from '../assets/amicredible-device.jpg';

interface SpotlightProps {
  data: SpotlightFeatureData;
}

export const AmICredibleFeature: React.FC<SpotlightProps> = ({ data }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Safely resolve image mockup URL
  const resolveImage = (imgUrl?: string) => {
    if (!imgUrl || imgUrl.startsWith('/src/')) {
      return amicredibleDeviceImg;
    }
    return imgUrl;
  };

  const featureImg = resolveImage(data?.imageMockup);

  const slides = [
    {
      id: 0,
      title: 'An AI-powered credibility checking platform',
      description:
        'that helps users verify claims, analyze sources, and make informed decisions with Quick Check, Deep Check, and Image Check features.',
      ctaText: 'Explore more →',
      image: featureImg,
    },
    {
      id: 1,
      title: 'Real-time Claim Verification & Source Analysis',
      description:
        'Instantly evaluate online content against trusted data points, detecting bias, misinformation, and unverified statements in seconds.',
      ctaText: 'Explore more →',
      image: featureImg,
    },
    {
      id: 2,
      title: 'Deep Check & Image Authenticity Detection',
      description:
        'Deep dive into complex investigative reports with multi-layered verification models, evidence mapping, and AI image authenticity analysis.',
      ctaText: 'Explore more →',
      image: featureImg,
    },
  ];

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];

  return (
    <section id="products" className="w-full bg-[#18a155] py-12 sm:py-16 px-4 font-sans text-white">
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Brand Logo Header (Top) + Slide Content (Bottom) */}
        <div className="lg:col-span-6 flex flex-col justify-between min-h-[400px] lg:min-h-[460px] py-2">
          {/* Top Brand Logo Header */}
          <div className="flex items-center gap-2.5 text-white">
            <svg className="w-8 h-8 sm:w-9 sm:h-9 text-white" viewBox="0 0 32 32" fill="none">
              <path
                d="M6 22C6 14.268 12.268 8 20 8C23.866 8 27.366 9.567 29.9 12.1"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="9" cy="22" r="2.5" fill="currentColor" />
            </svg>
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              AmICredible
            </span>
          </div>

          {/* Bottom Content Group: Title + Description + Explore Button */}
          <div className="space-y-4 pt-12 lg:pt-0">
            {/* Slide Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-white tracking-tight">
              {currentSlide.title}
            </h2>

            {/* Slide Description */}
            <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
              {currentSlide.description}
            </p>

            {/* Explore Button (Transparent Button with 15px Rounded Border) */}
            <div className="pt-2">
              <a
                href={data.ctaUrl || '#'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[15px] border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
              >
                <span>{currentSlide.ctaText}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Device Mockup Floating Card + Carousel Dots Overlay */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full aspect-[4/3] min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] rounded-[32px] overflow-hidden shadow-2xl bg-white border border-black/10 group">
            {/* Device Mockup Image */}
            <img
              src={currentSlide.image}
              alt="AmICredible Platform Mockup"
              className="w-full h-full object-cover block transition-all duration-500"
            />

            {/* Carousel Indicators Overlay (Bottom Left of Image per Figma) */}
            <div className="absolute bottom-6 left-6 flex items-center gap-2 z-20">
              {slides.map((_, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-8 h-2.5 bg-white rounded-full shadow-md'
                        : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/80 rounded-full'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
