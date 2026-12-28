export function Card({ children, className = "", padding = true }) {
  return (
    <div
      className={`bg-white rounded-[2rem] border border-slate-100 premium-shadow transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 ${
        padding ? "p-8" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return <h3 className={`text-[#111827] ${className}`}>{children}</h3>;
}

export function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
