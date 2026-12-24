
function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  className = "",
}) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-semibold
    rounded-[var(--global-radius)]
    transition-all duration-300
    focus:outline-none focus:ring-4
    active:scale-[0.98]
  `;

  const variants = {
    primary: `
      bg-[var(--primary)]
      text-white
      hover:bg-[var(--primary-hover)]
      shadow-[var(--global-shadow)]
      focus:ring-purple-100
    `,

    secondary: `
      bg-[var(--app-surface-soft)]
      text-[var(--app-heading)]
      hover:opacity-80
      border border-[var(--app-border)]
      focus:ring-purple-100
    `,

    outline: `
      border-2 border-[var(--primary)]
      text-[var(--primary)]
      hover:bg-[var(--app-surface-soft)]
      focus:ring-purple-100
    `,

    danger: `
      bg-red-600 text-white
      hover:bg-red-700
      focus:ring-red-100
    `,

    success: `
      bg-emerald-600 text-white
      hover:bg-emerald-700
      focus:ring-emerald-100
    `,
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${disabled || loading ? "opacity-60 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {loading ? (
        <>
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Please wait...
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
