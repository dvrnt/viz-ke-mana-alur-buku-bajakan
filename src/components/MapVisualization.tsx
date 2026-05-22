import React from "react";
import { BookOpen, MapPin } from "lucide-react";
import { BookMetadata } from "../types";

interface MapVisualizationProps {
  activeBook: BookMetadata;
}

export const MapVisualization: React.FC<MapVisualizationProps> = ({ activeBook }) => {
  // Coordinates mapping
  const coords = {
    belitung: { x: 580, y: 510, name: "Belitung (Asal Cerita)" },
    jakarta: { x: 678, y: 720, name: "Jakarta (Peta Digitasi)" },
    kl: { x: 375, y: 108, name: "Kuala Lumpur (Tujuan Edaran)" },
  };

  // Curved arc path from Jakarta directly to Kuala Lumpur
  const directPathStr = `M ${coords.jakarta.x},${coords.jakarta.y} Q 460,390 ${coords.kl.x},${coords.kl.y}`;
  // Curved arc path from Belitung to Jakarta
  const belitungToJakartaPathStr = `M ${coords.belitung.x},${coords.belitung.y} Q 640,620 ${coords.jakarta.x},${coords.jakarta.y}`;

  return (
    <div className="flex flex-col h-full bg-[#05070a] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative min-h-[500px]">
      {/* Definition of gradients and filters for high-tech map rendering */}
      <svg className="absolute w-0 h-0">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
      </svg>

      {/* Cartographic Title & Legend Header */}
      <div className="absolute top-4 left-4 z-10 flex flex-col pointer-events-none">
        <h2 className="text-sm font-sans font-black text-white flex items-center gap-1.5 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          Geografi Transmisi Digital
        </h2>
        <p className="text-[9px] text-slate-400 font-mono mt-0.5 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded backdrop-blur-md">
          Koridor Selat Malaka: Jakarta (ID) ➔ Kuala Lumpur (MY)
        </p>
      </div>

      {/* Static Route Legend */}
      <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1.5 bg-slate-950/95 border border-slate-800 p-3 rounded-xl max-w-xs font-mono text-[10px] text-slate-400 shadow-xl">
        <div className="text-white font-bold mb-1 border-b border-slate-800 pb-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          LEGENDA JALUR
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 bg-emerald-500 block" />
          <span>Sirkuit Utama (Jakarta ➔ KL)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 border-t border-dashed border-cyan-400 block" />
          <span>Alur Asal Karya (Belitung ➔ JKT)</span>
        </div>
      </div>

      {/* Main SVG Map Stage */}
      <div className="flex-1 relative w-full overflow-hidden select-none">
        <svg
          viewBox="0 0 800 800"
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Latitude & Longitude Grid Lines (Deep Green Tech feel) */}
          <g stroke="#10b981" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.08">
            {[100, 200, 300, 400, 500, 600, 700].map((coord) => (
              <React.Fragment key={coord}>
                <line x1={coord} y1="0" x2={coord} y2="800" />
                <line x1="0" y1={coord} x2="800" y2={coord} />
              </React.Fragment>
            ))}
          </g>

          {/* Compass Rose Decoration */}
          <g transform="translate(90, 710) scale(0.5)" className="opacity-20">
            <ellipse cx="0" cy="0" rx="45" ry="45" fill="none" stroke="#10b981" strokeWidth="0.8" strokeDasharray="3 3"/>
            <ellipse cx="0" cy="0" rx="55" ry="55" fill="none" stroke="#10b981" strokeWidth="1"/>
            <path d="M 0,-65 L 8,-15 L 0,0 L -8,-15 Z" fill="#10b981"/>
            <path d="M 0,65 L 8,15 L 0,0 L -8,15 Z" fill="#10b981" opacity="0.7"/>
            <path d="M 65,0 L 15,8 L 0,0 L 15,-8 Z" fill="#10b981"/>
            <path d="M -65,0 L -15,8 L 0,0 L -15,-8 Z" fill="#10b981" opacity="0.7"/>
          </g>

          {/* BACKGROUND LANDSHADOW */}
          <g fill="#040608" opacity="0.6">
            {/* Sumatra Island Shadow */}
            <path d="M 70,50 C 130,80 180,120 220,180 C 240,220 230,270 240,320 C 250,380 290,420 330,460 C 370,500 420,530 460,560 C 510,610 560,650 605,680 C 610,695 595,705 580,700 C 540,680 500,640 460,600 C 420,550 370,510 320,460 C 270,410 220,350 180,280 C 150,220 110,150 75,90 Z" />
            {/* Peninsular Malaysia Shadow */}
            <path d="M 310,12 C 325,40 330,65 350,90 C 375,120 425,160 465,200 L 476,212 L 470,195 C 450,150 445,110 435,50 C 435,30 445,10 445,0 Z" />
            {/* West Java Shadow */}
            <path d="M 612,710 L 630,715 C 670,725 700,730 750,735 T 800,742 L 800,780 L 730,780 C 690,770 645,745 Z" />
          </g>

          {/* LAND SURFACE (Immersive Midnight Blue-Dark Slate `#0c111a` with thin emerald stroke) */}
          <g fill="#0a0f18" stroke="#10b981" strokeWidth="0.8" opacity="0.95">
            {/* Peninsular Malaysia */}
            <path 
              id="map-land-malaysia"
              d="M 310,5 C 320,35 332,60 350,90 C 368,120 422,158 465,200 L 476,212 L 473,195 C 455,150 448,110 435,50 C 432,25 442,10 445,0 Z" 
            />
            {/* Sumatra */}
            <path 
              id="map-land-sumatra"
              d="M 70,50 C 130,80 180,120 220,180 C 240,220 230,270 240,320 C 250,380 290,420 330,460 C 370,500 420,530 460,560 C 510,610 560,650 605,680 C 610,695 595,705 580,700 C 540,680 500,640 460,600 C 420,550 370,510 320,460 C 270,410 220,350 180,280 C 150,220 110,150 75,90 Z" 
            />
            {/* West Java */}
            <path 
              id="map-land-java"
              d="M 612,710 L 630,715 C 670,725 700,730 750,735 T 800,742 L 800,800 L 640,800 C 630,760 615,730 612,710 Z" 
            />
            {/* Singapore */}
            <path id="map-land-singapore" d="M 473,215 Q 478,211 484,215 T 476,222 Z" />
            {/* Bangka Island */}
            <path id="map-land-bangka" d="M 522,482 Q 545,490 540,515 T 512,510 Z" />
            {/* Belitung Island */}
            <path id="map-land-belitung" d="M 580,510 Q 595,505 590,522 T 575,518 Z" stroke="#06b6d4" />
          </g>

          {/* National Borders - Dashed Soft Turquoise/Slate Lines */}
          <g stroke="#06b6d4" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.4">
            <path d="M 469,210 Q 476,213 483,212" />
            <path d="M 330,120 Q 250,70 190,5" />
            <path d="M 470,225 Q 510,240 550,260 T 630,300" />
          </g>

          {/* Decorative maritime names */}
          <g className="font-sans font-medium tracking-[0.15em] fill-slate-700/50 uppercase text-[9px]">
            <text x="240" y="240" transform="rotate(-36, 240, 240)">Selat Malaka</text>
            <text x="590" y="100">Laut China Selatan</text>
            <text x="620" y="450" transform="rotate(-15, 620, 450)">Selat Karimata</text>
          </g>

          {/* Static Route: Belitung to Jakarta (Dashed Cyan Origin) */}
          <path
            d={belitungToJakartaPathStr}
            stroke="#06b6d4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.6"
          />

          {/* Static Route: Jakarta to Kuala Lumpur (Glowing Green-Cyan flow gradient) */}
          <path
            d={directPathStr}
            stroke="url(#flowGradient)"
            strokeWidth="3.5"
            fill="none"
            filter="url(#glow)"
            opacity="0.9"
          />
          <path
            d={directPathStr}
            stroke="#ffffff"
            strokeWidth="1"
            strokeDasharray="8 6"
            fill="none"
            opacity="0.8"
          />

          {/* Node 1: Belitung Asal Cerita */}
          <g transform={`translate(${coords.belitung.x}, ${coords.belitung.y})`}>
            <circle cx="0" cy="0" r="4" fill="#06b6d4" />
            <circle cx="0" cy="0" r="1.5" fill="#05070a" />
            <text x="-10" y="-12" textAnchor="end" className="font-sans font-bold text-[10px] fill-slate-300">Belitung</text>
            <text x="-10" y="-2" textAnchor="end" className="font-mono text-[7.5px] fill-slate-500 font-semibold uppercase">Asal Karya</text>
          </g>

          {/* Node 2: Jakarta Source */}
          <g transform={`translate(${coords.jakarta.x}, ${coords.jakarta.y})`}>
            {/* Reticle / target frame decor */}
            <rect x="-9" y="-9" width="18" height="18" fill="none" stroke="#10b981" strokeWidth="0.8" opacity="0.6" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <circle cx="0" cy="0" r="5" fill="#10b981" />
            <circle cx="0" cy="0" r="1.5" fill="#05070a" />
            <text x="-12" y="-14" textAnchor="end" className="font-sans font-bold text-[11px] fill-white bg-slate-950/85 px-1 rounded">Jakarta</text>
            <text x="-12" y="-4" textAnchor="end" className="font-mono text-[8px] fill-emerald-400 font-bold uppercase">Asal Digitasi</text>
          </g>

          {/* Node 3: Kuala Lumpur Destination */}
          <g transform={`translate(${coords.kl.x}, ${coords.kl.y})`}>
            {/* Reticle / target frame decor */}
            <rect x="-9" y="-9" width="18" height="18" fill="none" stroke="#06b6d4" strokeWidth="0.8" opacity="0.6" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <circle cx="0" cy="0" r="5" fill="#06b6d4" />
            <circle cx="0" cy="0" r="1.5" fill="#05070a" />
            <text x="12" y="-4" className="font-sans font-bold text-[11px] fill-white bg-slate-950/85 px-1 rounded">Kuala Lumpur</text>
            <text x="12" y="6" className="font-mono text-[8px] fill-cyan-400 font-bold uppercase">Tujuan Edaran</text>
          </g>
        </svg>
      </div>

      {/* Modern Compact Details Panel */}
      <div className="p-4 bg-[#0a0f18] text-slate-300 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase tracking-widest font-bold">
            STATIS // JALUR FORENSIK UTAMA
          </span>
          <p className="text-xs text-slate-300 mt-1 font-sans leading-relaxed">
            Distribusi e-book ilegal dari pusat pemindaian di <strong>Jakarta</strong> langsung ditargetkan ke pasar gelap komersial di <strong>Kuala Lumpur</strong>.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3 whitespace-nowrap">
          <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
          <span>Sektor Selat Malaka</span>
        </div>
      </div>
    </div>
  );
};
