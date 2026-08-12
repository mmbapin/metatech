import React from 'react';
import type { TechSpectrumData } from '../types';

interface TechSpectrumProps {
  data: TechSpectrumData;
}

interface TechCardItem {
  name: string;
  category: string;
  logoSvg: React.ReactNode;
}

export const TechSpectrum: React.FC<TechSpectrumProps> = () => {
  // Row 1: React, Next.js, Tailwind CSS, TypeScript, Angular, Vue.js
  const row1: TechCardItem[] = [
    {
      name: 'React',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7 text-[#61DAFB] animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" fill="#61DAFB" />
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </svg>
          <span className="font-extrabold text-xl text-[#00D8FF] tracking-tight">React</span>
        </div>
      ),
    },
    {
      name: 'NEXT.js',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-1 font-black text-2xl text-black tracking-tighter">
          <span>N</span>
          <span className="text-xl font-bold font-mono">E</span>
          <span className="text-xl font-bold font-mono">X</span>
          <span className="text-xl font-bold font-mono">T</span>
          <span className="text-xs font-normal text-slate-700 ml-0.5">.JS</span>
        </div>
      ),
    },
    {
      name: 'tailwindcss',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
          </svg>
          <span className="font-extrabold text-lg text-slate-900 tracking-tight">tailwindcss</span>
        </div>
      ),
    },
    {
      name: 'TypeScript',
      category: 'LANGUAGE',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#3178C6] text-white rounded font-bold text-xs flex items-center justify-center tracking-tighter">
            TS
          </div>
          <span className="font-extrabold text-lg text-[#3178C6] tracking-tight">TypeScript</span>
        </div>
      ),
    },
    {
      name: 'ANGULAR',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#DD0031] text-white font-extrabold text-sm flex items-center justify-center clip-polygon">
            A
          </div>
          <span className="font-extrabold text-lg text-[#DD0031] tracking-wider">ANGULAR</span>
        </div>
      ),
    },
    {
      name: 'Vue.js',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
            <path d="M2 3h4.5L12 14 17.5 3H22L12 21 2 3z" fill="#41B883" />
            <path d="M6.5 3h3L12 8.5 14.5 3h3L12 13 6.5 3z" fill="#35495E" />
          </svg>
          <span className="font-extrabold text-lg text-[#35495E] tracking-tight">Vue.js</span>
        </div>
      ),
    },
  ];

  // Row 2: Go, Python, Node.js, .NET, Ruby, PHP
  const row2: TechCardItem[] = [
    {
      name: 'Go',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <span className="font-black text-2xl text-[#00ADD8] italic tracking-tighter">
            =GO
          </span>
        </div>
      ),
    },
    {
      name: 'Python',
      category: 'BACKEND / AI',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3776AB] to-[#FFD43B] flex items-center justify-center text-white font-bold text-xs">
            Py
          </div>
          <span className="font-extrabold text-lg text-slate-800 tracking-tight">python™</span>
        </div>
      ),
    },
    {
      name: 'Node.js',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#339933] text-white font-bold text-xs rounded flex items-center justify-center">
            JS
          </div>
          <span className="font-extrabold text-lg text-[#339933] tracking-tight">node.js®</span>
        </div>
      ),
    },
    {
      name: 'Microsoft .NET',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <span className="font-black text-xl italic text-[#512BD4]">.NET</span>
        </div>
      ),
    },
    {
      name: 'Ruby',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#CC342D] rotate-45 rounded-sm flex items-center justify-center text-white font-extrabold text-xs">
            ◆
          </div>
          <span className="font-extrabold text-lg text-[#CC342D] tracking-tight">Ruby</span>
        </div>
      ),
    },
    {
      name: 'PHP',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-0.5 bg-[#777BB4] text-white rounded-full font-black text-xs">
            php
          </div>
        </div>
      ),
    },
  ];

  // Row 3: Django, Laravel, Flutter, MySQL, MongoDB, HTML5
  const row3: TechCardItem[] = [
    {
      name: 'Django',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-xl text-[#092E20] tracking-tight">django</span>
        </div>
      ),
    },
    {
      name: 'Laravel',
      category: 'BACKEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#FF2D20] text-white font-extrabold text-xs rounded flex items-center justify-center">
            L
          </div>
          <span className="font-extrabold text-lg text-[#FF2D20] tracking-tight">Laravel</span>
        </div>
      ),
    },
    {
      name: 'Flutter',
      category: 'MOBILE',
      logoSvg: (
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 text-[#02569B]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.314 0L2.3 12 6 15.7 18 3.7zM14.314 11.238L8.57 16.98 14.314 22.72 20.06 16.98z" />
          </svg>
          <span className="font-extrabold text-lg text-slate-800 tracking-tight">Flutter</span>
        </div>
      ),
    },
    {
      name: 'MySQL',
      category: 'DATABASE',
      logoSvg: (
        <div className="flex items-center gap-2">
          <span className="font-black text-lg text-[#00758F] tracking-tight">MySQL®</span>
        </div>
      ),
    },
    {
      name: 'MongoDB',
      category: 'DATABASE',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-3 h-6 bg-[#47A248] rounded-full" />
          <span className="font-extrabold text-lg text-slate-800 tracking-tight">mongoDB.</span>
        </div>
      ),
    },
    {
      name: 'HTML5',
      category: 'FRONTEND',
      logoSvg: (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#E34F26] text-white font-black text-xs flex items-center justify-center rounded-sm">
            5
          </div>
          <span className="font-extrabold text-lg text-[#E34F26] tracking-tight">HTML5</span>
        </div>
      ),
    },
  ];

  // Helper to duplicate items for smooth infinite loop marquee
  const duplicateArray = (arr: TechCardItem[]) => [...arr, ...arr, ...arr, ...arr];

  return (
    <section id="showcase" className="py-16 sm:py-24 bg-white text-slate-900 font-sans overflow-hidden w-full">
      {/* Header Container matching Header edge alignment */}
      <div className="max-w-[90rem] mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Column Tag */}
          <div className="lg:col-span-3">
            <span className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-900 uppercase">
              Tech Stacks / &gt;
            </span>
          </div>

          {/* Right Column Title & Paragraph */}
          <div className="lg:col-span-9 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Built With Modern Technologies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl font-normal">
              We use modern, reliable technologies to design, build, and scale high-performance software systems. Our team works with proven tools to deliver secure, scalable, production-ready solutions.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Rows of Infinite Marquee Sliders - FULL SCREEN WIDTH */}
      <div className="space-y-3 w-full">
        {/* Row 1: Top Row (Scrolls LEFT) */}
        <div className="overflow-hidden w-full">
          <div className="animate-marquee-left gap-3">
            {duplicateArray(row1).map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F5F7F9] border border-slate-200/80 rounded-2xl px-6 py-4 min-w-[190px] h-[80px] flex items-center justify-center shadow-none hover:border-slate-300 transition-colors cursor-pointer"
              >
                {item.logoSvg}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Middle Row (Scrolls RIGHT - OPPOSITE DIRECTION PER FIGMA NOTE) */}
        <div className="overflow-hidden w-full">
          <div className="animate-marquee-right gap-3">
            {duplicateArray(row2).map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F5F7F9] border border-slate-200/80 rounded-2xl px-6 py-4 min-w-[190px] h-[80px] flex items-center justify-center shadow-none hover:border-slate-300 transition-colors cursor-pointer"
              >
                {item.logoSvg}
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Bottom Row (Scrolls LEFT - SAME DIRECTION AS ROW 1 PER FIGMA NOTE) */}
        <div className="overflow-hidden w-full">
          <div className="animate-marquee-left gap-3">
            {duplicateArray(row3).map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F5F7F9] border border-slate-200/80 rounded-2xl px-6 py-4 min-w-[190px] h-[80px] flex items-center justify-center shadow-none hover:border-slate-300 transition-colors cursor-pointer"
              >
                {item.logoSvg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
