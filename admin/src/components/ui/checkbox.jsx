import { forwardRef } from "react";
import { Check } from "lucide-react";

export const Checkbox = forwardRef(
  ({ label, className = "", ...props }, ref) => {
    return (
      <label className="flex items-center gap-2 cursor-pointer group">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only peer"
            {...props}
          />
          <div className="w-5 h-5 border-2 border-[#E5E7EB] rounded bg-white peer-checked:bg-[#4F46E5] peer-checked:border-[#4F46E5] transition-all duration-200 flex items-center justify-center">
            <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
          </div>
        </div>
        {label && <span className="text-[#374151] select-none">{label}</span>}
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";
