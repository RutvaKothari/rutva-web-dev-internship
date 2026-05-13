import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- CUSTOM SVG DOODLES ---
const Doodle = ({ type, className = "", style = {} }) => {
  const doodles = {
    butterfly: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M50 50 C 30 20, 10 30, 20 60 C 25 70, 45 60, 50 50 C 55 60, 75 70, 80 60 C 90 30, 70 20, 50 50 Z" />
        <path d="M50 50 C 30 80, 15 75, 25 90 C 35 100, 48 80, 50 50 C 52 80, 65 100, 75 90 C 85 75, 70 80, 50 50 Z" />
        <path d="M45 20 Q 50 40 50 50 Q 50 40 55 20 M48 20 Q 45 10 40 15 M52 20 Q 55 10 60 15" />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M50 10 Q 55 40 90 50 Q 55 60 50 90 Q 45 60 10 50 Q 45 40 50 10" />
        <circle cx="50" cy="50" r="2" fill="currentColor" />
      </svg>
    ),
    arrow: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M10 50 Q 40 20 80 50" />
        <path d="M60 40 L 80 50 L 70 70" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M50 80 C 20 50, 10 30, 25 15 C 40 0, 50 20, 50 20 C 50 20, 60 0, 75 15 C 90 30, 80 50, 50 80 Z" />
      </svg>
    ),
    cloud: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M30 60 A 15 15 0 0 1 30 30 A 20 20 0 0 1 70 30 A 15 15 0 0 1 70 60 Z" />
      </svg>
    ),
    code: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M35 30 L 15 50 L 35 70 M65 30 L 85 50 L 65 70 M45 80 L 55 20" />
      </svg>
    ),
    plane: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M10 50 L 90 20 L 70 90 L 55 65 L 80 35 L 40 55 Z" />
      </svg>
    ),
    sparkle: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        <path d="M50 10 L 50 90 M10 50 L 90 50 M25 25 L 75 75 M25 75 L 75 25" />
      </svg>
    )
  };
  return doodles[type] || null;
};

const StickyNote = ({ children, color = "bg-yellow-100", className = "", rotation = "-rotate-2" }) => (
  <div className={`relative p-4 shadow-md ${color} ${rotation} font-marker text-slate-800 ${className} hover:scale-105 transition-transform duration-300`}>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-4 bg-orange-200/50 -rotate-3 z-10" style={{ mixBlendMode: 'multiply' }}></div>
    {children}
  </div>
);

const Polaroid = ({ children, caption, className = "", rotation = "rotate-2" }) => (
  <div className={`bg-white p-3 pb-10 shadow-lg ${rotation} ${className} hover:-translate-y-2 transition-transform duration-300 relative group`}>
    <WashiTape color="bg-pink-200/70" className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 -rotate-2 z-10" />
    <div className="bg-slate-100 w-full h-full flex items-center justify-center overflow-hidden relative">
      {children}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-black/5 pointer-events-none"></div>
    </div>
    <div className="absolute bottom-2 left-0 w-full text-center font-hand text-lg text-slate-700">{caption}</div>
  </div>
);

