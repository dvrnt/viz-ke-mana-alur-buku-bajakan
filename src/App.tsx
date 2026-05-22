import { useState } from "react";
import { BookMetadata } from "./types";
import { MapVisualization } from "./components/MapVisualization";
import { MetadataSidebar } from "./components/MetadataSidebar";
import { Radio } from "lucide-react";

export default function App() {
  const [activeBookId, setActiveBookId] = useState<string>("1");

  // ExifTool metadata provided by the user
  const books: BookMetadata[] = [
    {
      id: "1",
      bookTitle: "Sang Pemimpi",
      author: "Andrea Hirata",
      year: "2013",
      fileName: "Sang_Pemimpi_tetralogi_laskar_pelangi_no_2--_Andrea_Hirata.pdf",
      fileSize: "1351 kB",
      pageCount: "Tidak tercantum (Tidak terikat Exif)",
      createDate: "2013:07:17 15:31:51+07:00",
      creator: "Adobe Acrobat Pro Extended 9.0.0",
      modifyDate: "2013:07:17 15:31:51+07:00",
      producer: "Tidak ada (Kosong)",
      originLocation: "Gantung, Belitung Timur, Indonesia",
      scanningLocation: "Jakarta, Indonesia (Repro Kantor)",
      distributionLocation: "Distribution Server (Kuala Lumpur Hub)",
    },
    {
      id: "2",
      bookTitle: "Laskar Pelangi",
      author: "Andrea Hirata",
      year: "2008",
      fileName: "Laskar_Pelangi_-_Tetralogi_Laskar_Pelangi_1_Andrea_Hirata.pdf",
      fileSize: "780 kB",
      pageCount: "301 Halaman",
      createDate: "2008:04:13 00:41:00-07:00",
      creator: "Nitro PDF 5.1",
      modifyDate: "2008:04:13 00:41:00-07:00",
      producer: "BCL easyPDF 5.10 (0420)",
      originLocation: "Gantung, Belitung Timur, Indonesia",
      scanningLocation: "Jakarta, Indonesia (Rental Scanner)",
      distributionLocation: "Distribution Server (Kuala Lumpur Hub)",
    },
  ];

  const activeBook = books.find((b) => b.id === activeBookId) || books[0];

  return (
    <div className="min-h-screen bg-[#05070a] flex flex-col p-4 md:p-6 font-sans antialiased text-slate-300">
      {/* Brand Bar */}
      <header className="max-w-7xl w-full mx-auto mb-6 bg-[#0c111a] border border-slate-800 p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        {/* Glowing visual backdrop */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-3 relative z-10 w-full md:w-auto">
          <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <Radio className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-black tracking-tighter text-white uppercase select-none">
              PIRACY<span className="text-emerald-400">ROUTE</span>-ID-MY
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
              Ilustrasi Rantai Transmisi & Metadata E-Book
            </p>
          </div>
        </div>

        {/* Legend pills */}
        <div className="flex flex-wrap items-center gap-2.5 bg-[#05070a] border border-slate-800 p-1.5 rounded-xl text-[10px] font-mono font-semibold text-slate-400 relative z-10 select-none">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded border border-emerald-500/10">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span>Kuala Lumpur - Jakarta (MY-ID)</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded border-emerald-500/10">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
            <span>Asal Karya (Belitung)</span>
          </div>
        </div>
      </header>

      {/* Side-by-Side Content Area */}
      <main className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch mb-6">
        {/* Left Hand: Static Map Illustration */}
        <section className="lg:col-span-7 flex flex-col h-full">
          <MapVisualization activeBook={activeBook} />
        </section>

        {/* Right Hand: Book Metadata Properties Sheets */}
        <aside className="lg:col-span-5 h-full flex flex-col">
          <MetadataSidebar
            books={books}
            selectedBookId={activeBookId}
            setSelectedBookId={setActiveBookId}
          />
        </aside>
      </main>

      {/* Simplified, Objective Footer Disclaimer */}
      <footer className="max-w-7xl w-full mx-auto mt-auto pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 text-center sm:text-left gap-4 font-sans uppercase tracking-wider">
        <p>
          Sajian ilustrasi untuk kebutuhan forensik digital & analisis perlindungan Hak Kekayaan Intelektual (HAKI).
        </p>
        <p className="font-mono">
          © 2026 Forensik Buku Indonesia
        </p>
      </footer>
    </div>
  );
}
