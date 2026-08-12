import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronRight, ChevronDown, Brain, Code2, Users, ShieldCheck, Sparkles } from "lucide-react";
import styled from "styled-components";

const FloatingNavContainer = styled.header`
  position: sticky;
  top: 1.25rem;
  z-index: 50;
  width: 100%;
  max-width: 90rem;
  margin: 0 auto;
  padding: 0 1rem;
`;

interface NavPillProps {
  $scrolled: boolean;
}

const NavPill = styled.nav<NavPillProps>`
  background: ${(props) =>
    props.$scrolled ? "rgba(2, 27, 18, 0.88)" : "rgba(255, 255, 255, 0.25)"};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid
    ${(props) =>
      props.$scrolled
        ? "rgba(0, 255, 117, 0.25)"
        : "rgba(255, 255, 255, 0.1)"};
  border-radius: 20px;
  padding: 0.4rem 0.5rem 0.4rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: ${(props) =>
    props.$scrolled
      ? "0 20px 50px rgba(0, 0, 0, 0.6)"
      : "0 20px 40px rgba(0, 0, 0, 0.4)"};
  transition: all 0.35s ease-in-out;
`;

const BookMeetingButton = styled.button`
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
  font-weight: 500;
  font-size: 0.875rem;
  padding: 0.7rem 1.5rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.25s ease-in-out;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.32);
    border-color: rgba(255, 255, 255, 0.25);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.15);
  }
`;

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 250);
  };

  return (
    <FloatingNavContainer className="relative">
      <NavPill $scrolled={isScrolled}>
        {/* Brand Logo - METATECH */}
        <a href="/" className="flex items-center group">
          <span className="text-xl sm:text-2xl font-black tracking-tight flex items-center">
            <span className="text-[#00FF75]">META</span>
            <span className="text-white">TECH</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-10 text-xs sm:text-sm font-medium text-gray-200">
          {/* Solutions Nav Link with Hover Trigger for Mega Menu */}
          <div
            className="relative py-2"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href="#solutions"
              className="hover:text-[#00FF75] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Solutions</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  isMegaMenuOpen ? "rotate-180 text-[#00FF75]" : "text-gray-300"
                }`}
              />
            </a>
          </div>

          <a
            href="#showcase"
            className="hover:text-[#00FF75] transition-colors"
          >
            Showcase
          </a>
          <a href="#contact" className="hover:text-[#00FF75] transition-colors">
            Contact
          </a>
        </div>

        {/* Right CTA Button - Book a meeting */}
        <div className="hidden md:block">
          <BookMeetingButton>Book a meeting</BookMeetingButton>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center pr-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-gray-200 hover:text-[#00FF75] focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </NavPill>

      {/* Modern Mega Menu Overlay on Hovering 'Solutions' */}
      {isMegaMenuOpen && (
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="absolute top-full left-4 right-4 mt-3 p-6 sm:p-8 bg-[#031c13]/95 backdrop-blur-2xl border border-[#00FF75]/30 rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.85)] text-white z-50 transition-all duration-300 animate-in fade-in slide-in-from-top-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Column 1: Core AI & Software Solutions */}
            <div className="md:col-span-5 space-y-4">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#00FF75]">
                Engineering Capabilities
              </div>
              <div className="space-y-2">
                <a
                  href="#solutions"
                  onClick={() => setIsMegaMenuOpen(false)}
                  className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00FF75]/10 flex items-center justify-center text-[#00FF75] border border-[#00FF75]/20 group-hover:scale-105 transition-transform shrink-0">
                    <Brain size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white group-hover:text-[#00FF75] transition-colors flex items-center gap-2">
                      Data + AI Innovation
                      <span className="text-[10px] bg-[#00FF75]/20 text-[#00FF75] px-2 py-0.2 rounded-full font-semibold">Core</span>
                    </div>
                    <p className="text-xs text-gray-300 font-normal leading-relaxed mt-0.5">
                      Applied AI, predictive analytics models & enterprise LLM workflows.
                    </p>
                  </div>
                </a>

                <a
                  href="#solutions"
                  onClick={() => setIsMegaMenuOpen(false)}
                  className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00FF75]/10 flex items-center justify-center text-[#00FF75] border border-[#00FF75]/20 group-hover:scale-105 transition-transform shrink-0">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white group-hover:text-[#00FF75] transition-colors">
                      Custom Software Engineering
                    </div>
                    <p className="text-xs text-gray-300 font-normal leading-relaxed mt-0.5">
                      Cloud-native architecture, microservices & scalable platforms.
                    </p>
                  </div>
                </a>

                <a
                  href="#solutions"
                  onClick={() => setIsMegaMenuOpen(false)}
                  className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00FF75]/10 flex items-center justify-center text-[#00FF75] border border-[#00FF75]/20 group-hover:scale-105 transition-transform shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white group-hover:text-[#00FF75] transition-colors">
                      Tech Staff Augmentation
                    </div>
                    <p className="text-xs text-gray-300 font-normal leading-relaxed mt-0.5">
                      Dedicated senior developer pods integrated seamlessly into your sprint.
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Column 2: Flagship Product - AmICredible */}
            <div className="md:col-span-4 space-y-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#00FF75]">
                Flagship Product
              </div>
              <a
                href="#products"
                onClick={() => setIsMegaMenuOpen(false)}
                className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#00FF75]/40 transition-all block"
              >
                <div className="w-10 h-10 rounded-xl bg-[#18a155] flex items-center justify-center text-white border border-white/20 group-hover:scale-105 transition-transform shrink-0">
                  <ShieldCheck size={22} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white group-hover:text-[#00FF75] transition-colors flex items-center gap-1.5">
                    AmICredible Platform
                    <span className="text-[10px] bg-[#00FF75] text-[#021B12] px-2 py-0.2 rounded-full font-bold">New</span>
                  </div>
                  <p className="text-xs text-gray-300 font-normal leading-relaxed mt-1">
                    AI-powered credibility checking platform verifying claims, sources, and image authenticity.
                  </p>
                </div>
              </a>

              <div className="p-3.5 bg-[#00FF75]/5 rounded-2xl border border-[#00FF75]/20 space-y-1.5">
                <div className="text-xs font-bold text-[#00FF75] flex items-center gap-1.5">
                  <Sparkles size={14} />
                  Quick Check & Deep Check
                </div>
                <p className="text-[11px] text-gray-300 font-normal leading-relaxed">
                  Multi-layered verification models and AI image authenticity analysis for enterprise decision making.
                </p>
              </div>
            </div>

            {/* Column 3: Action Card */}
            <div className="md:col-span-3 bg-gradient-to-br from-[#063323] to-[#01170f] p-5 sm:p-6 rounded-2xl border border-[#00FF75]/30 flex flex-col justify-between shadow-lg">
              <div className="space-y-3">
                <div className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#00FF75]/20 text-[#00FF75] uppercase tracking-wider">
                  Architecture Review
                </div>
                <h4 className="text-base font-extrabold text-white leading-snug">
                  Build Your Next AI Solution
                </h4>
                <p className="text-xs text-gray-300 font-normal leading-relaxed">
                  Book a 1-on-1 technical discovery session with our principal AI engineers.
                </p>
              </div>
              <div className="pt-5">
                <button className="w-full py-2.5 px-4 bg-[#00FF75] hover:bg-[#00e66a] text-[#021B12] font-bold text-xs sm:text-sm rounded-xl shadow-[0_0_20px_rgba(0,255,117,0.35)] transition-all cursor-pointer">
                  Book a meeting →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-[#1d332a]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-6 shadow-2xl space-y-4 animate-in slide-in-from-top duration-300">
          <a
            href="#solutions"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-200 hover:text-[#00FF75] font-medium py-2 flex items-center justify-between border-b border-white/10"
          >
            <span>Solutions</span>
            <ChevronRight size={18} className="text-[#00FF75]" />
          </a>
          <a
            href="#showcase"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-200 hover:text-[#00FF75] font-medium py-2 flex items-center justify-between border-b border-white/10"
          >
            <span>Showcase</span>
            <ChevronRight size={18} className="text-[#00FF75]" />
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-200 hover:text-[#00FF75] font-medium py-2 flex items-center justify-between border-b border-white/10"
          >
            <span>Contact</span>
            <ChevronRight size={18} className="text-[#00FF75]" />
          </a>
          <div className="pt-2">
            <BookMeetingButton className="w-full py-3 text-center text-sm font-semibold">
              Book a meeting
            </BookMeetingButton>
          </div>
        </div>
      )}
    </FloatingNavContainer>
  );
};