const WashiTape = ({ color = "bg-pink-200/80", className = "" }) => (
  <div className={`h-6 opacity-80 backdrop-blur-sm ${color} ${className}`} style={{ mixBlendMode: 'multiply', maskImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, black 2px, black 4px)' }}></div>
);

const getBookSheets = (onOpenCertificate) => [
  // Sheet 0: Cover & Intro
  {
    front: (
      <div className="w-full h-full relative flex flex-col items-center justify-center p-8 text-center cover-pattern">
        <WashiTape color="bg-blue-300/60" className="absolute top-4 left-4 w-24 -rotate-12" />
        <WashiTape color="bg-yellow-300/60" className="absolute bottom-4 right-4 w-24 rotate-6" />
        
        <Doodle type="butterfly" className="absolute top-16 left-12 w-16 h-16 text-pink-400 float-slow" />
        <Doodle type="star" className="absolute top-24 right-20 w-10 h-10 text-yellow-400 wiggle" />
        <Doodle type="code" className="absolute bottom-32 left-20 w-12 h-12 text-blue-400 float-fast" />

        <div className="bg-white/60 p-8 rounded-3xl backdrop-blur-sm shadow-xl border-2 border-white/50 border-dashed relative">
          <Doodle type="heart" className="absolute -top-6 -right-6 w-12 h-12 text-red-400 rotate-12" />
          <h1 className="font-hand text-5xl md:text-6xl text-amber-900 leading-tight mb-4">
            My Web Development<br/>Internship Journey
          </h1>
          <p className="font-marker text-xl text-amber-700/80 mb-8">A Creative Portfolio & Diary</p>
          <div className="inline-block relative">
            <span className="font-body uppercase tracking-widest text-xs font-bold text-amber-600 bg-amber-100 px-4 py-1 rounded-full">Diploma 5th Semester</span>
          </div>
        </div>
      </div>
    ),
    back: (
      <div className="w-full h-full relative p-8 md:p-10 paper-dots flex flex-col justify-between">
        <div>
          <h2 className="font-hand text-3xl md:text-4xl text-slate-800 mb-4 flex items-center shrink-0">
            <Doodle type="star" className="w-6 h-6 md:w-8 md:h-8 text-yellow-500 mr-2" /> Chapter 1: The Beginning
          </h2>
          
          <div className="font-body text-sm md:text-base text-slate-700 leading-relaxed space-y-2 md:space-y-3 relative z-20">
            <p>
              Hey there! Welcome to my internship diary. <br/>
              I started this journey with a mix of excitement and a tiny bit of panic (we've all been there, right?).
            </p>
            <p>
              My goal? To finally understand how the web actually works and build things that look and feel amazing. This book contains my week-by-week progress.
            </p>
          </div>
        </div>

        {/* Side-by-Side Layout for Stickies and Polaroid */}
        <div className="flex flex-row items-center justify-between mt-4 w-full relative z-20">
          
          {/* Left Side: Sticky Notes Stack */}
          <div className="flex flex-col gap-3 w-[55%]">
            <StickyNote color="bg-pink-100" rotation="rotate-3" className="p-3 w-11/12 shadow-md">
              <h3 className="font-bold text-base md:text-lg mb-0.5">Duration:</h3>
              <p className="text-sm">3 Amazing Months</p>
            </StickyNote>
            <StickyNote color="bg-blue-100" rotation="-rotate-6" className="z-30 p-3 w-11/12 ml-6 shadow-md">
              <h3 className="font-bold text-base md:text-lg mb-0.5">Mindset:</h3>
              <p className="text-sm">Learn, Break, Fix, Repeat ☕</p>
            </StickyNote>
          </div>

          {/* Right Side: Polaroid */}
          <div className="w-[45%] flex justify-center pb-4">
            <Polaroid caption="My Setup!" className="w-32 md:w-36 rotate-6 hover:rotate-2 transition-transform shadow-xl" rotation="rotate-6">
              <div className="w-full h-full bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center min-h-[110px] md:min-h-[130px]">
                <Doodle type="cloud" className="w-12 h-12 text-white opacity-80" />
              </div>
            </Polaroid>
          </div>

        </div>
      </div>
    )
  },
  
  {
    front: (
      <div className="w-full h-full relative p-8 md:p-12 paper-grid flex flex-col">
        <h2 className="font-hand text-4xl text-blue-900 mb-2">Week 1: Back to Basics</h2>
        <p className="font-marker text-blue-700/70 mb-8 border-b-2 border-dashed border-blue-200 pb-2">"Building the foundation"</p>

        <div className="grid grid-cols-2 gap-4 flex-grow content-start">
          <StickyNote color="bg-orange-100" rotation="-rotate-2" className="flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-body text-orange-600 mb-2">&lt;/&gt;</span>
            <span>Revised HTML</span>
          </StickyNote>
          <StickyNote color="bg-blue-100" rotation="rotate-3" className="flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-body text-blue-600 mb-2">&#123; &#125;</span>
            <span>Revised CSS</span>
          </StickyNote>
          <StickyNote color="bg-yellow-100" rotation="-rotate-4" className="flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-body text-yellow-600 mb-2">JS</span>
            <span>JavaScript Logic</span>
          </StickyNote>
          <StickyNote color="bg-purple-100" rotation="rotate-2" className="flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-body text-purple-600 mb-2">PHP</span>
            <span>Backend Basics</span>
          </StickyNote>
        </div>

        <div className="mt-8 relative">
          <Doodle type="arrow" className="w-12 h-12 text-slate-400 absolute -top-8 right-10 rotate-90" />
          <h3 className="font-marker text-xl mb-2">Learned from:</h3>
          <ul className="font-body text-slate-700 space-y-1 list-disc pl-5">
            <li>W3Schools</li>
            <li>GeeksforGeeks</li>
            <li>Endless YouTube Tutorials</li>
          </ul>
        </div>
      </div>
    ),
    back: (
      <div className="w-full h-full relative p-8 md:p-12 paper-lines flex flex-col">
        <WashiTape color="bg-green-200" className="absolute top-4 left-1/2 -translate-x-1/2 w-32 -rotate-1" />
        
        <h2 className="font-hand text-4xl text-green-900 mb-6 mt-4">Week 2: First Real Build</h2>
        
        <div className="flex-grow flex flex-col relative z-10">
          <p className="font-body text-slate-700 mb-6 bg-white/50 p-4 rounded-xl shadow-sm">
            Time to put the basics to the test! I built my first complete website template clone. Understanding flexbox, grid, and basic layout structure was a game-changer.
          </p>

          {/* Week 2 Template Mockup */}
          <div className="bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform group relative z-20">
            <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-2 bg-white px-2 py-0.5 rounded text-xs text-slate-400 font-body w-full max-w-[200px] truncate">template-rutva.vercel.app</div>
            </div>
            <div className="p-4 bg-blue-50 h-32 flex flex-col gap-2 relative">
              {/* Simple Template Layout */}
              <div className="w-full flex justify-between items-center mb-1">
                  <div className="w-20 h-4 bg-blue-200 rounded"></div>
                  <div className="flex gap-2">
                      <div className="w-8 h-2 bg-slate-300 rounded"></div>
                      <div className="w-8 h-2 bg-slate-300 rounded"></div>
                      <div className="w-8 h-2 bg-slate-300 rounded"></div>
                  </div>
              </div>
              <div className="flex gap-4 h-full pb-2 mt-2">
                <div className="w-full flex flex-col justify-center items-center gap-2">
                   <div className="w-3/4 h-6 bg-blue-300 rounded"></div>
                   <div className="w-1/2 h-2 bg-slate-300 rounded mt-1"></div>
                   <div className="w-24 h-6 bg-blue-400 rounded-full mt-2 shadow-sm"></div>
                </div>
              </div>
              
              {/* Hover Link Overlay */}
              <a href="https://template-rutva-kothari.vercel.app/" target="_blank" rel="noreferrer" className="absolute inset-0 bg-blue-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                <span className="bg-white text-blue-900 font-body font-bold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 hover:scale-105 transition-transform">
                  View Live Site ↗
                </span>
              </a>
            </div>
          </div>

          {/* Real Links Section */}
          <div className="flex gap-3 mt-4 relative z-20 justify-center">
            <a href="https://template-rutva-kothari.vercel.app/" target="_blank" rel="noreferrer" className="bg-blue-400 text-white font-body text-xs px-3 py-1.5 rounded shadow hover:bg-blue-500 transition-colors">
                Live Demo
            </a>
            <a href="https://github.com/RutvaKothari/Template.git" target="_blank" rel="noreferrer" className="bg-white border border-slate-200 text-slate-600 font-body text-xs px-3 py-1.5 rounded shadow hover:bg-slate-50 transition-colors">
                GitHub Code
            </a>
          </div>

          <Doodle type="arrow" className="absolute bottom-16 right-4 w-16 h-16 text-green-500 -rotate-45 z-10" />
          <p className="absolute bottom-4 right-8 font-marker text-xl text-green-700 rotate-[-5deg] z-10">Flexbox in action!</p>
        </div>
      </div>
    )
  },
  
  {
    front: (
      <div className="w-full h-full relative p-8 md:p-12 bg-[#fcf9f2] flex flex-col">
        <WashiTape color="bg-purple-300/50" className="absolute -top-2 left-10 w-24 -rotate-6" />
        <h2 className="font-hand text-4xl text-purple-900 mb-4 mt-2">Week 3: Moso Interior</h2>
        <p className="font-marker text-purple-700/70 mb-4">"A complete webpage layout"</p>
        
        <div className="relative flex-grow flex flex-col z-10">
          <p className="font-body text-slate-700 mb-4 bg-white/60 p-4 rounded-xl shadow-sm backdrop-blur-sm text-sm">
            I stepped up my game and built a fully responsive interior design template. Focused on structure, semantics, and advanced CSS styling.
          </p>

          {/* Moso Interior Mockup */}
          <div className="bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden transform -rotate-1 hover:rotate-0 transition-transform group relative z-20">
            {/* Top bar */}
            <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-2 bg-white px-2 py-0.5 rounded text-xs text-slate-400 font-body w-full max-w-[200px] truncate">moso-interior.vercel.app</div>
            </div>
            {/* Content */}
            <div className="p-4 bg-[#f4f0ec] h-32 flex flex-col gap-2 relative">
              <div className="w-full flex justify-between items-center mb-1">
                  <div className="w-16 h-3 bg-[#d1c8c1] rounded"></div>
                  <div className="flex gap-1.5">
                      <div className="w-6 h-1.5 bg-[#e0d8d3] rounded"></div>
                      <div className="w-6 h-1.5 bg-[#e0d8d3] rounded"></div>
                  </div>
              </div>
              <div className="flex gap-4 h-full pb-2">
                <div className="w-1/2 flex flex-col justify-center gap-1.5">
                   <div className="w-4/5 h-4 bg-[#b8aca1] rounded"></div>
                   <div className="w-full h-1.5 bg-[#d1c8c1] rounded mt-1"></div>
                   <div className="w-2/3 h-1.5 bg-[#d1c8c1] rounded"></div>
                   <div className="w-12 h-4 bg-[#8c7a6b] rounded mt-1"></div>
                </div>
                <div className="w-1/2 h-full bg-[#d1c8c1] rounded-sm shadow-inner relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-tr from-[#a69b91] to-transparent opacity-50"></div>
                </div>
              </div>
              {/* Overlay */}
              <a href="https://moso-interior-rutva-kothari.vercel.app/" target="_blank" rel="noreferrer" className="absolute inset-0 bg-[#8c7a6b]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                <span className="bg-white text-[#5c4a3d] font-body font-bold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 hover:scale-105 transition-transform">
                  View Live Site ↗
                </span>
              </a>
            </div>
          </div>

          {/* Real Links Section */}
          <div className="flex gap-3 mt-4 relative z-20 justify-center">
            <a href="https://moso-interior-rutva-kothari.vercel.app/" target="_blank" rel="noreferrer" className="bg-[#8c7a6b] text-white font-body text-xs px-3 py-1.5 rounded shadow hover:bg-[#736356] transition-colors">
                Live Demo
            </a>
            <a href="https://github.com/RutvaKothari/Moso-Interior.git" target="_blank" rel="noreferrer" className="bg-white border border-[#d1c8c1] text-[#736356] font-body text-xs px-3 py-1.5 rounded shadow hover:bg-[#f4f0ec] transition-colors">
                GitHub Code
            </a>
          </div>
          
          <Doodle type="sparkle" className="absolute bottom-6 right-6 w-12 h-12 text-purple-300" />
        </div>
      </div>
    ),
    back: (
      <div className="w-full h-full relative p-8 md:p-12 bg-sky-50 flex flex-col overflow-hidden">
        <Doodle type="plane" className="absolute top-8 right-8 w-12 h-12 text-sky-400 rotate-45 float-slow" />
        <svg className="absolute top-14 right-20 w-32 h-32 text-sky-200" style={{strokeDasharray: "5,5"}} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M100 0 Q 50 50 0 100" />
        </svg>

        <h2 className="font-hand text-4xl text-sky-900 mb-4 z-10 relative">Week 4: Tours & Travels</h2>
        <p className="font-marker text-sky-700/80 mb-4">My First Multi-Page Project! ✈️</p>

        <div className="flex-grow flex flex-col gap-3 relative z-10">
          <p className="font-body text-slate-700 bg-white/70 p-4 rounded-xl backdrop-blur-sm text-sm">
            Integrated HTML, CSS, JavaScript, and a touch of PHP to create a full travel booking experience. Users could navigate through pages and fill out booking forms.
          </p>

          {/* Real Links Section */}
          <div className="flex gap-3 mt-1 relative z-20 justify-center">
            <a href="https://rutva-kothari.infinityfree.me/?i=1" target="_blank" rel="noreferrer" className="bg-sky-500 text-white font-body text-xs px-3 py-1.5 rounded shadow hover:bg-sky-600 transition-colors">
                Live Demo
            </a>
            <a href="https://github.com/RutvaKothari/Tours-Travels.git" target="_blank" rel="noreferrer" className="bg-white border border-sky-200 text-sky-700 font-body text-xs px-3 py-1.5 rounded shadow hover:bg-sky-50 transition-colors">
                GitHub Code
            </a>
          </div>

          <div className="flex gap-4 mt-auto mb-2">
            <Polaroid caption="Homepage" className="w-1/2 -rotate-3" color="bg-yellow-100">
               <div className="w-full h-full bg-sky-200 flex flex-col">
                  <div className="h-1/2 bg-sky-300 w-full rounded-b-full"></div>
                  <div className="mt-auto h-1/4 bg-yellow-200/50 w-full"></div>
               </div>
            </Polaroid>
            <Polaroid caption="Forms" className="w-1/2 rotate-6" color="bg-pink-100">
               <div className="w-full h-full bg-slate-100 flex flex-col gap-2 p-2 justify-center">
                 <div className="h-2 w-full bg-white rounded shadow-sm"></div>
                 <div className="h-2 w-full bg-white rounded shadow-sm"></div>
                 <div className="h-3 w-1/2 bg-blue-300 rounded shadow-sm mx-auto mt-2"></div>
               </div>
            </Polaroid>
          </div>
        </div>
      </div>
    )
  },
  
  {
    front: (
      <div className="w-full h-full relative p-8 md:p-12 bg-gradient-to-br from-[#f8f7ff] to-[#ebe8fa] flex flex-col">
        <WashiTape color="bg-indigo-300/50" className="absolute -top-2 right-10 w-24 rotate-45" />
        
        <div className="text-center mb-4 relative z-10">
          <span className="font-body uppercase tracking-widest text-xs font-bold text-indigo-500 bg-indigo-100 px-3 py-1 rounded-full mb-2 inline-block">The Climax</span>
          <h2 className="font-hand text-4xl md:text-5xl text-indigo-900 mt-2">Leave Management System</h2>
        </div>

        <div className="flex-grow flex flex-col gap-3 relative z-10">
          <div className="bg-white rounded-xl shadow-lg p-4 border border-indigo-50">
            <h3 className="font-marker text-xl text-indigo-800 mb-2 flex items-center gap-2">
              <Doodle type="star" className="w-5 h-5 text-yellow-400" /> OREC Hostel System
            </h3>
            <ul className="font-body text-slate-600 space-y-1 text-sm">
              <li>✓ Built with PHP, HTML, CSS, JavaScript</li>
              <li>✓ Secure Authentication system</li>
              <li>✓ Dynamic Forms & Database connectivity</li>
              <li>✓ Admin & User distinct functionalities</li>
            </ul>
          </div>

          {/* Real Links Section */}
          <div className="flex gap-3 relative z-20 justify-center">
            <a href="https://orec-system.infinityfree.me/login.php" target="_blank" rel="noreferrer" className="bg-indigo-600 text-white font-body text-xs px-3 py-1.5 rounded shadow hover:bg-indigo-700 transition-colors">
                Live Demo
            </a>
            <a href="https://github.com/RutvaKothari/orec-leave-management-system.git" target="_blank" rel="noreferrer" className="bg-white border border-indigo-200 text-indigo-700 font-body text-xs px-3 py-1.5 rounded shadow hover:bg-indigo-50 transition-colors">
                GitHub Code
            </a>
          </div>

          <div className="relative w-full flex-grow mt-1 flex items-center justify-center group">
            {/* System Mockup */}
            <div className="w-full h-32 bg-indigo-900 rounded-lg shadow-2xl overflow-hidden relative border-4 border-slate-800 transform -rotate-1 hover:rotate-0 transition-transform">
               <div className="absolute top-0 w-full h-4 bg-slate-800 flex items-center px-2 gap-1">
                 <div className="w-2 h-2 rounded-full bg-red-500"></div>
                 <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
                 <div className="ml-2 bg-slate-700 px-2 rounded text-[10px] text-slate-300 font-body w-full max-w-[150px] truncate">orec-system.infinityfree.me</div>
               </div>
               <div className="mt-4 p-3 flex gap-3 h-full">
                 <div className="w-1/4 bg-indigo-800/50 rounded h-full"></div>
                 <div className="w-3/4 flex flex-col gap-2">
                   <div className="w-full h-4 bg-indigo-800/50 rounded"></div>
                   <div className="w-full h-full bg-indigo-800/30 rounded flex items-center justify-center font-marker text-indigo-300/50">Dashboard</div>
                 </div>
               </div>
               
               {/* Hover Link Overlay */}
               <a href="https://orec-system.infinityfree.me/login.php" target="_blank" rel="noreferrer" className="absolute inset-0 bg-indigo-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                  <span className="bg-white text-indigo-900 font-body font-bold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 hover:scale-105 transition-transform">
                    View Live Site ↗
                  </span>
               </a>
            </div>
            <Doodle type="sparkle" className="absolute -right-4 -bottom-4 w-12 h-12 text-yellow-500 z-20 pointer-events-none" />
          </div>
        </div>
      </div>
    ),
    back: (
      <div className="w-full h-full relative p-8 md:p-12 paper-dots flex flex-col items-center justify-center text-center">
        <Doodle type="star" className="absolute top-10 left-10 w-12 h-12 text-yellow-400 rotate-12" />
        <Doodle type="star" className="absolute top-20 right-12 w-8 h-8 text-yellow-300 -rotate-12" />
        
        <h2 className="font-hand text-4xl text-amber-900 mb-8">Certificates & Achievements</h2>
        
        <div className="relative w-full max-w-sm group">
          <div className="relative bg-amber-50 border-8 border-double border-amber-200 p-6 rounded-lg shadow-xl transform rotate-1 group-hover:rotate-0 transition-transform">
            <div className="absolute -top-5 -right-5 bg-red-400 text-white font-bold font-body text-xs rounded-full w-12 h-12 flex items-center justify-center transform rotate-12 shadow-lg border-2 border-white z-10">
              A+
            </div>
            <h3 className="font-body uppercase tracking-widest text-amber-800 text-sm mb-4">Certificate of Completion</h3>
            <div className="w-16 h-16 mx-auto bg-amber-200 rounded-full mb-4 flex items-center justify-center">
               <Doodle type="heart" className="w-8 h-8 text-amber-600" />
            </div>
            <p className="font-marker text-xl text-amber-900">Web Development Internship</p>
            <div className="w-full h-px bg-amber-300 my-4"></div>
            <div className="flex justify-center gap-2">
              <span className="bg-white px-2 py-1 rounded text-xs font-bold text-slate-500 shadow-sm">Frontend</span>
              <span className="bg-white px-2 py-1 rounded text-xs font-bold text-slate-500 shadow-sm">Backend</span>
              <span className="bg-white px-2 py-1 rounded text-xs font-bold text-slate-500 shadow-sm">Databases</span>
            </div>
            
            {/* Hover Link Overlay for Certificate */}
            <div onClick={onOpenCertificate} className="absolute inset-0 bg-amber-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px] z-20 cursor-pointer rounded-lg">
              <span className="bg-white text-amber-900 font-body font-bold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-1 hover:scale-105 transition-transform">
                View Official Certificate ↗
              </span>
            </div>
          </div>
          
          {/* Hand-drawn prompt to click */}
          <Doodle type="arrow" className="absolute -bottom-8 -right-6 w-12 h-12 text-amber-500 -rotate-45" />
          <p className="absolute -bottom-10 -right-2 font-marker text-sm text-amber-700 rotate-[-5deg]">Click me!</p>
        </div>

        <p className="mt-12 font-body text-slate-600 bg-white/50 px-4 py-2 rounded-full shadow-sm border border-slate-100 relative z-10">
          Gained immense confidence and real-world skills!
        </p>
      </div>
    )
  },
  
  {
    front: (
      <div className="w-full h-full relative p-8 md:p-12 flex flex-col bg-gradient-to-b from-pink-50 to-orange-50">
        <h2 className="font-hand text-4xl text-rose-900 mb-6">My Growth Journey</h2>
        
        <div className="flex-grow flex flex-col gap-6">
          <div className="bg-white/60 p-5 rounded-2xl shadow-sm backdrop-blur-sm relative">
            <Doodle type="cloud" className="absolute -top-4 -left-4 w-10 h-10 text-white drop-shadow-md" />
            <h3 className="font-bold font-body text-rose-800 mb-2">What I Learned</h3>
            <p className="font-body text-slate-700 text-sm leading-relaxed">
              Moving from simple HTML pages to a full Leave Management System was challenging but incredibly rewarding. I learned how to debug errors, structure databases, and think like a true developer.
            </p>
          </div>

          <div className="bg-white/60 p-5 rounded-2xl shadow-sm backdrop-blur-sm relative ml-4">
            <h3 className="font-bold font-body text-rose-800 mb-2">Confidence Growth</h3>
            <p className="font-body text-slate-700 text-sm leading-relaxed">
              I used to fear backend logic. Now, connecting a database via PHP feels like a superpower! My technical skills and problem-solving abilities have skyrocketed.
            </p>
          </div>

          <StickyNote color="bg-rose-100" rotation="-rotate-3" className="mt-auto mx-auto w-3/4 text-center">
            Future Goal: Keep Building, Keep Learning! 🚀
          </StickyNote>
        </div>
      </div>
    ),
    back: (
      <div className="w-full h-full relative p-8 md:p-12 bg-[#fcf9f2] flex flex-col items-center justify-center text-center">
        <WashiTape color="bg-rose-300/40" className="absolute top-10 left-1/2 -translate-x-1/2 w-40 -rotate-2" />
        
        <Doodle type="heart" className="w-24 h-24 text-rose-400 mb-6 animate-pulse" />
        
        <h1 className="font-hand text-5xl text-rose-900 mb-4">Thank You!</h1>
        <p className="font-marker text-xl text-rose-700/80 mb-8 max-w-[80%] mx-auto">
          For being a part of my internship journey.
        </p>

        <div className="bg-white px-6 py-4 rounded-xl shadow-md border border-rose-100 font-body text-slate-600 flex flex-col gap-2">
          <p className="font-bold text-rose-800">Let's Connect</p>
          <div className="flex gap-4 justify-center">
             <a href="https://www.linkedin.com/in/rutvakothari/" target="_blank" rel="noreferrer" className="hover:text-blue-500 cursor-pointer transition-colors">LinkedIn</a>
             <span>•</span>
             <a href="https://github.com/RutvaKothari" target="_blank" rel="noreferrer" className="hover:text-gray-800 cursor-pointer transition-colors">GitHub</a>
          </div>
        </div>

        <Doodle type="butterfly" className="absolute bottom-20 left-16 w-12 h-12 text-rose-300" />
        <Doodle type="star" className="absolute bottom-24 right-20 w-8 h-8 text-yellow-400" />
      </div>
    )
  }
];

export default function App() {
  const [currentSheet, setCurrentSheet] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState([]);
  const [showCertificate, setShowCertificate] = useState(false);
  const bookRef = useRef(null);

  const bookSheets = getBookSheets(() => setShowCertificate(true));

  // Check viewport
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sparkle Trail Effect
  const handleMouseMove = useCallback((e) => {
    if (isMobile) return; // Disable on mobile for performance
    setMousePos({ x: e.clientX, y: e.clientY });
    
    if (Math.random() < 0.1) { // Throttle sparkle creation
      const id = Date.now() + Math.random();
      setSparkles(prev => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== id));
      }, 1000);
    }
  }, [isMobile]);

  const nextPage = () => {
    if (currentSheet < bookSheets.length) {
      setCurrentSheet(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentSheet > 0) {
      setCurrentSheet(prev => prev - 1);
    }
  };

  return (
    <div 
      className="min-h-screen bg-[#e8e4db] flex items-center justify-center overflow-hidden font-body relative"
      onMouseMove={handleMouseMove}
    >
      {/* Global Custom CSS injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Kalam:wght@300;400;700&family=Nunito:wght@300;400;600;700&display=swap');
        
        .font-hand { font-family: 'Caveat', cursive; }
        .font-marker { font-family: 'Kalam', cursive; }
        .font-body { font-family: 'Nunito', sans-serif; }
        
        .paper-grid {
          background-size: 20px 20px;
          background-image: 
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px);
          background-color: #fcf9f2;
        }
        
        .paper-lines {
          background-size: 100% 30px;
          background-image: linear-gradient(to bottom, transparent 29px, #60a5fa33 30px);
          background-color: #fcf9f2;
        }
        
        .paper-dots {
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 20px 20px;
          background-color: #fcf9f2;
        }
        
        .cover-pattern {
          background-color: #fcf9f2;
          background-image: radial-gradient(#d4c5b0 1px, transparent 1px);
          background-size: 30px 30px;
        }

        /* 3D Book CSS */
        .book-scene {
          perspective: 2500px;
          width: 900px;
          height: 600px;
          position: relative;
        }
        
        .book-cover-bg {
          position: absolute;
          top: -10px; bottom: -10px;
          left: 50%; right: -10px;
          background: #d9cab3;
          border-radius: 4px 15px 15px 4px;
          box-shadow: inset 4px 0 10px rgba(0,0,0,0.1), 15px 15px 30px rgba(0,0,0,0.2);
          transition: all 0.8s ease;
          z-index: 0;
        }
        .book-cover-bg.book-open {
          left: -10px;
          border-radius: 15px;
        }

        .sheet {
          position: absolute;
          top: 0; left: 50%;
          width: 50%; height: 100%;
          transform-origin: left center;
          transform-style: preserve-3d;
          transition: transform 0.9s cubic-bezier(0.645, 0.045, 0.355, 1);
          border-radius: 2px 10px 10px 2px;
        }

        .sheet.flipped {
          transform: rotateY(-180deg);
        }

        .face {
          position: absolute;
          width: 100%; height: 100%;
          backface-visibility: hidden;
          overflow: hidden; /* Fully restored back to original strictly hidden format */
          border-radius: 2px 10px 10px 2px;
          box-shadow: inset 2px 0 5px rgba(0,0,0,0.05);
          background-color: #fcf9f2;
        }

        .face-front {
          /* subtle gradient to simulate spine fold */
          background-image: linear-gradient(to right, rgba(0,0,0,0.1) 0%, transparent 5%);
        }

        .face-back {
          transform: rotateY(180deg);
          border-radius: 10px 2px 2px 10px;
          background-image: linear-gradient(to left, rgba(0,0,0,0.1) 0%, transparent 5%);
        }

        /* Animations */
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        .float-slow { animation: float-slow 6s ease-in-out infinite; }

        @keyframes float-fast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float-fast { animation: float-fast 3s ease-in-out infinite; }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        .wiggle { animation: wiggle 2s ease-in-out infinite; }
        
        .sparkle-trail {
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          color: #fbbf24;
          width: 20px; height: 20px;
          animation: fade-out 1s forwards;
        }
        @keyframes fade-out {
          0% { opacity: 1; transform: scale(1) rotate(0deg); }
          100% { opacity: 0; transform: scale(0.5) rotate(90deg); }
        }
      `}</style>

      {/* Mouse Sparkles */}
      {!isMobile && sparkles.map(s => (
        <Doodle key={s.id} type="sparkle" className="sparkle-trail" style={{ left: s.x, top: s.y }} />
      ))}

      {/* --- DESKTOP 3D BOOK VIEW --- */}
      {!isMobile && (
        <div className="flex flex-col items-center">
          <div className="book-scene" ref={bookRef}>
            {/* Book Base Cover */}
            <div className={`book-cover-bg ${currentSheet > 0 ? 'book-open' : ''}`}></div>

            {/* Sheets */}
            {bookSheets.map((sheet, index) => {
              const isFlipped = index < currentSheet;
              // Proper z-indexing logic for realistic stacking
              const zIndex = isFlipped ? index : bookSheets.length - index;

              return (
                <div 
                  key={index} 
                  className={`sheet ${isFlipped ? 'flipped' : ''}`} 
                  style={{ zIndex }}
                >
                  <div className={`face face-front border-r border-slate-200 ${isFlipped ? 'pointer-events-none' : ''}`}>{sheet.front}</div>
                  <div className={`face face-back border-l border-slate-200 ${!isFlipped ? 'pointer-events-none' : ''}`}>{sheet.back}</div>
                </div>
              );
            })}
          </div>

          {/* Controls Desktop */}
          <div className="mt-12 flex gap-8 z-50">
            <button 
              onClick={prevPage} 
              disabled={currentSheet === 0}
              className={`px-6 py-2 rounded-full font-marker text-lg transition-all ${currentSheet === 0 ? 'opacity-50 cursor-not-allowed bg-slate-200 text-slate-400' : 'bg-white shadow-md hover:shadow-lg hover:-translate-y-1 text-slate-700 border border-slate-200'}`}
            >
              ← Previous Page
            </button>
            <span className="font-hand text-2xl text-slate-500 flex items-center">
              Page {currentSheet} / {bookSheets.length}
            </span>
            <button 
              onClick={nextPage} 
              disabled={currentSheet === bookSheets.length}
              className={`px-6 py-2 rounded-full font-marker text-lg transition-all ${currentSheet === bookSheets.length ? 'opacity-50 cursor-not-allowed bg-slate-200 text-slate-400' : 'bg-white shadow-md hover:shadow-lg hover:-translate-y-1 text-slate-700 border border-slate-200'}`}
            >
              {currentSheet === 0 ? 'Open Book →' : 'Next Page →'}
            </button>
          </div>
        </div>
      )}

      {/* --- MOBILE SCROLLING SCRAPBOOK VIEW --- */}
      {isMobile && (
        <div className="w-full h-full overflow-y-auto pb-20">
          <div className="max-w-md mx-auto bg-white/50 min-h-screen shadow-2xl relative">
            <div className="absolute top-0 bottom-0 left-4 w-px bg-red-200 z-50"></div>
            <div className="absolute top-0 bottom-0 left-5 w-px bg-red-200 z-50"></div>
            
            {bookSheets.map((sheet, idx) => (
              <React.Fragment key={idx}>
                {/* Mobile Front face mapping */}
                <div className="w-full relative min-h-[70vh] border-b-2 border-dashed border-slate-200 mb-4 overflow-hidden pl-8">
                   {sheet.front}
                </div>
                {/* Mobile Back face mapping */}
                <div className="w-full relative min-h-[70vh] border-b-4 border-slate-300 mb-8 overflow-hidden pl-8">
                   {sheet.back}
                </div>
              </React.Fragment>
            ))}
            
            <div className="p-8 text-center font-hand text-2xl text-slate-500 pl-12">
               End of the book. Thanks for scrolling!
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal Overlay */}
      {showCertificate && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-8 bg-slate-900/80 backdrop-blur-sm transition-opacity"
          onClick={() => setShowCertificate(false)}
        >
          <div 
            className="bg-[#fcf9f2] rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] relative overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200 border-4 border-amber-100"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-white border-b-2 border-dashed border-amber-200 p-3 sm:p-4 flex justify-between items-center shrink-0">
              <h3 className="font-hand text-3xl text-amber-900 flex items-center gap-2">
                <Doodle type="star" className="w-6 h-6 text-yellow-500" /> Official Certificate
              </h3>
              <button 
                onClick={() => setShowCertificate(false)} 
                className="bg-red-50 hover:bg-red-500 text-red-500 hover:text-white border border-red-200 rounded-full w-8 h-8 flex items-center justify-center font-bold transition-colors"
                title="Close"
              >
                ✕
              </button>
            </div>
            <div className="flex-grow w-full h-full bg-slate-100 p-2 sm:p-6 flex items-center justify-center relative shadow-inner">
              <WashiTape color="bg-blue-300/60" className="absolute -top-3 left-4 w-32 -rotate-12 z-10" />
              <WashiTape color="bg-pink-300/60" className="absolute -bottom-3 right-4 w-32 -rotate-12 z-10" />
              <iframe 
                src="https://drive.google.com/file/d/1-WVzsfQ8rwyF95H2EpxSUSCmlq72nmhc/preview" 
                className="w-full h-full border-none rounded shadow-md bg-white relative z-0"
                title="Certificate of Completion"
                allow="autoplay"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}