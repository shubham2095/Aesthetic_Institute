export function buttonVariants({ variant = "primary", size = "md" } = {}) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl font-bold tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 shadow-lg shadow-primary/15 border border-primary/20",
    secondary:
      "bg-secondary text-white hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/25 shadow-lg shadow-secondary/15 border border-secondary/20",
    outline:
      "border-2 border-slate-200 bg-white text-slate-700 hover:border-primary/50 hover:text-primary hover:bg-primary/5 active:bg-primary/10",
    ghost:
      "text-slate-600 hover:bg-slate-100/80 active:bg-slate-200/80 hover:text-primary",
    destructive:
      "bg-destructive text-white hover:bg-destructive/90 shadow-lg shadow-destructive/15 hover:shadow-xl hover:shadow-destructive/25",
    link: "text-primary hover:underline bg-transparent !shadow-none !border-none !p-0 !h-auto",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs uppercase tracking-widest",
    md: "px-6 py-3.5 text-sm",
    lg: "px-8 py-4 text-base",
    icon: "h-9 w-9",
  };

  return `${baseStyles} ${variants[variant]} ${sizes[size]}`;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}) {
  return (
    <button
      className={`${buttonVariants({ variant, size })} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
