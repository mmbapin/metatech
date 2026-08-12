import React from 'react';
import type { FooterData } from '../types';
import metaTechImg from '../assets/MetaTech.png';
import footerShedImg from '../assets/footer-shed.png';

interface FooterProps {
  data: FooterData;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-[#050907] text-white font-sans pt-10 pb-4 relative overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 relative z-10">
        {/* Mobile Layout (< md) */}
        <div className="flex md:hidden flex-col items-start space-y-4 pb-8 text-sm sm:text-base font-medium text-slate-200">
          {/* Legal Links */}
          <div className="flex flex-col items-start space-y-3">
            <a href="/terms" className="text-white hover:text-[#00FF75] transition-colors">
              Terms of Use
            </a>
            <a href="/privacy" className="text-white hover:text-[#00FF75] transition-colors">
              Privacy Policy
            </a>
          </div>

          {/* Divider Line 1 */}
          <div className="w-8 border-t border-slate-600/80 my-2" />

          {/* Social Links (Matching Figma Mobile Order: Linkedin, Youtube, Instagram, Facebook) */}
          <div className="flex flex-col items-start space-y-3">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Linkedin
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Youtube
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Facebook
            </a>
          </div>

          {/* Divider Line 2 */}
          <div className="w-8 border-t border-slate-600/80 my-2" />

          {/* Mobile Copyright */}
          <div className="pt-1 text-xs sm:text-sm text-slate-300">
            @2022-2026 <span className="text-[#00FF75] font-bold">MetaTech LLC</span> // All Rights Reserved
          </div>
        </div>

        {/* Desktop Layout (>= md) */}
        <div className="hidden md:flex flex-row items-center justify-between gap-4 pb-8 text-xs sm:text-sm font-normal text-slate-300">
          {/* Left Copyright */}
          <div>
            @2022-2026 <span className="text-[#00FF75] font-bold">MetaTech LLC</span> // All Rights Reserved
          </div>

          {/* Middle Links */}
          <div className="flex items-center gap-6">
            <a href="/terms" className="text-white hover:text-[#00FF75] transition-colors">
              Terms of Use
            </a>
            <a href="/privacy" className="text-white hover:text-[#00FF75] transition-colors">
              Privacy Policy
            </a>
          </div>

          {/* Right Social Links */}
          <div className="flex items-center gap-6">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Facebook
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Linkedin
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Instagram
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#00FF75] transition-colors">
              Youtube
            </a>
          </div>
        </div>

        {/* Bottom METATECH Image Asset with Bottom Black Shed Overlay */}
        <div className="w-full pt-4 relative overflow-hidden">
          <img
            src={metaTechImg}
            alt="METATECH Footer Logo"
            className="w-full h-auto object-contain block relative z-10"
          />

          {/* Bottom Black Shed Image Overlay */}
          <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none z-20">
            <img
              src={footerShedImg}
              alt=""
              className="w-full h-auto object-cover mix-blend-multiply opacity-95 block"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
