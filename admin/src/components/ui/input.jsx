import { forwardRef } from "react";

export const Input = forwardRef(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5 group">
        {label && (
          <label className="block px-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-muted-foreground group-focus-within:text-primary transition-colors duration-300">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            className={`w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/30 text-sm font-medium placeholder:text-muted-foreground/50 ${
              error ? "border-destructive focus:ring-destructive/10" : ""
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-destructive">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
