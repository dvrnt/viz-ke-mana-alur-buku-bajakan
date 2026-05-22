import React from "react";
import { BookMetadata } from "../types";
import { FileText, HardDrive, Calendar, Shield, Copy, Check } from "lucide-react";

interface MetadataSidebarProps {
  books: BookMetadata[];
  selectedBookId: string;
  setSelectedBookId: (id: string) => void;
}

export const MetadataSidebar: React.FC<MetadataSidebarProps> = ({
  books,
  selectedBookId,
  setSelectedBookId,
}) => {
  const activeBook = books.find((b) => b.id === selectedBookId) || books[0];
  const [copied, setCopied] = React.useState(false);

  const handleCopyFileName = () => {
    navigator.clipboard.writeText(activeBook.fileName);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Label dictionary to translate key indicators to professional labels
  const metadataRows = [
    { label: "File Name", value: activeBook.fileName, isCode: true },
    { label: "File Size", value: activeBook.fileSize, icon: <HardDrive className="w-3.5 h-3.5 inline text-cyan-400" /> },
    { label: "Author / Penulis", value: activeBook.author },
    { label: "Year / Tahun Terbit", value: activeBook.year },
    { label: "Page Count / Halaman", value: activeBook.pageCount },
    { label: "Create Date (Exif)", value: activeBook.createDate, isMono: true },
    { label: "Modify Date (Exif)", value: activeBook.modifyDate, isMono: true },
    { label: "Creator (Scanner)", value: activeBook.creator },
    { label: "Producer Utility", value: activeBook.producer },
    { label: "Asal Karya", value: activeBook.originLocation },
    { label: "Tempat Scanning", value: activeBook.scanningLocation },
    { label: "Gerbang Distribusi", value: activeBook.distributionLocation },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0c111a] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden font-sans">
      {/* Header of Metadata Side */}
      <div className="bg-[#05070a] p-4 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <h3 className="font-sans font-black text-xs tracking-wider uppercase text-white">
              Data Forensik e-Book (ExifTool)
            </h3>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-800 rounded">
            PDF METADATA
          </span>
        </div>
      </div>

      {/* Book tabs selector to easily swap metadata */}
      <div className="p-3 bg-[#05070a]/40 border-b border-slate-900 flex gap-2">
        {books.map((book) => {
          const isActive = book.id === selectedBookId;
          return (
            <button
              key={book.id}
              id={`tab-book-${book.id}`}
              onClick={() => setSelectedBookId(book.id)}
              className={`flex-1 px-3 py-2.5 text-xs font-bold rounded-lg shadow-md transition-all border text-left ${
                isActive
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 ring-1 ring-emerald-500/10"
                  : "bg-slate-900/60 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <div className="truncate font-sans text-[11px] font-black uppercase tracking-wider text-slate-100">
                {book.bookTitle}
              </div>
              <div className="text-[9px] font-mono opacity-80 text-slate-400 truncate mt-0.5">
                {book.author}
              </div>
            </button>
          );
        })}
      </div>

      {/* Pristine Document Sheet containing properties list */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/20">
        <div className="border border-slate-850 bg-[#05070a]/90 rounded-xl p-4 shadow-inner relative overflow-hidden">
          <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-850">
            <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                Exif File Properties
              </span>
              <h4 className="font-sans font-black text-sm text-white uppercase tracking-wide">
                {activeBook.bookTitle}
              </h4>
            </div>
          </div>

          {/* Properties Table */}
          <div className="space-y-3 font-mono text-xs">
            {metadataRows.map((row, idx) => (
              <div key={idx} className="flex flex-col gap-1 pb-2 border-b border-slate-900 last:border-0 last:pb-0">
                <span className="text-[10px] text-slate-500 uppercase tracking-wide font-bold flex items-center justify-between">
                  <span>[{row.label}]</span>
                  {row.label === "File Name" && (
                    <button
                      onClick={handleCopyFileName}
                      className="text-[9px] text-emerald-400 hover:underline inline-flex items-center gap-1 font-mono uppercase"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" /> TERSALIN
                        </>
                      ) : (
                        <>
                          <Copy className="w-2.5 h-2.5" /> SALIN NAMA
                        </>
                      )}
                    </button>
                  )}
                </span>
                {row.isCode ? (
                  <div className="bg-slate-950 p-2 rounded text-slate-300 break-all border border-slate-900 text-[10px] leading-relaxed font-mono select-all">
                    {row.value}
                  </div>
                ) : (
                  <span className="text-slate-300 font-semibold text-[11px] leading-snug flex items-center gap-1">
                    {row.icon}
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
