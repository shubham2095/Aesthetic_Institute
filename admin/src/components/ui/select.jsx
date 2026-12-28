import { forwardRef } from "react";

export const Select = forwardRef(
  ({ label, error, options, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block mb-2 text-[#374151]">{label}</label>}
        <select
          ref={ref}
          className={`w-full px-4 py-2.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent ${
            error ? "border-[#DC2626] focus:ring-[#DC2626]" : ""
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1.5 text-sm text-[#DC2626]">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
