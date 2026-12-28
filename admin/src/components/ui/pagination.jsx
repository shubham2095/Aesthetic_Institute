import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Button } from "./button";

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 bg-white border-t border-slate-50 gap-4 mt-2">
      {/* Narrative Legend */}
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-0.5">
          Navigation Metrics
        </span>
        <div className="flex items-center gap-1.5 font-bold text-slate-500 text-xs italic">
          Showing <span className="text-primary not-italic">{startItem}</span>{" "}
          to <span className="text-primary not-italic">{endItem}</span> of{" "}
          <span className="text-slate-800 not-italic">{totalItems}</span> signal
          segments
        </div>
      </div>

      {/* Control Cluster */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 mr-4">
          {/* First Page */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
            className="w-9 h-9 rounded-xl hover:bg-primary/5 hover:text-primary transition-all disabled:opacity-20"
          >
            <ChevronsLeft className="w-4 h-4" />
          </Button>

          {/* Previous */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-9 h-9 rounded-xl hover:bg-primary/5 hover:text-primary transition-all disabled:opacity-20"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </div>

        {/* Page Signals */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((page) => {
              // Show current, previous, next, first, and last
              return (
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1
              );
            })
            .map((page, index, array) => {
              const showEllipsis = index > 0 && page - array[index - 1] > 1;

              return (
                <div key={page} className="flex items-center gap-2">
                  {showEllipsis && (
                    <span className="text-slate-300 text-[10px] font-black px-1">
                      ...
                    </span>
                  )}
                  <button
                    onClick={() => onPageChange(page)}
                    className={`min-w-[36px] h-9 rounded-xl text-[10px] font-black tracking-widest transition-all duration-300 ${
                      currentPage === page
                        ? "bg-primary text-white shadow-lg shadow-primary/20 scale-110"
                        : "bg-slate-50 text-slate-400 hover:bg-primary/5 hover:text-primary border border-slate-100"
                    }`}
                  >
                    {page.toString().padStart(2, "0")}
                  </button>
                </div>
              );
            })}
        </div>

        <div className="flex items-center gap-1 ml-4">
          {/* Next */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="w-9 h-9 rounded-xl hover:bg-primary/5 hover:text-primary transition-all disabled:opacity-20"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Last Page */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="w-9 h-9 rounded-xl hover:bg-primary/5 hover:text-primary transition-all disabled:opacity-20"
          >
            <ChevronsRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
